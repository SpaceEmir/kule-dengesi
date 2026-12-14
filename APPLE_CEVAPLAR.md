# Apple'ın soruları ve cevapları

App Store Connect'te uygulamayı ilk kez hazırlarken Apple birkaç soru listesi soruyor. 👨 Baban bu dosyaya bakarak işaretlesin.
Cevaplar oyunun **şu anki** hâline göre (14 Aralık 2026). Uygulamada Google AdMob ödüllü reklamları ve iPhone'un takip izni sorusu var (şimdilik Google'ın test reklamlarıyla).

---

## 1. Uygulama gizliliği (App Privacy) · ADIMLAR 6.3
Yer: App Store Connect → Uygulama → **App Privacy** → Get Started

**Gizlilik politikası adresi (Privacy Policy URL):** https://spaceemir.github.io/kule-dengesi/privacy.html

**"Do you or your third-party partners collect data from this app?"** → **Yes, we collect data from this app**

Toplanan bilgi türleri (sadece bunları işaretle):

| Apple'daki kategori | Bilgi türü | Oyunda ne? | Amaç (Purpose) | Kişiye bağlı mı? (Linked to user) | Takip (Tracking) |
|---|---|---|---|---|---|
| Identifiers | **User ID** | Firebase'in her cihaza verdiği rastgele kimlik numarası | App Functionality | **Yes** | No |
| User Content | **Gameplay Content** | Takma ad, skorlar, oyun ilerlemesi (bulut kaydı), kendi yaptığın seviyeler, takım adı | App Functionality | **Yes** | No |
| Purchases | **Purchase History** | Hangi ürünü aldığın (yönetici sayfasında görünüyor) | App Functionality, Analytics | **Yes** | No |
| Usage Data | **Product Interaction** | Oynama süresi, geçilen seviyeler | Analytics | **Yes** | No |
| Identifiers | **Device ID** | Reklam kimliği (Google AdMob; sadece oyuncu takibe izin verirse) | Third-Party Advertising | **Yes** | **Yes** |
| Usage Data | **Advertising Data** | Hangi reklam gösterildi, izlendi mi (Google AdMob) | Third-Party Advertising | No | **Yes** |
| Location | **Coarse Location** | IP adresinden yaklaşık konum (Google AdMob) | Third-Party Advertising | No | **Yes** |
| Diagnostics | **Crash Data**, **Performance Data** | Reklam aracının hata bilgileri (Google AdMob) | App Functionality | No | No |

Bunları **işaretleme** (oyun toplamıyor): Contact Info (ad, e-posta, telefon), Health, Financial Info (kart bilgisi Apple'da kalır), Precise Location, Sensitive Info, Contacts, Emails or Text Messages, Photos or Videos, Audio, Browsing History, Search History.

Her türün sonunda gelen sorular: tablodaki "Kişiye bağlı mı?" ve "Takip" sütunlarına göre cevapla.
Takip (Tracking) sadece reklam bilgileri için **Yes**: oyuncu iPhone'un sorusunda izin verirse Google reklam kimliğini kullanır.


---

## 2. Yaş derecelendirmesi (Age Rating) · ADIMLAR 6.4
Yer: App Store Connect → Uygulama → **App Information** → Age Rating → Edit

| Soru | Cevap | Neden |
|---|---|---|
| Parental Controls (ebeveyn denetimi) | No | Oyunda ayrı bir ebeveyn bölümü yok |
| Age Assurance (yaş doğrulama) | No | |
| Unrestricted Web Access (serbest internet gezme) | **No** | Oyun sadece kendi Yardım ve Gizlilik sayfalarını açıyor |
| User-Generated Content (oyuncuların yaptığı içerik) | **Yes** | Takma adlar ve takım adları sıralamada görünüyor. Kötü kelime filtresi, şikayet etme ve gizleme var |
| Messaging and Chat (mesajlaşma) | **No** | Oyuncular birbirine yazı yazamıyor; sadece hazır hediye (jeton) gönderiliyor |
| Advertising (reklam) | **Yes** | İsteğe bağlı ödüllü reklamlar (Google AdMob) |
| Profanity or Crude Humor (küfür) | None | |
| Horror/Fear Themes (korku) | None | |
| Alcohol, Tobacco, or Drug Use | None | |
| Medical or Treatment Information | None | |
| Health or Wellness Topics | No | |
| Mature or Suggestive Themes | None | |
| Sexual Content or Nudity | None | |
| Graphic Sexual Content and Nudity | None | |
| Cartoon or Fantasy Violence (çizgi şiddet) | None | Bloklar düşüyor, kimseye zarar verilmiyor |
| Realistic Violence | None | |
| Prolonged Graphic or Sadistic Realistic Violence | None | |
| Guns or Other Weapons | None | |
| Simulated Gambling (kumar benzeri) | **None** | Şans çarkı kumar oyunu değil: para ya da para değeri olan bir şey kazanılmıyor, sadece oyun içi jeton ve güçlendirme. Kazanma şansları ekranda yazıyor |
| Contests (yarışmalar) | **Infrequent/Mild** | Hafta sonu turnuvası ve haftalık sıralama (ödül sadece oyun içi jeton) |
| Gambling (gerçek parayla kumar) | **No** | |
| Loot Boxes (sorulursa) | **Yes** | Şans çarkı çevirmeleri parayla da alınabiliyor; ihtimaller gösteriliyor |

**Beklenen sonuç:** 9+ ya da 13+ (Apple kendisi hesaplıyor). **Made for Kids** kutusunu **işaretleme** (Emir'in kararı, ADIMLAR 6.5).

---

## 3. Şifreleme sorusu (Export Compliance)
Her yeni sürüm yüklenirken Apple "Uygulama şifreleme kullanıyor mu?" diye sorar. Oyun sadece normal internet bağlantısı (HTTPS) kullanıyor, bu "muaf" sayılıyor.
🤖 Cevap uygulamanın içinde yazılı (`ITSAppUsesNonExemptEncryption = NO`), Apple artık bu soruyu sormayacak. Sorarsa: **"None of the algorithms mentioned above"** / **No**.

---

## 4. Diğer alanlar

| Alan | Cevap |
|---|---|
| Content Rights: "Does your app contain, show, or access third-party content?" | **No** (bütün çizimler, sesler ve yazılar oyunun kendisine ait) |
| Sign-In required? (giriş gerekiyor mu?) | **No** |
| Destek adresi (Support URL) | https://spaceemir.github.io/kule-dengesi/help.html |
| Pazarlama adresi (Marketing URL) | https://spaceemir.github.io/kule-dengesi/ |
| Telif (Copyright) | © 2026 babanın adı soyadı |
| Cihazlar | iPhone ve iPad |

---

## 5. İnceleme notları (App Review Information) · ADIMLAR 9.1
Yer: Uygulamanın sürüm sayfası → en altta **App Review Information**

- **Sign-in required:** işaretleme (giriş yok)
- **Contact Information:** 👨 babanın adı, telefonu ve e-postası (Apple sadece sorun olursa ulaşmak için kullanır)
- **Notes** kutusuna aşağıdaki İngilizce metni aynen yapıştır:

```
Thank you for reviewing Tower Balance!

HOW TO PLAY
- No account or sign-in is needed. On first launch, pick any nickname (or tap "Random") and a short tutorial starts.
- Tap the screen to drop the swinging block. Stack blocks without letting the tower fall.
- Main menu: Levels (9 planets x 10 levels), Endless Tower, Modes, Weekly, Leaderboard, Wheel, Shop, Quests, Daily reward, Achievements, Season, Settings.

IN-APP PURCHASES
- All purchases are in the Shop (main menu > Shop > "Premium" tab), plus "Continue" on the game-over screen, "Skip level" on the level intro screen and extra spins on the Lucky Wheel screen.
- Coin packs, continues, wheel spins, level skips and bundles are consumables. Premium block skins and skies are non-consumables. The season pass is a non-renewing subscription. No Ads, Starter, Pro and Master are auto-renewable monthly subscriptions in one group.
- Settings > "Restore purchases" restores non-consumables and subscriptions.
- The Lucky Wheel screen shows the odds of every prize before any purchase (Guideline 3.1.1). Prizes are only in-game items with no real-world value.

USER-GENERATED CONTENT
- Nicknames and team names appear on leaderboards. Names are checked by a word filter. Players can tap any name on a leaderboard to report it; the name is hidden for that player at once and the report goes to our moderation page, where we remove the name or score.
- There is no chat or messaging between players.

ADS
- Rewarded ads (Google AdMob) are optional: they only play when the player taps a "watch an ad" button. The App Tracking Transparency prompt appears before any ad is loaded. No Ads subscribers get rewards without ads.

ACCOUNT DELETION
- Settings > "Delete my data" deletes all progress on the device and in the cloud (Guideline 5.1.1(v)).

OTHER
- Works offline. Leaderboards, tournaments, teams and cloud save need an internet connection.
- Help page: https://spaceemir.github.io/kule-dengesi/help.html
- Privacy policy: https://spaceemir.github.io/kule-dengesi/privacy.html
```

(Notlara reklam satırı eklendi.)
