import UIKit
import Capacitor
import StoreKit

// Oyunun ana ekranı: Capacitor'ın web ekranı + bizim "Magaza" eklentimiz (Apple satın alma, StoreKit 2).
// Main.storyboard bu sınıfı kullanır.
class OyunViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(MagazaPlugin())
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
