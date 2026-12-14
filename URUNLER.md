# Tower Balance: satılacak ürünler

Bu dosya kendiliğinden yazılır: `node tools/magaza/urunler.mjs`. Fiyatı ya da miktarı değiştirmek için `settings.json`'u değiştir, sonra komutu tekrar çalıştır.

Toplam **27 ürün**: 14 tüketilebilir, 8 tüketilemez, 1 yenilenmeyen abonelik, 4 aylık abonelik.
Emir fiyatları onayladı ✅ (ADIMLAR 4.2).

## 👨 Baban için: App Store Connect'e girme

1. App Store Connect → **Uygulamalar** → Tower Balance → solda **Monetization** (Para kazanma) → **In-App Purchases** → **+**.
2. **Tür**, **Reference Name** (sadece sizin gördüğünüz ad) ve **Product ID** (ürün kodu) aşağıdaki tablodan aynen kopyalanır. Ürün kodu sonradan **değiştirilemez**, harfi harfine aynı olmalı.
3. **Price** (fiyat): Emir her ülke için fiyatı kendisi seçti (aşağıda **Ülkelere göre fiyatlar**). Şöyle girilir:
   - **Base Country** (ana ülke) olarak **United States** seç ve ABD fiyatını yaz. Apple listede olmayan ülkelerin fiyatını buna göre kendisi ayarlar.
   - Sonra **Edit / Custom Prices** ile tablodaki diğer ülkelerin fiyatını tek tek elle yaz: **Turkey**, **United Kingdom**, **Japan**, **Korea**, **Brazil** ve euro kullanan ülkeler (en azından **Germany, France, Spain, Italy, Netherlands, Austria, Belgium**).
   - Apple'ın listesinde tam o fiyat yoksa en yakın fiyatı seç.
4. **Localization** (dil): "Add Localization" ile her dil için **Display Name** (ad) ve **Description** (açıklama) aşağıdaki dil bölümlerinden kopyalanır.
5. **Review Information**: ekran görüntüsü olarak oyunun mağaza ekranından bir resim yükle (`pictures/screenshots/ss-30-magaza-premium.jpg`), not olarak "Ürün oyundaki Mağaza ekranında satılıyor" yaz.
6. Aylık olanlar (abonelikler) **Subscriptions** bölümünden girilir: önce **Tower Balance Plus** adında bir abonelik grubu (Subscription Group) oluştur, 4 aboneliği bu grubun içine ekle, süre olarak **1 Month** seç.
   Gruptaki sıralama (en üstte en pahalı): Master, Pro, Starter, Reklamsız. Aynı anda sadece biri açık olur; oyuncu yükseltince Apple farkı kendisi hesaplar.
7. Hepsini girince her ürün "Ready to Submit" olur. Uygulamayı incelemeye gönderirken ürünler de birlikte gönderilir.

## Ürün tablosu

| # | Ürün kodu (Product ID) | Tür | Ad (Reference Name) | Fiyat |
|---|---|---|---|---|
| 1 | `com.spaceemir.towerbalance.coins.c100` | Tüketilebilir (Consumable) | 100 Jeton | ₺7,99 |
| 2 | `com.spaceemir.towerbalance.coins.c200` | Tüketilebilir (Consumable) | 200 Jeton | ₺10,99 |
| 3 | `com.spaceemir.towerbalance.coins.c500` | Tüketilebilir (Consumable) | 500 Jeton | ₺20,99 |
| 4 | `com.spaceemir.towerbalance.coins.c1000` | Tüketilebilir (Consumable) | 1000 Jeton | ₺39,99 |
| 5 | `com.spaceemir.towerbalance.coins.c2000` | Tüketilebilir (Consumable) | 2000 Jeton | ₺79,99 |
| 6 | `com.spaceemir.towerbalance.coins.c5000` | Tüketilebilir (Consumable) | 5000 Jeton | ₺199,99 |
| 7 | `com.spaceemir.towerbalance.cont1` | Tüketilebilir (Consumable) | 1 Devam Hakkı | ₺14,99 |
| 8 | `com.spaceemir.towerbalance.spin4` | Tüketilebilir (Consumable) | 4 Çark Çevirme | ₺19,99 |
| 9 | `com.spaceemir.towerbalance.skip2` | Tüketilebilir (Consumable) | 2 Seviye Atlama | ₺249,99 |
| 10 | `com.spaceemir.towerbalance.starter` | Tüketilebilir (Consumable) | Başlangıç Paketi | ₺19,99 |
| 11 | `com.spaceemir.towerbalance.bundle.guc` | Tüketilebilir (Consumable) | Güçlendirme Paketi | ₺29,99 |
| 12 | `com.spaceemir.towerbalance.bundle.macera` | Tüketilebilir (Consumable) | Macera Paketi | ₺49,99 |
| 13 | `com.spaceemir.towerbalance.bundle.stil` | Tüketilebilir (Consumable) | Stil Paketi | ₺59,99 |
| 14 | `com.spaceemir.towerbalance.bundle.mega` | Tüketilebilir (Consumable) | Mega Paket | ₺119,99 |
| 15 | `com.spaceemir.towerbalance.pass` | Yenilenmeyen abonelik (Non-Renewing Subscription) | Premium Sezon Kartı | ₺69,99 |
| 16 | `com.spaceemir.towerbalance.skin.diamond` | Tüketilemez (Non-Consumable) | Elmas Bloklar | ₺24,99 |
| 17 | `com.spaceemir.towerbalance.skin.lego` | Tüketilemez (Non-Consumable) | Lego Bloklar | ₺24,99 |
| 18 | `com.spaceemir.towerbalance.skin.gold` | Tüketilemez (Non-Consumable) | Altın Bloklar | ₺24,99 |
| 19 | `com.spaceemir.towerbalance.skin.stone` | Tüketilemez (Non-Consumable) | Taş Bloklar | ₺24,99 |
| 20 | `com.spaceemir.towerbalance.skin.crystal` | Tüketilemez (Non-Consumable) | Kristal Bloklar | ₺24,99 |
| 21 | `com.spaceemir.towerbalance.skin.aurora` | Tüketilemez (Non-Consumable) | Kuzey Işıkları | ₺24,99 |
| 22 | `com.spaceemir.towerbalance.skin.rain` | Tüketilemez (Non-Consumable) | Yağmurlu Gökyüzü | ₺24,99 |
| 23 | `com.spaceemir.towerbalance.skin.sea` | Tüketilemez (Non-Consumable) | Deniz Altı | ₺24,99 |
| 24 | `com.spaceemir.towerbalance.sub.noads` | Otomatik yenilenen abonelik (Auto-Renewable Subscription) | Reklamsız | ₺19,99 / ay |
| 25 | `com.spaceemir.towerbalance.sub.starter` | Otomatik yenilenen abonelik (Auto-Renewable Subscription) | Starter (aylık) | ₺35 / ay |
| 26 | `com.spaceemir.towerbalance.sub.pro` | Otomatik yenilenen abonelik (Auto-Renewable Subscription) | Pro (aylık) | ₺159,99 / ay |
| 27 | `com.spaceemir.towerbalance.sub.master` | Otomatik yenilenen abonelik (Auto-Renewable Subscription) | Master (aylık) | ₺319,99 / ay |

## Ülkelere göre fiyatlar

Emir her ülkeye ayrı fiyat koydu (14 Aralık 2026): insanların daha çok kazandığı ülkelerde fiyat biraz daha yüksek. Değiştirmek için `settings.json` → `gercek_para.ulke_fiyatlari`.

| Ürün | Türkiye | ABD | Euro ülkeleri | İngiltere | Japonya | Kore | Brezilya |
|---|---|---|---|---|---|---|---|
| 100 Jeton | ₺7,99 | $0.29 | €0,29 | £0.29 | ¥50 | ₩500 | R$ 1,49 |
| 200 Jeton | ₺10,99 | $0.49 | €0,49 | £0.49 | ¥80 | ₩800 | R$ 1,99 |
| 500 Jeton | ₺20,99 | $1.49 | €0,99 | £0.99 | ¥160 | ₩1,500 | R$ 3,49 |
| 1000 Jeton | ₺39,99 | $1.99 | €1,99 | £1.49 | ¥300 | ₩2,900 | R$ 5,99 |
| 2000 Jeton | ₺79,99 | $3.99 | €3,99 | £3.49 | ¥600 | ₩5,900 | R$ 12,99 |
| 5000 Jeton | ₺199,99 | $11.99 | €9,99 | £8.99 | ¥1,500 | ₩15,000 | R$ 29,99 |
| 1 Devam Hakkı | ₺14,99 | $0.49 | €0,49 | £0.49 | ¥120 | ₩1,000 | R$ 2,49 |
| 4 Çark Çevirme | ₺19,99 | $0.99 | €0,99 | £0.99 | ¥150 | ₩1,500 | R$ 2,99 |
| 2 Seviye Atlama | ₺249,99 | $14.99 | €12,99 | £11.99 | ¥1,800 | ₩19,000 | R$ 39,99 |
| Başlangıç Paketi | ₺19,99 | $0.99 | €0,99 | £0.99 | ¥150 | ₩1,500 | R$ 2,99 |
| Güçlendirme Paketi | ₺29,99 | $1.99 | €1,49 | £1.49 | ¥250 | ₩2,200 | R$ 4,99 |
| Macera Paketi | ₺49,99 | $2.99 | €2,49 | £2.49 | ¥400 | ₩3,300 | R$ 7,99 |
| Stil Paketi | ₺59,99 | $3.49 | €3,49 | £2.99 | ¥450 | ₩4,400 | R$ 9,99 |
| Mega Paket | ₺119,99 | $6.99 | €6,99 | £5.99 | ¥900 | ₩8,900 | R$ 19,99 |
| Premium Sezon Kartı | ₺69,99 | $3.99 | €3,99 | £3.49 | ¥500 | ₩4,900 | R$ 11,99 |
| Elmas Bloklar | ₺24,99 | $1.49 | €1,49 | £0.99 | ¥200 | ₩1,900 | R$ 3,99 |
| Lego Bloklar | ₺24,99 | $1.49 | €1,49 | £0.99 | ¥200 | ₩1,900 | R$ 3,99 |
| Altın Bloklar | ₺24,99 | $1.49 | €1,49 | £0.99 | ¥200 | ₩1,900 | R$ 3,99 |
| Taş Bloklar | ₺24,99 | $1.49 | €1,49 | £0.99 | ¥200 | ₩1,900 | R$ 3,99 |
| Kristal Bloklar | ₺24,99 | $1.49 | €1,49 | £0.99 | ¥200 | ₩1,900 | R$ 3,99 |
| Kuzey Işıkları | ₺24,99 | $1.49 | €1,49 | £0.99 | ¥200 | ₩1,900 | R$ 3,99 |
| Yağmurlu Gökyüzü | ₺24,99 | $1.49 | €1,49 | £0.99 | ¥200 | ₩1,900 | R$ 3,99 |
| Deniz Altı | ₺24,99 | $1.49 | €1,49 | £0.99 | ¥200 | ₩1,900 | R$ 3,99 |
| Reklamsız | ₺19,99 | $0.99 | €0,99 | £0.99 | ¥150 | ₩1,500 | R$ 2,99 |
| Starter (aylık) | ₺35 | $1.99 | €1,99 | £1.49 | ¥250 | ₩2,500 | R$ 5,99 |
| Pro (aylık) | ₺159,99 | $9.99 | €8,99 | £7.99 | ¥1,200 | ₩11,000 | R$ 24,99 |
| Master (aylık) | ₺319,99 | $19.99 | €17,99 | £14.99 | ¥2,500 | ₩22,000 | R$ 49,99 |

Aylık aboneliklerde fiyat her ay ödenir. App Store Connect'teki ülke adları: ABD = **United States**, Euro ülkeleri = **Germany, France, Spain, Italy… (euro kullanan her ülke)**, İngiltere = **United Kingdom**, Japonya = **Japan**, Kore = **Korea, Republic of**, Brezilya = **Brazil**, Türkiye = **Turkey**.

**Satış yapılmayacak ülkeler:**
- **Çin (China mainland):** Çin'de oyun satmak için hükümetten özel izin (oyun lisansı) gerekiyor. App Store Connect → **Pricing and Availability** → ülke listesinden **China mainland**'in işaretini kaldır. Çince dil oyunda kalır (Tayvan, Hong Kong, Singapur'daki oyuncular için).
- **Rusya:** Apple şu an Rusya'da uygulama içi satış yapmıyor; oyun orada indirilebilir ama satın alma çalışmaz. Bir şey yapmaya gerek yok.

**Neden bu türler?**
- Jetonlar, devam hakları, çark, seviye atlama ve paketler bitince tekrar alınabilir → tüketilebilir. Telefon değişince bulut kaydı geri getirir.
- Premium görünümler bir kez alınır ve sonsuza kadar kalır → tüketilemez. Apple bunları "Satın alımları geri yükle" ile geri verir.
- Sezon kartı bir sezon (sınırlı süre) geçerli → yenilenmeyen abonelik.
- Reklamsız, Starter, Pro ve Master her ay yenilenir → otomatik yenilenen abonelik. Oyuncu iPhone Ayarlar → Abonelikler'den iptal edebilir.

## Her dilde adlar ve açıklamalar

Sınırlar: ad en fazla 30, açıklama en fazla 45 karakter (hepsi kontrol edildi ✅).

### Turkish

| Ürün kodu | Display Name | Description |
|---|---|---|
| `…coins.c100` | 100 Jeton | Mağazada harcamak için 100 jeton |
| `…coins.c200` | 200 Jeton | Mağazada harcamak için 200 jeton |
| `…coins.c500` | 500 Jeton | Mağazada harcamak için 500 jeton |
| `…coins.c1000` | 1000 Jeton | Mağazada harcamak için 1000 jeton |
| `…coins.c2000` | 2000 Jeton | Mağazada harcamak için 2000 jeton |
| `…coins.c5000` | 5000 Jeton | Mağazada harcamak için 5000 jeton |
| `…cont1` | 1 Devam Hakkı | Kule yıkılınca kaldığın yerden devam et |
| `…spin4` | 4 Çark Çevirme | Şans çarkını 4 kez daha çevir |
| `…skip2` | 2 Seviye Atlama | Takıldığın seviyeyi geç |
| `…starter` | Başlangıç Paketi | 500 jeton, güçlendirmeler ve Robot maskot |
| `…bundle.guc` | Güçlendirme Paketi | 300 jeton + her güçlendirmeden 5 |
| `…bundle.macera` | Macera Paketi | 1000 jeton, güçlendirme, devam ve çark |
| `…bundle.stil` | Stil Paketi | Ejderha, taç, uzay gökyüzü, neon blok |
| `…bundle.mega` | Mega Paket | 3000 jeton ve bir sürü güçlendirme |
| `…pass` | Premium Sezon Kartı | Bu sezonun premium ödüllerini aç |
| `…skin.diamond` | Elmas Bloklar | Premium blok görünümü |
| `…skin.lego` | Lego Bloklar | Premium blok görünümü |
| `…skin.gold` | Altın Bloklar | Premium blok görünümü |
| `…skin.stone` | Taş Bloklar | Premium blok görünümü |
| `…skin.crystal` | Kristal Bloklar | Premium blok görünümü |
| `…skin.aurora` | Kuzey Işıkları | Premium gökyüzü |
| `…skin.rain` | Yağmurlu Gökyüzü | Premium gökyüzü |
| `…skin.sea` | Deniz Altı | Premium gökyüzü |
| `…sub.noads` | Reklamsız | Ödülleri reklam izlemeden al |
| `…sub.starter` | Starter (aylık) | Her ay 750 jeton ve reklamsız |
| `…sub.pro` | Pro (aylık) | Her gün 500 jeton, reklamsız |
| `…sub.master` | Master (aylık) | Her gün 1000 jeton, bütün premium görünümler |

### English (U.S.)

| Ürün kodu | Display Name | Description |
|---|---|---|
| `…coins.c100` | 100 Coins | 100 coins to spend in the shop |
| `…coins.c200` | 200 Coins | 200 coins to spend in the shop |
| `…coins.c500` | 500 Coins | 500 coins to spend in the shop |
| `…coins.c1000` | 1000 Coins | 1000 coins to spend in the shop |
| `…coins.c2000` | 2000 Coins | 2000 coins to spend in the shop |
| `…coins.c5000` | 5000 Coins | 5000 coins to spend in the shop |
| `…cont1` | 1 Continue | Keep going after your tower falls |
| `…spin4` | 4 Wheel Spins | Spin the lucky wheel 4 more times |
| `…skip2` | 2 Level Skips | Skip a level you are stuck on |
| `…starter` | Starter Pack | 500 coins, power-ups and Robot mascot |
| `…bundle.guc` | Power-Up Pack | 300 coins + 5 of every power-up |
| `…bundle.macera` | Adventure Pack | 1000 coins, power-ups, continues, spins |
| `…bundle.stil` | Style Pack | Dragon, crown, space sky, neon blocks |
| `…bundle.mega` | Mega Pack | 3000 coins and lots of power-ups |
| `…pass` | Premium Season Pass | Unlock this season's premium rewards |
| `…skin.diamond` | Diamond Blocks | Premium block skin |
| `…skin.lego` | Brick Blocks | Premium block skin |
| `…skin.gold` | Gold Blocks | Premium block skin |
| `…skin.stone` | Stone Blocks | Premium block skin |
| `…skin.crystal` | Crystal Blocks | Premium block skin |
| `…skin.aurora` | Northern Lights Sky | Premium sky |
| `…skin.rain` | Rainy Sky | Premium sky |
| `…skin.sea` | Under the Sea Sky | Premium sky |
| `…sub.noads` | No Ads | Get rewards without watching ads |
| `…sub.starter` | Starter (monthly) | 750 coins every month, no ads |
| `…sub.pro` | Pro (monthly) | 500 coins every day, no ads |
| `…sub.master` | Master (monthly) | 1000 coins a day, all premium skins |

### German

| Ürün kodu | Display Name | Description |
|---|---|---|
| `…coins.c100` | 100 Münzen | 100 Münzen für den Shop |
| `…coins.c200` | 200 Münzen | 200 Münzen für den Shop |
| `…coins.c500` | 500 Münzen | 500 Münzen für den Shop |
| `…coins.c1000` | 1000 Münzen | 1000 Münzen für den Shop |
| `…coins.c2000` | 2000 Münzen | 2000 Münzen für den Shop |
| `…coins.c5000` | 5000 Münzen | 5000 Münzen für den Shop |
| `…cont1` | 1 Weiterspielen | Weiterspielen, wenn der Turm fällt |
| `…spin4` | 4 Glücksrad-Drehs | Dreh das Glücksrad 4 Mal mehr |
| `…skip2` | 2 Level überspringen | Überspring ein schweres Level |
| `…starter` | Startpaket | 500 Münzen, Extras und Roboter |
| `…bundle.guc` | Extra-Paket | 300 Münzen + 5 von jedem Extra |
| `…bundle.macera` | Abenteuer-Paket | 1000 Münzen, Extras, Weiter, Drehs |
| `…bundle.stil` | Style-Paket | Drache, Krone, Weltraum, Neon-Blöcke |
| `…bundle.mega` | Mega-Paket | 3000 Münzen und viele Extras |
| `…pass` | Premium-Saisonpass | Premium-Belohnungen dieser Saison |
| `…skin.diamond` | Diamant-Blöcke | Premium-Blockdesign |
| `…skin.lego` | Bausteine | Premium-Blockdesign |
| `…skin.gold` | Gold-Blöcke | Premium-Blockdesign |
| `…skin.stone` | Stein-Blöcke | Premium-Blockdesign |
| `…skin.crystal` | Kristall-Blöcke | Premium-Blockdesign |
| `…skin.aurora` | Nordlicht-Himmel | Premium-Himmel |
| `…skin.rain` | Regenhimmel | Premium-Himmel |
| `…skin.sea` | Unterwasser-Himmel | Premium-Himmel |
| `…sub.noads` | Keine Werbung | Belohnungen ohne Werbung |
| `…sub.starter` | Starter (monatlich) | 750 Münzen pro Monat, ohne Werbung |
| `…sub.pro` | Pro (monatlich) | 500 Münzen pro Tag, ohne Werbung |
| `…sub.master` | Master (monatlich) | 1000 Münzen am Tag, alle Premium-Looks |

### Spanish (Spain)

| Ürün kodu | Display Name | Description |
|---|---|---|
| `…coins.c100` | 100 monedas | 100 monedas para la tienda |
| `…coins.c200` | 200 monedas | 200 monedas para la tienda |
| `…coins.c500` | 500 monedas | 500 monedas para la tienda |
| `…coins.c1000` | 1000 monedas | 1000 monedas para la tienda |
| `…coins.c2000` | 2000 monedas | 2000 monedas para la tienda |
| `…coins.c5000` | 5000 monedas | 5000 monedas para la tienda |
| `…cont1` | 1 continuación | Sigue jugando si tu torre cae |
| `…spin4` | 4 giros de ruleta | Gira la ruleta 4 veces más |
| `…skip2` | 2 saltos de nivel | Salta un nivel difícil |
| `…starter` | Pack de inicio | 500 monedas, potenciadores y Robot |
| `…bundle.guc` | Pack de potenciadores | 300 monedas + 5 de cada potenciador |
| `…bundle.macera` | Pack de aventura | 1000 monedas, potenciadores y más |
| `…bundle.stil` | Pack de estilo | Dragón, corona, cielo espacial, neón |
| `…bundle.mega` | Mega pack | 3000 monedas y muchos potenciadores |
| `…pass` | Pase de temporada Premium | Premios premium de esta temporada |
| `…skin.diamond` | Bloques de diamante | Aspecto de bloques premium |
| `…skin.lego` | Bloques de ladrillo | Aspecto de bloques premium |
| `…skin.gold` | Bloques de oro | Aspecto de bloques premium |
| `…skin.stone` | Bloques de piedra | Aspecto de bloques premium |
| `…skin.crystal` | Bloques de cristal | Aspecto de bloques premium |
| `…skin.aurora` | Cielo de aurora | Cielo premium |
| `…skin.rain` | Cielo lluvioso | Cielo premium |
| `…skin.sea` | Cielo submarino | Cielo premium |
| `…sub.noads` | Sin anuncios | Recompensas sin ver anuncios |
| `…sub.starter` | Starter (mensual) | 750 monedas al mes, sin anuncios |
| `…sub.pro` | Pro (mensual) | 500 monedas al día, sin anuncios |
| `…sub.master` | Master (mensual) | 1000 monedas al día y todos los estilos |

### Portuguese (Brazil)

| Ürün kodu | Display Name | Description |
|---|---|---|
| `…coins.c100` | 100 moedas | 100 moedas para gastar na loja |
| `…coins.c200` | 200 moedas | 200 moedas para gastar na loja |
| `…coins.c500` | 500 moedas | 500 moedas para gastar na loja |
| `…coins.c1000` | 1000 moedas | 1000 moedas para gastar na loja |
| `…coins.c2000` | 2000 moedas | 2000 moedas para gastar na loja |
| `…coins.c5000` | 5000 moedas | 5000 moedas para gastar na loja |
| `…cont1` | 1 continuação | Continue quando a torre cair |
| `…spin4` | 4 giros da roleta | Gire a roleta mais 4 vezes |
| `…skip2` | 2 pulos de fase | Pule uma fase difícil |
| `…starter` | Pacote inicial | 500 moedas, poderes e mascote Robô |
| `…bundle.guc` | Pacote de poderes | 300 moedas + 5 de cada poder |
| `…bundle.macera` | Pacote aventura | 1000 moedas, poderes, continuações e giros |
| `…bundle.stil` | Pacote estilo | Dragão, coroa, céu espacial, neon |
| `…bundle.mega` | Mega pacote | 3000 moedas e muitos poderes |
| `…pass` | Passe de Temporada Premium | Prêmios premium desta temporada |
| `…skin.diamond` | Blocos de diamante | Visual de bloco premium |
| `…skin.lego` | Blocos de tijolo | Visual de bloco premium |
| `…skin.gold` | Blocos de ouro | Visual de bloco premium |
| `…skin.stone` | Blocos de pedra | Visual de bloco premium |
| `…skin.crystal` | Blocos de cristal | Visual de bloco premium |
| `…skin.aurora` | Céu de aurora | Céu premium |
| `…skin.rain` | Céu chuvoso | Céu premium |
| `…skin.sea` | Céu submarino | Céu premium |
| `…sub.noads` | Sem anúncios | Ganhe prêmios sem ver anúncios |
| `…sub.starter` | Starter (mensal) | 750 moedas por mês, sem anúncios |
| `…sub.pro` | Pro (mensal) | 500 moedas por dia, sem anúncios |
| `…sub.master` | Master (mensal) | 1000 moedas por dia e todos os visuais |

### French

| Ürün kodu | Display Name | Description |
|---|---|---|
| `…coins.c100` | 100 pièces | 100 pièces à dépenser |
| `…coins.c200` | 200 pièces | 200 pièces à dépenser |
| `…coins.c500` | 500 pièces | 500 pièces à dépenser |
| `…coins.c1000` | 1000 pièces | 1000 pièces à dépenser |
| `…coins.c2000` | 2000 pièces | 2000 pièces à dépenser |
| `…coins.c5000` | 5000 pièces | 5000 pièces à dépenser |
| `…cont1` | 1 reprise | Continue quand ta tour tombe |
| `…spin4` | 4 tours de roue | Tourne la roue 4 fois de plus |
| `…skip2` | 2 sauts de niveau | Passe un niveau difficile |
| `…starter` | Pack de départ | 500 pièces, bonus et mascotte Robot |
| `…bundle.guc` | Pack de bonus | 300 pièces + 5 de chaque bonus |
| `…bundle.macera` | Pack aventure | 1000 pièces, bonus, reprises, tours |
| `…bundle.stil` | Pack style | Dragon, couronne, ciel spatial, néon |
| `…bundle.mega` | Méga pack | 3000 pièces et plein de bonus |
| `…pass` | Passe de saison Premium | Récompenses premium de la saison |
| `…skin.diamond` | Blocs diamant | Look de blocs premium |
| `…skin.lego` | Blocs briques | Look de blocs premium |
| `…skin.gold` | Blocs dorés | Look de blocs premium |
| `…skin.stone` | Blocs de pierre | Look de blocs premium |
| `…skin.crystal` | Blocs de cristal | Look de blocs premium |
| `…skin.aurora` | Ciel aurore boréale | Ciel premium |
| `…skin.rain` | Ciel pluvieux | Ciel premium |
| `…skin.sea` | Ciel sous-marin | Ciel premium |
| `…sub.noads` | Sans pub | Des récompenses sans pub |
| `…sub.starter` | Starter (mensuel) | 750 pièces par mois, sans pub |
| `…sub.pro` | Pro (mensuel) | 500 pièces par jour, sans pub |
| `…sub.master` | Master (mensuel) | 1000 pièces/jour, tous les looks |

### Russian

| Ürün kodu | Display Name | Description |
|---|---|---|
| `…coins.c100` | 100 монет | 100 монет для магазина |
| `…coins.c200` | 200 монет | 200 монет для магазина |
| `…coins.c500` | 500 монет | 500 монет для магазина |
| `…coins.c1000` | 1000 монет | 1000 монет для магазина |
| `…coins.c2000` | 2000 монет | 2000 монет для магазина |
| `…coins.c5000` | 5000 монет | 5000 монет для магазина |
| `…cont1` | 1 продолжение | Играй дальше, если башня упала |
| `…spin4` | 4 вращения колеса | Крути колесо ещё 4 раза |
| `…skip2` | 2 пропуска уровня | Пропусти трудный уровень |
| `…starter` | Стартовый набор | 500 монет, усилители и Робот |
| `…bundle.guc` | Набор усилителей | 300 монет + 5 каждого усилителя |
| `…bundle.macera` | Набор приключений | 1000 монет, усилители и вращения |
| `…bundle.stil` | Стильный набор | Дракон, корона, космос, неон |
| `…bundle.mega` | Мега-набор | 3000 монет и много усилителей |
| `…pass` | Премиум-пропуск сезона | Премиум-награды этого сезона |
| `…skin.diamond` | Алмазные блоки | Премиум-вид блоков |
| `…skin.lego` | Кирпичики | Премиум-вид блоков |
| `…skin.gold` | Золотые блоки | Премиум-вид блоков |
| `…skin.stone` | Каменные блоки | Премиум-вид блоков |
| `…skin.crystal` | Хрустальные блоки | Премиум-вид блоков |
| `…skin.aurora` | Северное сияние | Премиум-небо |
| `…skin.rain` | Дождливое небо | Премиум-небо |
| `…skin.sea` | Подводное небо | Премиум-небо |
| `…sub.noads` | Без рекламы | Награды без просмотра рекламы |
| `…sub.starter` | Starter (месяц) | 750 монет в месяц, без рекламы |
| `…sub.pro` | Pro (месяц) | 500 монет в день, без рекламы |
| `…sub.master` | Master (месяц) | 1000 монет в день, все премиум-виды |

### Japanese

| Ürün kodu | Display Name | Description |
|---|---|---|
| `…coins.c100` | 100コイン | ショップで使える100コイン |
| `…coins.c200` | 200コイン | ショップで使える200コイン |
| `…coins.c500` | 500コイン | ショップで使える500コイン |
| `…coins.c1000` | 1000コイン | ショップで使える1000コイン |
| `…coins.c2000` | 2000コイン | ショップで使える2000コイン |
| `…coins.c5000` | 5000コイン | ショップで使える5000コイン |
| `…cont1` | コンティニュー1回 | タワーが倒れても続きから |
| `…spin4` | ルーレット4回 | ラッキールーレットをあと4回 |
| `…skip2` | レベルスキップ2回 | 難しいレベルをスキップ |
| `…starter` | スターターパック | 500コイン、パワーアップ、ロボット |
| `…bundle.guc` | パワーアップパック | 300コイン＋全パワーアップ5個 |
| `…bundle.macera` | アドベンチャーパック | 1000コイン、パワーアップなど |
| `…bundle.stil` | スタイルパック | ドラゴン、王冠、宇宙の空、ネオン |
| `…bundle.mega` | メガパック | 3000コインとたくさんのパワーアップ |
| `…pass` | プレミアムシーズンパス | 今シーズンのプレミアム報酬 |
| `…skin.diamond` | ダイヤブロック | プレミアムブロック |
| `…skin.lego` | レンガブロック | プレミアムブロック |
| `…skin.gold` | ゴールドブロック | プレミアムブロック |
| `…skin.stone` | 石のブロック | プレミアムブロック |
| `…skin.crystal` | クリスタルブロック | プレミアムブロック |
| `…skin.aurora` | オーロラの空 | プレミアムの空 |
| `…skin.rain` | 雨の空 | プレミアムの空 |
| `…skin.sea` | 海の中の空 | プレミアムの空 |
| `…sub.noads` | 広告なし | 広告を見ずに報酬をゲット |
| `…sub.starter` | スターター（月額） | 毎月750コイン、広告なし |
| `…sub.pro` | プロ（月額） | 毎日500コイン、広告なし |
| `…sub.master` | マスター（月額） | 毎日1000コイン、全プレミアム見た目 |

### Korean

| Ürün kodu | Display Name | Description |
|---|---|---|
| `…coins.c100` | 코인 100개 | 상점에서 쓸 코인 100개 |
| `…coins.c200` | 코인 200개 | 상점에서 쓸 코인 200개 |
| `…coins.c500` | 코인 500개 | 상점에서 쓸 코인 500개 |
| `…coins.c1000` | 코인 1000개 | 상점에서 쓸 코인 1000개 |
| `…coins.c2000` | 코인 2000개 | 상점에서 쓸 코인 2000개 |
| `…coins.c5000` | 코인 5000개 | 상점에서 쓸 코인 5000개 |
| `…cont1` | 이어하기 1회 | 탑이 무너져도 이어서 플레이 |
| `…spin4` | 룰렛 4회 | 행운의 룰렛을 4번 더 |
| `…skip2` | 레벨 건너뛰기 2회 | 어려운 레벨 건너뛰기 |
| `…starter` | 스타터 팩 | 코인 500개, 파워업, 로봇 마스코트 |
| `…bundle.guc` | 파워업 팩 | 코인 300개 + 모든 파워업 5개 |
| `…bundle.macera` | 어드벤처 팩 | 코인 1000개, 파워업, 이어하기, 룰렛 |
| `…bundle.stil` | 스타일 팩 | 드래곤, 왕관, 우주 하늘, 네온 |
| `…bundle.mega` | 메가 팩 | 코인 3000개와 많은 파워업 |
| `…pass` | 프리미엄 시즌 패스 | 이번 시즌 프리미엄 보상 |
| `…skin.diamond` | 다이아몬드 블록 | 프리미엄 블록 스킨 |
| `…skin.lego` | 벽돌 블록 | 프리미엄 블록 스킨 |
| `…skin.gold` | 황금 블록 | 프리미엄 블록 스킨 |
| `…skin.stone` | 돌 블록 | 프리미엄 블록 스킨 |
| `…skin.crystal` | 크리스탈 블록 | 프리미엄 블록 스킨 |
| `…skin.aurora` | 오로라 하늘 | 프리미엄 하늘 |
| `…skin.rain` | 비 오는 하늘 | 프리미엄 하늘 |
| `…skin.sea` | 바닷속 하늘 | 프리미엄 하늘 |
| `…sub.noads` | 광고 제거 | 광고 없이 보상 받기 |
| `…sub.starter` | 스타터 (월간) | 매달 코인 750개, 광고 없음 |
| `…sub.pro` | 프로 (월간) | 매일 코인 500개, 광고 없음 |
| `…sub.master` | 마스터 (월간) | 매일 코인 1000개, 모든 프리미엄 스킨 |

### Chinese (Simplified)

| Ürün kodu | Display Name | Description |
|---|---|---|
| `…coins.c100` | 100金币 | 在商店使用的100金币 |
| `…coins.c200` | 200金币 | 在商店使用的200金币 |
| `…coins.c500` | 500金币 | 在商店使用的500金币 |
| `…coins.c1000` | 1000金币 | 在商店使用的1000金币 |
| `…coins.c2000` | 2000金币 | 在商店使用的2000金币 |
| `…coins.c5000` | 5000金币 | 在商店使用的5000金币 |
| `…cont1` | 1次继续 | 塔倒了也能继续游戏 |
| `…spin4` | 4次转盘 | 幸运转盘再转4次 |
| `…skip2` | 2次跳关 | 跳过卡住的关卡 |
| `…starter` | 新手礼包 | 500金币、道具和机器人吉祥物 |
| `…bundle.guc` | 道具礼包 | 300金币 + 每种道具5个 |
| `…bundle.macera` | 冒险礼包 | 1000金币、道具、继续和转盘 |
| `…bundle.stil` | 风格礼包 | 小龙、王冠、太空天空、霓虹方块 |
| `…bundle.mega` | 超级礼包 | 3000金币和大量道具 |
| `…pass` | 高级赛季通行证 | 解锁本赛季高级奖励 |
| `…skin.diamond` | 钻石方块 | 高级方块外观 |
| `…skin.lego` | 积木方块 | 高级方块外观 |
| `…skin.gold` | 黄金方块 | 高级方块外观 |
| `…skin.stone` | 石头方块 | 高级方块外观 |
| `…skin.crystal` | 水晶方块 | 高级方块外观 |
| `…skin.aurora` | 极光天空 | 高级天空 |
| `…skin.rain` | 雨天天空 | 高级天空 |
| `…skin.sea` | 海底天空 | 高级天空 |
| `…sub.noads` | 去除广告 | 无需看广告即可领奖励 |
| `…sub.starter` | Starter（月度） | 每月750金币，无广告 |
| `…sub.pro` | Pro（月度） | 每天500金币，无广告 |
| `…sub.master` | Master（月度） | 每天1000金币，全部高级外观 |
