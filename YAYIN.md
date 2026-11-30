# Kule Dengesi: Google Play'e çıkış yol haritası

Oyun şu an bir web sitesi olarak çalışıyor: https://spaceemir.github.io/kule-dengesi/
Para kazanmak için onu gerçek bir telefon uygulamasına çevirip Google Play'e koymamız gerekiyor.
Aşağıdaki adımların bir kısmını **sen ya da baban** yapmalısınız, çünkü hesap, kimlik ve ödeme bilgisi istiyorlar.
Kod tarafındaki her şeyi ben yapabilirim.

---

## 1. Google Play geliştirici hesabı (sen ya da baban)
- Adres: https://play.google.com/console
- Tek seferlik ücret: yaklaşık **25 dolar**.
- 18 yaşından büyük biri açmalı (babanın açması gerekiyor). Kimlik doğrulaması istenebilir.
- Yeni kişisel hesaplarda Google, yayından önce **12 kişinin 14 gün boyunca test etmesini** istiyor. Arkadaşların ve ailen test eden olabilir.

## 2. Uygulamaya çevirme: Capacitor (ben yapabilirim)
Bilgisayara şunlar kurulacak:
- **Node.js** (zaten var)
- **Android Studio** (ücretsiz, büyük bir program; kurulumunu birlikte yaparız)

Sonra ben şunları yaparım:
1. Proje klasörüne Capacitor ekleyip oyunu bir Android projesine çeviririm.
2. Uygulama simgesini ve açılış ekranını hazırlarım (simge `icons/` klasöründe hazır).
3. Telefonda deneyebileceğin bir test sürümü (APK) çıkarırım.
4. Google Play'e yüklenecek dosyayı (AAB) imzalayıp hazırlarım.

## 3. Gerçek reklamlar: AdMob (hesabı sen ya da baban açar)
- Adres: https://admob.google.com
- Hesap açılınca bir **uygulama kimliği** ve **ödüllü reklam birimi kimliği** verilir. Bunları bana söylersin.
- Ben de oyundaki test reklamını (`showRewardedAd`) gerçek AdMob reklamıyla değiştiririm.
- Para AdMob'a bağlanan **banka hesabına** gelir (babanın hesabı). Bu bilgileri bana **verme**, AdMob sitesine kendiniz girin.

## 4. Gerçek ödeme: Google Play satın alma (Play Console'dan)
- Play Console → **Ödeme profili** oluşturulur (babanın bilgileriyle).
- Mağazadaki ürünler Play Console'a tek tek eklenir. Ürün kimlikleri oyundakilerle aynı olmalı:
  - Jeton paketleri: `coins:c100`, `coins:c200`, `coins:c500`, `coins:c1000`
  - Reklamsız: `noads`
  - Paketler (abonelik): `sub:starter`, `sub:pro`, `sub:master`
  - Premium görünümler: `skin:blocks:diamond` vb.
  - Sezon kartı: `pass`
- Ben de oyundaki `TEST_PURCHASES = true` test ekranını gerçek Google Play ödeme ekranıyla değiştiririm.

## 5. Bildirimler
- Uygulama olunca **Capacitor Local Notifications** ile "Günlük ödülün hazır!" bildirimi gerçekten gelir. Bunu ben eklerim, hesap gerekmez.

## 6. Hile koruması
Şu an yapılanlar (Firebase kurallarında):
- Her oyuncu sadece kendi skorunu yazabilir, skor düşemez, 999'dan büyük olamaz.
- Bir skor en fazla 10 saniyede bir, bir kayıt en fazla 5 saniyede bir yazılabilir.

Tam koruma için yapılabilecekler:
- **App Check:** Sadece bizim uygulamamızın Firebase'e yazmasına izin verir. Firebase konsolunda açılır, ücretsizdir.
  Uygulama olduktan sonra Play Integrity ile birlikte kurarız.
- **Sunucuda skor kontrolü (Cloud Functions):** Firebase'in ücretli planına (Blaze) geçmeyi ve kredi kartını gerektirir.
  Küçük oyunlarda ücretsiz kotası genelde yeter, ama kart bilgisini baban girmeli. Oyun büyüyünce düşünürüz.

## 7. Mağaza sayfası için gerekenler
- Kısa açıklama (80 karakter) ve uzun açıklama: ben yazabilirim.
- Ekran görüntüleri (en az 2): oyundan ben çıkarabilirim.
- Gizlilik politikası sayfası: Firebase ve AdMob kullandığımız için gerekli. Taslağını ben yazarım, sitede yayınlarız.
- İçerik derecelendirme anketi ve "hedef kitle" formu: Play Console'da doldurulur. Oyun çocuklara da hitap ettiği için
  **Aileler politikası** kurallarına uymak gerekiyor (çocuklara uygun reklam ayarı vb.).

---

### Sıra önerim
1. Baban Google Play geliştirici hesabını açar (onay birkaç gün sürebilir).
2. Bu sırada ben Capacitor ile Android sürümünü hazırlarım, sen telefonunda denersin.
3. AdMob hesabı açılır, gerçek reklamları eklerim.
4. Ödeme profili ve ürünler eklenir, gerçek satın almayı eklerim.
5. 12 kişilik kapalı test, sonra yayın! 🚀
