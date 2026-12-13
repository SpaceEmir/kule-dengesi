// PICTURES.md dosyasını pictures/ ve videos/ klasörlerine bakarak yeniden yazar.
//   node tools/magaza/liste.mjs
import fs from 'node:fs';
import path from 'node:path';
import {ROOT} from './cdp.mjs';
import {SCENES} from './ekranlar.mjs';

const ls = d => fs.existsSync(path.join(ROOT, d)) ? fs.readdirSync(path.join(ROOT, d)).sort() : [];
const icons = ls('pictures/icons').filter(f => /^icon-\d+\.png$/.test(f));
const shots = ls('pictures/screenshots').filter(f => f.endsWith('.jpg'));
const ads = ls('pictures/appstore').filter(f => /^as-\d+/.test(f));
const vids = ls('videos').filter(f => f.endsWith('.mp4'));
const ICON_NAMES = ['Klasik: mavi gökyüzü, renkli kule ve yıldız', 'Vinç: gece, ay ve vinçte sallanan blok', 'Roket: uzayda kuleden kalkan roket',
  'Kedi: gün batımında kulenin tepesinde kedi', 'Sade: sarı zemin, üç büyük blok', 'Gezegen: halkalı gezegenin üstünde ince kule',
  'Eğik kule: yeşil zemin, dengede duran eğri kule', 'TB: bloklardan yapılmış Tower Balance harfleri', 'Bulutların üstü: bulutlardan yükselen kule ve güneş',
  'Mükemmel: mor zemin, tam üstüne oturan bloklar ve parıltılar', 'Buzul: buz blokları ve kar taneleri', 'Altın taç: kulenin tepesinde parlayan altın taç'];
const AD_NAMES = {ana:'Dokun, bırak, dengede tut! (logolu)', gezegenler:'9 gezegen, 90 seviye', roket:'Roketle uzaya uç!', bulutlar:'Bulutların üstüne çık',
  kum:'Kum fırtınasına dayan', buz:'Buzda kaymadan diz', lav:'Lav toplarından kaç', su:'Su altında kule kur', karadelik:'Kara deliğe meydan oku',
  yildizlar:'3 yıldızın hepsini topla', siralama:'Arkadaşlarınla yarış', gunluk:'Her gün yeni ödüller', cark:'Şans çarkını çevir', susle:'Kuleni istediğin gibi süsle',
  maskot:'Sevimli maskotlar', tasarla:'Kendi seviyeni tasarla', bulmaca:'Zekânı bulmacalarla dene', turnuva:'Hafta sonu turnuvası', modlar:'Bir sürü oyun modu (iki telefon)',
  kolay:'Bir dokunuşla öğren, saatlerce oyna (iki telefon)'};
const VID_NAMES = {'video-1-oynanis':'Oynanış: dokun, bırak, kombo yap, bulutların üstüne çık', 'video-2-gezegenler':'Gezegenler: 6 gezegen ve roket kalkışı',
  'video-3-ozellikler':'Özellikler: seviyeler, 3 yıldız, mağaza, şans çarkı, sıralama'};
// Emir'in seçimleri (tools/magaza/secim.json). Seçilen resimler sırayla pictures/secilen/ klasörüne kopyalanır,
// App Store'a yüklerken o klasördeki sırayla yüklemek yeterli.
const SECIM = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/magaza/secim.json'), 'utf8'));
const adList = ads.filter(f => f !== 'hepsi.jpg');
const SEC_DIR = path.join(ROOT, 'pictures', 'secilen');
fs.rmSync(SEC_DIR, {recursive:true, force:true}); fs.mkdirSync(SEC_DIR, {recursive:true});
const secIcon = `icon-${String(SECIM.ikon).padStart(2, '0')}.png`;
fs.copyFileSync(path.join(ROOT, 'pictures/icons', secIcon), path.join(SEC_DIR, 'ikon.png'));
const secAds = SECIM.appstore.map((n, i) => { const f = adList[n - 1], to = `appstore-${String(i + 1).padStart(2, '0')}.jpg`;
  fs.copyFileSync(path.join(ROOT, 'pictures/appstore', f), path.join(SEC_DIR, to)); return {n, f, to}; });
// iPad için aynı resimlerin iPad sürümleri (pictures/appstore-ipad/, 2064×2752)
const ipadAds = fs.existsSync(path.join(ROOT, 'pictures/appstore-ipad')) ? ls('pictures/appstore-ipad').filter(f => /^as-\d+/.test(f)) : [];
const secIpad = ipadAds.length ? SECIM.appstore.map((n, i) => { const f = ipadAds[n - 1], to = `ipad-${String(i + 1).padStart(2, '0')}.jpg`;
  fs.copyFileSync(path.join(ROOT, 'pictures/appstore-ipad', f), path.join(SEC_DIR, to)); return {n, f, to}; }) : [];
const secVids = SECIM.videolar.map(n => vids[n - 1]);
const sceneDesc = f => { const n = +f.match(/^ss-(\d+)/)[1]; return SCENES[n - 1]?.[1] || f; };

let md = `# Tower Balance: resimler ve videolar

Hepsi oyundan otomatik çekildi ya da çizildi. Beğendiklerinin **numarasını** söylemen yeterli:
- **İkon:** 1 tane seçeceğiz (App Store ve iPhone ana ekranı).
- **App Store resimleri:** en fazla **10 tane** seçebiliriz (Apple sınırı). İlk 3 tanesi en önemlisi, insanlar önce onları görür.
- **Video:** App Store'a en fazla **3 video** konabilir.

Yeniden yapmak için (oyun değişirse): \`node tools/magaza/ekranlar.mjs\`, \`node tools/magaza/ikonlar.mjs\`, \`node tools/magaza/vitrin.mjs\`, iPad için \`TB_IPAD=1 node tools/magaza/ekranlar.mjs\` ve \`TB_IPAD=1 node tools/magaza/vitrin.mjs\`, \`node tools/magaza/videolar.mjs\`, sonra \`node tools/magaza/liste.mjs\`.

---

## 1. İkonlar (${icons.length} tane, 1024×1024)
Hepsini iPhone'daki gibi yan yana görmek için: [pictures/icons/hepsi.png](pictures/icons/hepsi.png)

**Telefonda gerçek boyutu:** Aşağıdaki büyük resimler ikonu çok büyük gösteriyor. iPhone'da ikon parmak ucu kadar küçük olur.
"Telefonda" sütunundaki resimler, ikonun diğer uygulamaların arasında **gerçek boyutta** nasıl göründüğünü gösteriyor.
Onları telefonunda açarsan ekranın tamamını kaplar ve tam gerçekteki gibi görünür.
12 ikon aynı ekranda: [açık duvar kağıdı](pictures/icons/telefonda-hepsi.jpg) · [koyu duvar kağıdı](pictures/icons/telefonda-hepsi-koyu.jpg)

| No | İkon | Telefonda | Açıklama |
|---|---|---|---|
${icons.map((f, i) => { const t = `telefonda-${String(i + 1).padStart(2, '0')}.jpg`; return `| ${i + 1} | <img src="pictures/icons/${f}" width="120"> | <a href="pictures/icons/${t}"><img src="pictures/icons/${t}" width="110"></a> | [${f}](pictures/icons/${f}): ${ICON_NAMES[i] || ''} |`; }).join('\n')}

---

## 2. App Store resimleri (${ads.length} tane, 1320×2868, iPhone 6.9")
Hepsini yan yana görmek için: [pictures/appstore/hepsi.jpg](pictures/appstore/hepsi.jpg)

| No | Resim | Yazı |
|---|---|---|
${ads.filter(f => f !== 'hepsi.jpg').map((f, i) => `| ${i + 1} | <img src="pictures/appstore/${f}" width="140"> | [${f}](pictures/appstore/${f}): ${AD_NAMES[f.replace(/^as-\d+-/, '').replace('.jpg', '')] || ''} |`).join('\n')}

---

## 3. Oyundan ekran görüntüleri (${shots.length} tane, 1320×2868)
Bunlar App Store resimlerinin içinde kullanıldı. İstersen bunlardan da doğrudan App Store'a koyabiliriz.

| No | Ekran | Açıklama |
|---|---|---|
${shots.map((f, i) => `| ${i + 1} | <img src="pictures/screenshots/${f}" width="110"> | [${f}](pictures/screenshots/${f}): ${sceneDesc(f)} |`).join('\n')}

---

## 4. Tanıtım videoları (${vids.length} tane, 886×1920, App Store önizleme boyutu)

| No | Video | Ne gösteriyor |
|---|---|---|
${vids.map((f, i) => `| ${i + 1} | [${f}](videos/${f}) | ${VID_NAMES[f.replace('.mp4', '')] || ''} |`).join('\n')}

Videolar sessiz (sadece boş bir ses izi var, App Store öyle istiyor). İstersen sonra müzik ekleyebiliriz.

---

## Seçimlerin ✅
Seçimler [tools/magaza/secim.json](tools/magaza/secim.json) dosyasında. Seçilen resimler sırayla [pictures/secilen/](pictures/secilen/) klasöründe.

**İkon:** ${SECIM.ikon} (${ICON_NAMES[SECIM.ikon - 1].split(':')[0]})

<img src="pictures/icons/${secIcon}" width="120"> <img src="pictures/icons/telefonda-${String(SECIM.ikon).padStart(2, '0')}.jpg" width="120">

**App Store resimleri (bu sırayla yüklenecek):**

| Sıra | Resim | Dosya |
|---|---|---|
${secAds.map(({n, f, to}, i) => `| ${i + 1} | <img src="pictures/secilen/${to}" width="110"> | [${to}](pictures/secilen/${to}) (resim ${n}: ${AD_NAMES[f.replace(/^as-\d+-/, '').replace('.jpg', '')] || f}) |`).join('\n')}

${secIpad.length ? `**iPad için aynı resimler (2064×2752, iPad 13"; bu sırayla yüklenecek):** ${secIpad.map(({to}) => `[${to}](pictures/secilen/${to})`).join(', ')}
Hepsini yan yana görmek için: [pictures/appstore-ipad/hepsi.jpg](pictures/appstore-ipad/hepsi.jpg). iPad ekran görüntüleri: [pictures/screenshots-ipad/](pictures/screenshots-ipad/)

<img src="pictures/secilen/ipad-01.jpg" width="160"> <img src="pictures/secilen/ipad-02.jpg" width="160"> <img src="pictures/secilen/ipad-03.jpg" width="160">
` : ''}
**Video:** ${secVids.map(f => `[${f}](videos/${f}) (${VID_NAMES[f.replace('.mp4', '')] || ''})`).join(', ')}
`;
fs.writeFileSync(path.join(ROOT, 'PICTURES.md'), md);
console.log('✓ PICTURES.md', icons.length, 'ikon,', ads.length, 'reklam resmi,', shots.length, 'ekran,', vids.length, 'video');
