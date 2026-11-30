# Kule Dengesi: Geliştirme Fikirleri

Oyuna ileride eklenebilecek fikirler. Yapılanları `[x]` ile işaretle, yarım kalanları `[~]` ile. Yeni fikir aklına gelince buraya yaz.

## 📌 Emir'in sırası (bu sırayla yapılacak)
1. [x] Haftalık meydan okuma
2. [x] Sıralama tablosu (Firebase: Sonsuz Kule ve haftalık tablo, takma ad)
3. [x] Başarımlar ve rozetler
4. [x] Mağazada gerçek para bölümü (aşağıdaki "Mağaza planı")
5. [x] Kule yıkılırken ağır çekim
6. [x] Yeni güçlendirme: 5 saniye yardım çizgisi
7. [x] Yeni gezegenler
8. [x] Yeni blok görünümleri ve gökyüzleri (premium ₺24,99)
9. [x] İlk açılışta kısa eğitim
10. [x] İngilizce dil desteği
11. [x] Bildirim ("Günlük ödülün hazır!")
12. [x] Ödüllü reklamlar
13. [x] Yeni bloklar (Yapışkan blok: üstüne konan blok hep mükemmel olur, yapıştırıcı gibi)
14. [x] Ayarlar ekranı: ses efekti ve müzik ayrı ayrı açma/kapama
15. [x] Zamana karşı modu
16. [x] Patron seviyeleri ve hayatta kalma modu
17. [x] Haftalık görevler
18. [x] Sezon kartı
19. [x] İlerlemeyi buluta kaydetme (Firebase: otomatik kayıt, 8 harflik kodla yeni telefona taşıma)
20. Seviye zorluklarını gerçek oyuncularla test edip ayarlamak (en sona, şimdilik yok)

### 💰 Mağaza planı (gerçek para)
- **Jetonlar:** 100 jeton ₺5,99 · 200 jeton ₺10,99 · 500 jeton ₺20,99 · 1000 jeton ₺39,99
- **Reklamsız:** ₺19,99 / ay
- **Premium görünümler (her biri ₺24,99):** Elmas, Lego, Altın, Kuzey Işıkları
- **Paketler:**
  - Starter ₺35 / ay: 500 jeton + reklamsız
  - Pro ₺159,99 / ay: her gün 500 jeton + reklamsız + Kuzey Işıkları
  - Master ₺319,99 / ay: her gün 1000 jeton + reklamsız + bütün premium görünümler

## 💡 Yeni fikirler (30 Kasım 2026)
Sıralamak için numaralı yazdım. İstediklerine ok koy, yine sırala.

**Hemen yapılabilir**
1. [x] **Yılbaşı etkinliği** (Aralık): Karlı gökyüzü, hediye kutusu blokları, yılbaşı ağacı görünümü, sadece Aralık'ta açılan özel görevler
2. [x] **Ateş Taşı'nda lav fışkırması**: Yerden ara ara lav topu fışkırır, kuleye çarparsa sallar
3. [x] **Rekor bayrağı**: Rekor kırınca kulenin tepesine bayrak dikilir, havai fişek patlar
4. [x] **Şans çarkı**: Günde bir ücretsiz çevirme (jeton, güçlendirme, görünüm parçası), reklam izleyince bir çevirme daha
5. [x] **Geri al güçlendirmesi**: Son konan bloğu geri alır (kule yıkılmadan önce)
6. [x] **Maskot**: Kulenin tepesinde duran küçük bir kedi ya da robot. Kostümleri mağazadan alınır
7. [x] **Kule fotoğrafı**: Oyun bitince kulenin resmini kaydet ve arkadaşlarına gönder (oyunun reklamı da olur)
8. [x] **Ana ekrana ekle (PWA)**: Oyun telefonda uygulama gibi açılır, internet olmadan da oynanır
9. [x] **Bulmaca seviyeleri**: "Sadece 8 blokla 10 kat çık" gibi kısıtlı seviyeler
10. [x] **Kombo şov**: x5 ve üstü mükemmelde ekran parlar, özel ses ve ekstra jeton

**Biraz daha düşünmemiz gerekenler**
11. [x] **Arkadaş sıralaması**: Arkadaş kodu ile sadece arkadaşlarının olduğu bir tablo
12. [x] **Hafta sonu turnuvası**: Cumartesi ve pazar, ilk 10'a büyük ödül
13. [x] **Kendi bloğunu tasarla**: Renk ve desen seçerek kendi görünümünü yap
14. [x] **İki kişilik mod**: Aynı telefonda sırayla blok koyma, kuleyi kim yıkarsa kaybeder
15. [x] **Renk körü modu ve büyük yazılar** (daha çok kişi oynayabilsin)

**Para kazanmak için büyük adımlar**
16. [~] **Telefon uygulaması (Capacitor)**: Google Play'e çıkış (bunun için bir Google Play geliştirici hesabı gerekiyor, tek seferlik yaklaşık 25 dolar) → Yol haritası: YAYIN.md (Google Play hesabı gerekiyor)
17. [~] **Gerçek reklamlar (AdMob)** ve **gerçek ödeme** (Google Play satın alma) → Test sürümleri oyunda hazır; AdMob ve ödeme profili hesapları gerekiyor (YAYIN.md)
18. [~] **Hile koruması**: Sıralamadaki skorların sunucuda kontrol edilmesi → Kurallarla temel koruma var (yazma sınırı, skor düşemez); tam koruma için App Check / Blaze (YAYIN.md)

## ✅ Yapılanlar
### 🏗️ Temel oyun
- [x] Temel oyun: vinç, sallanan blok, denge, rüzgâr
- [x] Günlük ödül (7 günlük takvim)
- [x] Görünümler (blok ve gökyüzü)
- [x] Yeni bloklar: Buz, Balon, Bomba
- [x] Güçlendirmeler (Yapıştırıcı, Rüzgâr Dur, Yardım Çizgisi, Geri Al) ve bölgeler
- [x] Seviyeler, yıldızlar, roketle gezegene uçuş (Yeşilova → Kızıl Kum)
- [x] Yardımcı çizgi kaldırıldı (göz kararı oynanış)
- [x] Günlük görevler + bonus sandık

### 🪐 Gezegenler
- [x] **Buzul**: Buz bloklar çok gelir, zemin kaygan
- [x] **Ateş Taşı**: Bazı bloklar ısınıp küçülür, havada kıvılcımlar uçar, yerden lav topları fışkırır
- [x] **Mantarya**: Zıplayan mantar bloklar, düşük yerçekimi
- [x] **Halka Dünya**: Yerçekimi yön değiştirir, kule yana çekilir
- [x] **Kristal Çekirdek**: Son gezegen, her şeyin karışık geldiği zor final

### 🧱 Bloklar
- [x] **Yapışkan blok**: Üstüne konan blok kaymaz
- [x] **Mıknatıs**: Düşen bloğu biraz kendine çeker
- [x] **Cam blok**: Çok ağır blok konursa kırılır
- [x] **Yaylı blok**: Üstüne konan blok bir kez zıplar
- [x] **Hayalet blok**: Yarı görünmez, yeri tahmin edilmeli

### 🎮 Oyun modları
- [x] **Haftalık meydan okuma**: Herkese aynı kule ve aynı rüzgâr, en yüksek skor kazanır
- [x] **Zamana karşı**: 60 saniyede en yüksek kule
- [x] **Patron seviyeleri**: Her gezegenin 5. seviyesinde dev bir rüzgâr ya da deprem
- [x] **Hayatta kalma**: Yere sürekli deprem gelir, kuleyi ayakta tut

### 🏆 Oyuncuyu geri getiren şeyler
- [x] **Başarımlar** (ör. "100 mükemmel koyuş", "ilk bomba", "uzaya ilk çıkış") ve rozetler
- [x] **Haftalık görevler**: Günlük görevlerden daha büyük ödüllü
- [x] **Sezon kartı**: Oynadıkça seviye atlayan ödül yolu (ücretsiz + ücretli sıra)
- [x] **Sıralama tablosu**: Sonsuz Kule ve haftalık tablo

### 🎨 Görünüm ve his
- [x] Yeni blok görünümleri: Şeker, Lego, Taş, Kristal, Elmas, Ejderha
- [x] Yeni gökyüzleri: Kuzey Işıkları, Yağmurlu, Deniz Altı
- [x] Kule yıkılırken ağır çekim
- [x] Ses efekti ve müzik açma/kapatma ayrı ayrı
- [x] Rekor bayrağı: rekor geçilince kulenin tepesine bayrak dikilir, havai fişek patlar, önceki rekor çizgiyle gösterilir

### 🔧 Teknik işler
- [x] İlerlemeyi buluta kaydetme (telefon değişince kaybolmasın)
- [x] İlk açılışta kısa eğitim (nasıl oynanır)
- [x] İngilizce dil desteği (daha çok oyuncu)

## 🏆 Oyuncuyu geri getiren şeyler
- [~] **Bildirim**: "Günlük ödülün hazır!" (ayarı hazır, telefonda gerçekten çalışması uygulama olunca)

## 💰 Para kazanma (telefon uygulaması olunca)
- [~] Ödüllü reklamlar: Devam et, 2 kat günlük ödül, ücretsiz güçlendirme (test reklamıyla çalışıyor, gerçek reklam uygulama olunca)
- [~] "Reklamları kaldır" satın alımı (test modunda hazır)
- [~] Premium görünümler ₺24,99 (test modunda hazır)
- [~] Jeton paketleri (test modunda hazır)
- [ ] Capacitor ile Google Play ve App Store'a çıkış

## 🔧 Teknik işler
- [ ] Seviye zorluklarını gerçek oyuncularla test edip ayarlamak
