import UIKit
import Capacitor
import StoreKit
import GoogleMobileAds
import AppTrackingTransparency

// Oyunun ana ekranı: Capacitor'ın web ekranı + bizim eklentilerimiz:
//   "Magaza": Apple satın alma (StoreKit 2)   ·   "Reklam": Google AdMob ödüllü reklam ve iPhone'un takip izni sorusu
// SceneDelegate.swift bu sınıfı kullanır.
class OyunViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(MagazaPlugin())
        bridge?.registerPluginInstance(ReklamPlugin())
    }
}

// Ödüllü reklam: oyuncu isterse izler, sonunda ödül alır (devam etme, 2 katı ödül, jeton…).
// Reklam birimi kodu oyundan (settings.json → reklam) gelir. Uygulama kodu Info.plist'te: GADApplicationIdentifier.
// Şimdilik Google'ın TEST kodları kullanılıyor: gerçek para kazanılmaz, "Test Ad" yazan reklamlar çıkar.
@objc(ReklamPlugin)
public class ReklamPlugin: CAPPlugin, CAPBridgedPlugin, FullScreenContentDelegate {
    public let identifier = "ReklamPlugin"
    public let jsName = "Reklam"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "baslat", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "goster", returnType: CAPPluginReturnPromise),
    ]

    private var reklam: RewardedAd?
    private var birim = ""
    private var odulAlindi = false
    private var bekleyenCagri: CAPPluginCall?
    private var basladi = false

    // Önce iPhone'un "takip etmesine izin ver?" sorusu (Apple kuralı), sonra Google reklam sistemi başlar
    @objc func baslat(_ call: CAPPluginCall) {
        birim = call.getString("birim") ?? birim
        DispatchQueue.main.async {
            let devam = { (izin: String) in
                if !self.basladi { self.basladi = true; MobileAds.shared.start(completionHandler: nil) }
                self.yukle()
                call.resolve(["izin": izin])
            }
            if #available(iOS 14, *) {
                if ATTrackingManager.trackingAuthorizationStatus == .notDetermined {
                    ATTrackingManager.requestTrackingAuthorization { durum in DispatchQueue.main.async { devam(Self.izinAdi(durum)) } }
                } else { devam(Self.izinAdi(ATTrackingManager.trackingAuthorizationStatus)) }
            } else { devam("eski") }
        }
    }

    @available(iOS 14, *)
    private static func izinAdi(_ d: ATTrackingManager.AuthorizationStatus) -> String {
        switch d { case .authorized: return "izin"; case .denied: return "red"; case .restricted: return "kisitli"; default: return "sorulmadi" }
    }

    private func yukle(_ bitince: ((Bool) -> Void)? = nil) {
        guard !birim.isEmpty else { bitince?(false); return }
        RewardedAd.load(with: birim, request: Request()) { [weak self] ad, hata in
            DispatchQueue.main.async {
                if let hata = hata { CAPLog.print("Reklam yüklenemedi: \(hata.localizedDescription)") }
                self?.reklam = ad
                ad?.fullScreenContentDelegate = self
                bitince?(ad != nil)
            }
        }
    }

    // Reklamı göster. Sonuç: {odul: true} reklam sonuna kadar izlendiyse
    @objc func goster(_ call: CAPPluginCall) {
        if let b = call.getString("birim"), !b.isEmpty { birim = b }
        DispatchQueue.main.async {
            if self.bekleyenCagri != nil { return call.resolve(["odul": false, "hata": "mesgul"]) }
            let oynat = {
                guard let ad = self.reklam, let vc = self.bridge?.viewController else { return call.resolve(["odul": false, "hata": "reklam yok"]) }
                self.bekleyenCagri = call; self.odulAlindi = false
                ad.present(from: vc) { self.odulAlindi = true }
            }
            if self.reklam != nil { oynat() }
            else { self.yukle { hazir in if hazir { oynat() } else { call.resolve(["odul": false, "hata": "reklam yok"]) } } }
        }
    }

    public func adDidDismissFullScreenContent(_ ad: FullScreenPresentingAd) {
        bekleyenCagri?.resolve(["odul": odulAlindi]); bekleyenCagri = nil
        reklam = nil; yukle()   // bir sonraki reklamı şimdiden hazırla
    }

    public func ad(_ ad: FullScreenPresentingAd, didFailToPresentFullScreenContentWithError error: Error) {
        bekleyenCagri?.resolve(["odul": false, "hata": error.localizedDescription]); bekleyenCagri = nil
        reklam = nil; yukle()
    }
}

// Oyundaki JavaScript bu eklentiyi window.Capacitor.Plugins.Magaza adıyla çağırır (index.html → "Apple satın alma").
// Akış: satinAl → oyun ürünü verir → bitir. Uygulama arada kapanırsa ürün "bekleyenler" ile bir sonraki açılışta gelir.
@objc(MagazaPlugin)
public class MagazaPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "MagazaPlugin"
    public let jsName = "Magaza"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "urunler", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "satinAl", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "bitir", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "bekleyenler", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "haklar", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "geriYukle", returnType: CAPPluginReturnPromise),
    ]

    private var urunCache: [String: Product] = [:]
    private var bekleyen: [UInt64: Transaction] = [:]
    private var dinleyici: Task<Void, Never>?

    override public func load() {
        // Uygulama dışında olan satın almalar: "Satın Almak İçin Sor" onayı, abonelik yenilemesi, başka cihazda alınanlar
        dinleyici = Task { [weak self] in
            for await sonuc in Transaction.updates {
                guard let self = self, case .verified(let t) = sonuc else { continue }
                await MainActor.run { self.bekleyen[t.id] = t }
                self.notifyListeners("islem", data: self.bilgi(t))
            }
        }
    }

    deinit { dinleyici?.cancel() }

    private func bilgi(_ t: Transaction) -> [String: Any] {
        var d: [String: Any] = ["urun": t.productID, "islem": String(t.id)]
        if let e = t.expirationDate { d["bitis"] = e.timeIntervalSince1970 * 1000 }
        if t.revocationDate != nil { d["iptal"] = true }
        return d
    }

    // Ürünlerin oyuncunun ülkesindeki fiyatları (₺, $, € …)
    @objc func urunler(_ call: CAPPluginCall) {
        let idler = call.getArray("idler", String.self) ?? []
        Task { @MainActor in
            do {
                var cikti: [String: Any] = [:]
                for p in try await Product.products(for: idler) {
                    urunCache[p.id] = p
                    cikti[p.id] = ["fiyat": p.displayPrice, "ad": p.displayName]
                }
                call.resolve(["urunler": cikti])
            } catch { call.reject(error.localizedDescription) }
        }
    }

    @objc func satinAl(_ call: CAPPluginCall) {
        guard let id = call.getString("id") else { return call.reject("Ürün kodu yok") }
        Task { @MainActor in
            do {
                var urun = urunCache[id]
                if urun == nil { urun = try await Product.products(for: [id]).first }
                guard let p = urun else { return call.reject("Ürün bulunamadı: \(id)") }
                urunCache[id] = p
                switch try await p.purchase() {
                case .success(let dogrulama):
                    guard case .verified(let t) = dogrulama else { return call.resolve(["durum": "dogrulanamadi"]) }
                    bekleyen[t.id] = t
                    var d = bilgi(t); d["durum"] = "tamam"
                    call.resolve(d)
                case .userCancelled: call.resolve(["durum": "vazgecti"])
                case .pending: call.resolve(["durum": "bekliyor"])   // aile onayı bekleniyor; onaylanınca "islem" olayı gelir
                @unknown default: call.resolve(["durum": "bilinmiyor"])
                }
            } catch { call.reject(error.localizedDescription) }
        }
    }

    // Oyun ürünü verdikten sonra çağrılır: Apple'a "teslim edildi" denir
    @objc func bitir(_ call: CAPPluginCall) {
        guard let s = call.getString("islem"), let id = UInt64(s) else { return call.reject("İşlem numarası yok") }
        Task { @MainActor in
            if let t = bekleyen.removeValue(forKey: id) { await t.finish() }
            else { for await r in Transaction.unfinished { if case .verified(let t) = r, t.id == id { await t.finish() } } }
            call.resolve()
        }
    }

    // Teslim edilmemiş satın almalar (ödeme alındı ama uygulama kapandı gibi)
    @objc func bekleyenler(_ call: CAPPluginCall) {
        Task { @MainActor in
            var liste: [[String: Any]] = []
            for await r in Transaction.unfinished { if case .verified(let t) = r { bekleyen[t.id] = t; liste.append(bilgi(t)) } }
            call.resolve(["liste": liste])
        }
    }

    // Oyuncunun şu an sahip olduğu kalıcı ürünler ve açık abonelikler
    @objc func haklar(_ call: CAPPluginCall) {
        Task { @MainActor in call.resolve(["liste": await haklarListesi()]) }
    }

    // "Satın alımları geri yükle": Apple ile eşitle, sonra hakları döndür
    @objc func geriYukle(_ call: CAPPluginCall) {
        Task { @MainActor in
            var eslesti = true
            do { try await AppStore.sync() } catch { eslesti = false }
            call.resolve(["liste": await haklarListesi(), "eslesti": eslesti])
        }
    }

    private func haklarListesi() async -> [[String: Any]] {
        var liste: [[String: Any]] = []
        for await r in Transaction.currentEntitlements {
            if case .verified(let t) = r, t.revocationDate == nil { liste.append(bilgi(t)) }
        }
        return liste
    }
}
