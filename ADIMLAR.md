# Tower Balance: App Store'a giden adımlar

Oyun web sitesinde çalışıyor: https://spaceemir.github.io/kule-dengesi/
iPhone uygulaması da hazır ve simülatörde çalışıyor. Bulut kaydı ve sıralama uygulamada da çalışıyor.
Sırada oyunu **App Store'a koymak** ve **para kazanmaya başlamak** var.

Her adımın yanında işi kimin yapacağı yazıyor:
- 👨 **Baban:** hesap, kimlik, şifre, kart, banka ve sözleşme işleri. Bunları güvenlik için ben yapamam.
- 🧒 **Emir:** karar vermek, telefonda denemek, fikir vermek.
- 🤖 **Ben (Claude):** kod, ayarlar, metinler, görseller ve testler.

Bitenlerin başındaki kutuyu `[x]` yaparız.

---

## 1. Apple Developer hesabı 👨
Ayrıntılı rehber: [APPLE_HESABI.md](APPLE_HESABI.md)
- [ ] 1.1 Babanın Apple Hesabında iki adımlı doğrulamanın açık olduğunu kontrol et.
- [ ] 1.2 iPhone'a **Apple Developer** uygulamasını indir, **Enroll Now** → **Individual** seç.
- [ ] 1.3 Adı soyadı kimlikteki gibi yaz, yıllık 99 doları kendi kartıyla öde.
- [ ] 1.4 "Welcome to the Apple Developer Program" e-postasını bekle (genelde 1–2 gün).
- [ ] 1.5 Mac'te Xcode → Settings → Accounts → **+** ile babanın hesabını ekle.
- [ ] 1.6 Emir bana "Xcode'a ekledik" yazar.

## 2. Oyunu gerçek iPhone'da denemek 🤖🧒
- [ ] 2.1 🤖 Uygulamayı babanın hesabına bağlarım (imzalama ayarları).
- [ ] 2.2 🧒 iPhone'u kabloyla Mac'e tak. iPhone'da Ayarlar → Gizlilik ve Güvenlik → **Geliştirici Modu**'nu aç.
- [ ] 2.3 🤖 Oyunu senin iPhone'una yüklerim.
- [ ] 2.4 🧒 Bir gün boyunca oyna. Takılan, yavaş olan, yanlış görünen ne varsa bana yaz.
- [ ] 2.5 🤖 Bulduğun sorunları düzeltirim.
- [x] 2.6 🧒 Karar: **iPhone + iPad**. 🤖 iPad'de oyun ortada dik bir sütun olarak oynanır, menüler büyür; yatay tutunca da çalışır. iPad simülatöründe denendi. iPad App Store resimleri (2064×2752): [pictures/secilen/](pictures/secilen/) içinde `ipad-01..10.jpg`.

## 3. Ücretli uygulama sözleşmesi ve banka 👨
Bu adım bitmeden oyun içi satın almalar çalışmaz. Ayrıntılar [APPLE_HESABI.md](APPLE_HESABI.md) içinde, 4. bölümde.
- [ ] 3.1 App Store Connect → Business → **Paid Apps Agreement**'ı kabul et.
- [ ] 3.2 Vergi formunu (W-8BEN) doldur.
- [ ] 3.3 Banka hesabını ekle. IBAN ve hesap numarası ayrı kutulara yazılır.
- [ ] 3.4 "Trader" (tacir) durumunu seç.
- [ ] 3.5 **Küçük İşletme Programı**'na başvur. Böylece Apple'ın payı %30 yerine %15 olur.

## 4. Gerçek ödemeler (Apple satın alma) 🤖👨
Şu an mağazadaki her şey test modunda bedava. Bu adımda gerçek paraya geçeceğiz.
- [x] 4.1 🤖 Satılacak 27 ürünün listesi, Apple ürün kodları ve 10 dilde adları: [URUNLER.md](URUNLER.md). Fiyatlar `settings.json`'dan gelir.
- [x] 4.2 🧒 Fiyatlar onaylandı.
  - [x] 🧒 Her ülkeye ayrı fiyat seçildi (ABD, euro ülkeleri, İngiltere, Japonya, Kore, Brezilya). Liste [URUNLER.md](URUNLER.md) içinde.
- [ ] 4.3 👨🤖 Ürünleri App Store Connect'e tek tek gireriz. Bilgileri ben hazırlarım, baban kaydeder.
- [x] 4.4 🤖 Oyuna Apple satın alma sistemi (StoreKit 2) bağlandı: `ios-app/ios/App/App/Magaza.swift`. Uygulamada ödemeler Apple'dan geçer, fiyatlar oyuncunun ülkesinin parasıyla görünür. Sitede mağaza test modunda kalır.
  - [ ] 🧒 İstersen dene: Xcode'da projeyi aç, üstteki ▶ (Run) butonuna bas. Xcode'un içindeki deneme mağazasıyla (`Urunler.storekit`) para ödemeden satın alabilirsin.
- [x] 4.5 🤖 **Satın alımları geri yükle**: Ayarlar'da ve Mağaza'nın altında (sadece uygulamada).
- [ ] 4.6 🤖🧒 Apple'ın sahte para kullanılan test hesabıyla (Sandbox) her ürünü deneriz.
- [ ] 4.7 🤖 Uygulamada test modunu kapatırım. Web sitesinde mağaza test modunda kalır, çünkü sitede gerçek satış yapılamıyor.

## 5. Gerçek reklamlar (AdMob) 👨🤖
Şu an "Devam et", "2 katını al" ve günlük ödüldeki reklamlar sahte (test kutusu).
- [ ] 5.1 👨 https://admob.google.com adresinde AdMob hesabı aç. Babanın Google hesabıyla açılır; banka bilgisi de istenir.
- [ ] 5.2 👨 AdMob'da "Tower Balance (iOS)" uygulamasını ve bir **ödüllü reklam birimi** oluştur. Kimlik numaralarını bana yaz.
- [x] 5.3 🤖 Google'ın resmi reklam paketi (Google Mobile Ads) uygulamaya kuruldu, Google'ın **test reklamlarıyla** denendi: reklam açıldı, sonunda ödül geldi.
- [x] 5.4 🤖 Uygulamada sahte reklam kutusu yerine gerçek reklam açılıyor (sitede sahte kutu kalıyor).
  - [ ] 🤖 Baban AdMob numaralarını verince: uygulama kodunu `Info.plist`'e, reklam birimi kodunu `settings.json` → `reklam` içine yazarım. Avrupa'daki oyuncular için Google'ın izin penceresini (AdMob → Privacy & messaging) de o zaman bağlarım.
- [x] 5.5 🤖 iPhone'un **takip izni** sorusu eklendi (10 dilde açıklama). Eğitimden sonraki ilk açılışta bir kez sorulur.
- [x] 5.6 🤖 Reklamsız (ya da aylık paket) olanlar reklam görmeden ödül alır; onlara takip sorusu da sorulmaz.

## 6. Gizlilik ve kurallar 🤖👨
- [x] 6.1 🤖 **Gizlilik politikası** sayfası (Türkçe ve İngilizce): https://spaceemir.github.io/kule-dengesi/privacy.html. Oyunda Ayarlar → 🔒 Gizlilik politikası ile açılıyor.
  - [ ] 👨🧒 Sayfaya bir **iletişim e-postası** eklenecek. Apple istiyor. Hangi adresin yazılacağına baban karar versin; bana sadece adresi söyleyin.
  - [x] 🤖 Reklamlar ve takip izni sayfaya yazıldı.
- [x] 6.2 🤖 Ayarlarda **🗑️ Verilerimi sil** butonu var. Buluttaki kaydı, bütün sıralama skorlarını, arkadaş kodunu, hediyeleri, hayalet yarışını, takım üyeliğini ve telefondaki kaydı siler; sonra oyun baştan başlar.
- [x] 6.3 🤖 **Gizlilik soruları**nın cevapları hazır: [APPLE_CEVAPLAR.md](APPLE_CEVAPLAR.md). 👨 Baban girer.
- [x] 6.4 🤖 **Yaş derecelendirmesi** cevapları hazır (aynı dosyada). 👨 Baban girer.
- [x] 6.6 🤖 Apple kuralları için eklendi: şans çarkında kazanma ihtimalleri yazıyor; sıralamada uygunsuz bir ada dokununca şikayet edilir ve gizlenir (şikayetler yönetici sayfasında).
- [x] 6.5 🧒 Karar: oyun "Çocuklar" kategorisine girmiyor, normal **Oyunlar** kategorisinde.

## 7. App Store sayfası 🤖🧒
- [x] 7.1 🤖 Uygulamanın adı, alt başlığı, tanıtım metni ve açıklaması 10 dilde yazıldı: [APP_STORE_METNI.md](APP_STORE_METNI.md)
- [x] 7.2 🤖 Arama için anahtar kelimeler 10 dilde seçildi (aynı dosyada).
- [x] 7.3 🤖 **Ekran görüntüleri** hazır: 43 oyun ekranı ve üstünde yazı olan 20 App Store resmi. Liste: [PICTURES.md](PICTURES.md)
- [x] 7.4 🧒 Seçildi: **ikon 3 (Roket)**, 10 App Store resmi ve video 2 (Gezegenler). Seçilen resimler sırayla [pictures/secilen/](pictures/secilen/) klasöründe.
  - [x] Roket ikonu iPhone uygulamasına, açılış ekranına ve web sitesine kondu.
- [x] 7.5 🤖 3 tanıtım videosu hazır (25–30 saniye, App Store boyutunda). Müzikleri oyunun kendi şarkılarından yapıldı (`tools/magaza/muzik.py`).
- [x] 7.5b 🤖 12 farklı uygulama ikonu çizildi; 🧒 3 numara (Roket) seçildi.
- [x] 7.6 🤖 Kategori seçildi: Oyunlar → Gündelik (Casual), ikinci kategori Bulmaca. Oyun ücretsiz, içinde satın almalar var. 👨 Baban App Store Connect'te seçecek.
- [x] 7.7 🤖 Yardım sayfası: https://spaceemir.github.io/kule-dengesi/help.html (Türkçe ve İngilizce). Oyunda Ayarlar → ❓ Yardım ve destek. App Store'daki **Support URL** bu adres.
  - [ ] 👨🧒 İletişim e-postası belli olunca sayfaya eklenecek (gizlilik sayfasıyla aynı adres).

## 8. TestFlight: arkadaşlarla deneme 🤖🧒
TestFlight, oyunu mağazaya çıkmadan önce başkalarına denetmek için Apple'ın uygulaması.
- [ ] 8.1 🤖 Oyunun App Store sürümünü paketleyip Apple'a yüklerim.
- [ ] 8.2 🧒 En fazla 10–20 arkadaşının ve ailenin e-postasını topla (bana değil, babana ver; baban davet eder).
- [ ] 8.3 🧒 Herkes 3–5 gün oynasın. Beğenmedikleri ve takıldıkları yerleri not al.
- [ ] 8.4 🤖 Gelen yorumlara göre düzeltme yaparım.

## 9. Apple incelemesine göndermek 🤖👨
- [x] 9.1 🤖 İnceleme notları yazıldı: [APPLE_CEVAPLAR.md](APPLE_CEVAPLAR.md), 5. bölüm.
- [ ] 9.2 👨 **Submit for Review** butonuna bas.
- [ ] 9.3 Bekle. Genelde 1–3 gün sürer.
- [ ] 9.4 🤖 Reddedilirse sebebini okuyup düzeltirim ve tekrar göndeririz. İlk seferde reddedilmek çok normal, korkma!
- [ ] 9.5 🎉 Onaylanınca **yayınla**. Oyun App Store'da!

## 10. Yayından sonra 🧒🤖
- [ ] 10.1 🧒 Arkadaşlarına, okuluna, ailene duyur. Oyundaki davet özelliğinde ikiniz de 100 jeton kazanıyorsunuz.
- [ ] 10.2 🧒 İstersen TikTok ya da YouTube Shorts için kısa oyun videoları çek. Bunu baban ya da ailenle birlikte yap.
- [ ] 10.3 🤖 Yönetici sayfasından kaç kişinin oynadığına, nerede takıldığına ve ne satın aldığına bakarız.
- [ ] 10.4 🤖 Her 2–4 haftada bir güncelleme: yeni gezegen, etkinlik, düzeltmeler.
- [ ] 10.5 🤖 App Store yorumlarını okuyup cevaplar hazırlarım.
- [ ] 10.6 👨 Para gelmeye başlayınca vergi için bir **mali müşavire** danışın.
- [ ] 10.7 🧒 İstersen daha sonra **Google Play (Android)** sürümü: yol haritası [YAYIN.md](YAYIN.md) içinde.

---

**Şu an sıradaki iş:** 1. adım. Babanın Apple Developer hesabını açması gerekiyor. Babasız yapılabilecek kod işlerinin hepsi bitti ✅
Hesap açılınca sırayla: 1.5 Xcode'a hesap ekleme → 2. gerçek iPhone'da deneme → 3. sözleşme ve banka → 4.3 ürünleri girme → 4.6 Sandbox ile satın alma denemesi → 5.1–5.2 AdMob → 8. TestFlight → 9. inceleme.
