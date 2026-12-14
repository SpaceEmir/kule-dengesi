# Tower Balance 🏗️🚀

Telefonda oynanan bir kule dengesi oyunu. Vinçten sallanan blokları bırak, kuleyi rüzgâra karşı dengede tut ve uzaya ulaş!

## Özellikler
- 🚀 Seviyeler: 9 gezegen (🌊 Su Gezegeni ve gizli 🕳️ Kara Delik dahil), 90 seviye, yıldızlar, 🎁 yıldız sandıkları, 👹 patron seviyeleri, 🔦 karanlık seviyeler, roketle uçuş
- ♾️ Sonsuz Kule: bölgeler, 🚩 rekor bayrağı, 👻 arkadaşının hayalet kulesi, ⚔️ meydan okuma linki
- 🎮 Modlar: Zamana Karşı, Hayatta Kalma, 🧩 15 bulmaca, 🛠️ seviye yapıcı, 👥 iki kişilik, 🏁 Haftalık, 🏆 Hafta Sonu Turnuvası
- 25+ blok türü (Altın, Bulut, Sünger dahil) ve 6 güçlendirme (Yapıştırıcı, Rüzgâr Dur, Yardım Çizgisi, Geri Al, Kalkan, Yavaş Vinç)
- 🎉 Etkinlikler: Yılbaşı, 23 Nisan, Bayram, Yaz, Cadılar Bayramı, oyunun doğum günü
- 📋 Görevler, 🏅 başarımlar, 🎟️ sezon kartı, 🎁 günlük ödül, 🎡 şans çarkı, ⬆️ oyuncu seviyesi, 🔥 30 günlük seri, 📒 koleksiyon albümü, 👤 profil
- 🛒 Mağaza: görünümler, 🏷️ günün indirimi, 🐱 maskotlar ve şapkalar, 🎨 blok tasarla, premium bölüm ve 🎒 başlangıç paketi (şimdilik test modu)
- 🏆 Sıralama (Sonsuz, haftalık, 👥 arkadaşlar, 🛡️ takımlar), 🎁 arkadaşa hediye, 📨 davet, ☁️ bulut kaydı (Firebase, kurallar: `firestore.rules`)
- 📸 Kule fotoğrafı, 🔁 tekrar izleme, 📲 ana ekrana ekleme (internetsiz açılır)
- ⚙️ Ayarlar: müzik ve şarkı seçimi, ses, titreşim, bildirim, 10 dil (Türkçe, English, Deutsch, Español, Português, Français, Русский, 日本語, 한국어, 中文), büyük yazılar, renk körü modu, gerçek saate göre gökyüzü

## Fiyatları ve ödülleri değiştirmek
Bütün fiyatlar, jeton ödülleri, sınırlar ve etkinlik tarihleri `settings.json` dosyasında (paketler, devam hakkı, çark çevirme ve ⏭️ seviye atlama dahil). Türkiye dışındaki App Store fiyatları `gercek_para.ulke_fiyatlari` içinde (oyun bunları kullanmaz, `node tools/magaza/urunler.mjs` onları URUNLER.md'ye yazar).
Bir değeri değiştirip kaydet ve gönder, oyun yeni değeri kullanır. Dosyada olmayan bir değer için oyun eski değerini kullanır.

## Diller
Oyunun yazıları Türkçe yazılır. `index.html` içindeki tablolar onları İngilizceye çevirir (Almanca da orada).
Diğer diller `lang/xx.json` dosyalarında: İngilizce yazı → o dildeki yazı. Oyuna yeni bir yazı eklenince:
1. `node tools/lang.mjs eksik es eksik.txt` → çevirisi olmayan yazılar numaralı olarak dosyaya yazılır
2. Aynı numaralarla çevirileri bir dosyaya yaz (`numara<TAB>çeviri`)
3. `node tools/lang.mjs ekle es ceviri.txt` → çeviriler `lang/es.json`'a eklenir
Çevirisi olmayan yazı oyunda İngilizce görünür.

## iPhone uygulaması (ios-app klasörü)
Oyun, **Capacitor** ile iPhone uygulamasına çevrildi. Uygulamanın içinde oyunun kendisi (index.html, lang/, icons/ …) durur; internet sadece bulut kaydı ve sıralama için gerekir.

App Store için gereken Apple Developer hesabının nasıl açılacağı: [APPLE_HESABI.md](APPLE_HESABI.md) · Sıradaki bütün adımlar: [ADIMLAR.md](ADIMLAR.md)

- Oyunda bir şey değişince uygulamayı güncellemek için: `cd ios-app && npm run ios` (oyun dosyalarını uygulamaya kopyalar).
- Xcode ile açmak: `ios-app/ios/App/App.xcodeproj`. Uygulama kimliği: `com.spaceemir.towerbalance`.
- İkon ve açılış ekranı `python3 tools/ikon.py` ile çizilir.
- Masaüstü iCloud'a bağlı olduğu için derleme dosyaları Masaüstü dışında tutulmalı (Xcode'un varsayılan DerivedData klasörü uygundur), yoksa imzalama "detritus" hatası verir.
- Firebase anahtarının izin verilen adreslerinde `capacitor://localhost` var (2026-12-11 eklendi); silinirse uygulamada bulut kaydı ve sıralama çalışmaz.
- iPhone uygulamasında settings.json ve dil dosyaları `kopyala.mjs` tarafından index.html içine gömülür (oradaki web görünümü bu dosyaları eşzamanlı okuyamıyor).

## Yönetici sayfası
https://spaceemir.github.io/kule-dengesi/admin.html — bütün oyuncular: jeton, rekor, seviye, oynama süresi, satın almalar ve kayıttaki her şey.
Bir oyuncuya tıklayıp "✏️ Değerleri değiştir" ile jetonunu, seviyesini/gezegenini, güçlendirmelerini, haklarını ve görünümlerini değiştirebilirsin; oyuncunun oyunu açıksa birkaç saniyede, değilse açılınca uygulanır (değişiklikler `edits/KOD` belgesinde sıraya girer).
Sadece `firestore.rules` içindeki `isAdmin` listesinde olan cihazlarda açılır. Başka bir cihazda sayfa bir kod gösterir; o kod listeye eklenip kurallar yayınlanınca açılır.

## Nasıl oynanır
`index.html` dosyasını bir tarayıcıda aç. Tüm oyun bu tek dosyada.

Geliştirme fikirleri ve sıralama: [FIKIRLER.md](FIKIRLER.md)

Google Play'e çıkış yol haritası: [YAYIN.md](YAYIN.md)
