// App Store'a konacak 20 tanıtım resmi (1320×2868) → pictures/appstore/
// Önce ekran görüntüleri çekilmiş olmalı (ekranlar.mjs). Çalıştırmak için:  node tools/magaza/vitrin.mjs
// iPad için (2064×2752, pictures/appstore-ipad/):  TB_IPAD=1 node tools/magaza/vitrin.mjs  (önce TB_IPAD=1 ile ekranlar.mjs)
import fs from 'node:fs';
import path from 'node:path';
import {ROOT, startServer, launch, sleep} from './cdp.mjs';

const IPAD = !!process.env.TB_IPAD;
const OUT = path.join(ROOT, 'pictures', IPAD ? 'appstore-ipad' : 'appstore');
const SSDIR = IPAD ? 'screenshots-ipad' : 'screenshots';
const SS = fs.readdirSync(path.join(ROOT, 'pictures', SSDIR)).filter(f => f.endsWith('.jpg'));
const ss = name => { const f = SS.find(x => x.replace(/^ss-\d+-/, '').replace('.jpg', '') === name); if (!f) throw new Error('Ekran yok: ' + name); return `/pictures/${SSDIR}/` + f; };

// Arka planlar (gezegen renkleri)
const BG = {
  yesil:'linear-gradient(170deg,#3d8fe0 0%,#7cc6f2 55%,#5ec88a 100%)',
  kum:'linear-gradient(170deg,#e8743f 0%,#ffb27a 60%,#ffd9a8 100%)',
  buz:'linear-gradient(170deg,#3f8fd6 0%,#8fd3f7 60%,#e6f7ff 100%)',
  ates:'linear-gradient(170deg,#3a0d12 0%,#a32c1c 55%,#ff7a2e 100%)',
  mantar:'linear-gradient(170deg,#4b2c8f 0%,#8d5ccf 55%,#7fd6a0 100%)',
  halka:'linear-gradient(170deg,#1d2350 0%,#4a4f9a 55%,#e8b98a 100%)',
  kristal:'linear-gradient(170deg,#1a0838 0%,#5a2aa8 55%,#a98aff 100%)',
  su:'linear-gradient(170deg,#06345e 0%,#0f6fa0 55%,#38c0c8 100%)',
  delik:'radial-gradient(circle at 50% 30%,#4b2aa0 0%,#1a1040 55%,#07040f 100%)',
  gece:'linear-gradient(170deg,#0b1030 0%,#262f72 60%,#4b3a8f 100%)',
  sari:'linear-gradient(170deg,#ffcf5a 0%,#f6a93b 100%)',
  pembe:'linear-gradient(170deg,#ff7aa8 0%,#ffb37a 100%)',
  yesil2:'linear-gradient(170deg,#2fae8a 0%,#7fe0b5 100%)',
  mor:'linear-gradient(170deg,#6a3fd1 0%,#b08aff 100%)',
  lacivert:'linear-gradient(170deg,#1b2a4a 0%,#34508a 100%)',
};
const D1 = [[18, 150, 70, -14, 0], [360, 120, 62, 12, 1], [12, 820, 80, 10, 2], [352, 860, 70, -10, 3]];
const D2 = [[24, 380, 58, -18, 4], [372, 420, 56, 16, 0], [30, 900, 66, 8, 1], [360, 760, 60, -12, 2]];
const SP = [[60, 210, 26], [380, 250, 20], [30, 560, 18], [400, 620, 24]];

export const ADS = [
  ['ana', {bg:BG.yesil, title:'Dokun, bırak,<br>dengede tut!', sub:'En yüksek kuleyi sen kur', img:ss('oyun-yesilova'), logo:true, deco:D1}],
  ['gezegenler', {bg:BG.mantar, title:'9 gezegen,<br>90 seviye', sub:'Her gezegende yeni bir macera', img:ss('harita-yesilova'), deco:D2, spark:SP}],
  ['roket', {bg:BG.gece, title:'Roketle<br>uzaya uç! 🚀', sub:'Her gezegenin sonunda büyük kalkış', img:ss('roket'), spark:SP}],
  ['bulutlar', {bg:BG.yesil, title:'Bulutların<br>üstüne çık', sub:'Sonsuz Kule\'de rekorunu kır', img:ss('sonsuz-uzay'), layout:'tilt', deco:D1}],
  ['kum', {bg:BG.kum, title:'Kum fırtınasına<br>dayan', sub:'İki güneşli çöl gezegeni Kızıl Kum', img:ss('oyun-kizilkum'), deco:D2}],
  ['buz', {bg:BG.buz, title:'Buzda kaymadan<br>diz', sub:'Buzul\'da bloklar kayıyor!', img:ss('oyun-buzul'), spark:SP}],
  ['lav', {bg:BG.ates, title:'Lav toplarından<br>kaç 🔥', sub:'Ateş Taşı seni bekliyor', img:ss('oyun-atestasi'), deco:D1}],
  ['su', {bg:BG.su, title:'Su altında<br>kule kur', sub:'Dalgalar kuleni sallıyor', img:ss('oyun-su'), spark:SP}],
  ['karadelik', {bg:BG.delik, title:'Kara deliğe<br>meydan oku', sub:'Gizli gezegeni sadece en iyiler açar', img:ss('oyun-karadelik'), spark:SP}],
  ['yildizlar', {bg:BG.sari, title:'3 yıldızın<br>hepsini topla ⭐', sub:'Mükemmel koy, can kaybetme', img:ss('kazandin'), deco:D2}],
  ['siralama', {bg:BG.lacivert, title:'Arkadaşlarınla<br>yarış 🏆', sub:'Sıralama, haftalık rekorlar ve takımlar', img:ss('siralama'), deco:D1}],
  ['gunluk', {bg:BG.pembe, title:'Her gün yeni<br>ödüller 🎁', sub:'Günlük ödül, görevler ve sandıklar', img:ss('gunluk-odul'), deco:D2}],
  ['cark', {bg:BG.mor, title:'Şans çarkını<br>çevir', sub:'Jeton, güçlendirme ve sürprizler', img:ss('cark'), spark:SP}],
  ['susle', {bg:BG.yesil2, title:'Kuleni istediğin<br>gibi süsle', sub:'Bloklar, gökyüzleri ve maskotlar', img:ss('magaza-bloklar'), layout:'tilt', deco:D1}],
  ['maskot', {bg:BG.kum, title:'Sevimli<br>maskotlar 🐱', sub:'Kulenin tepesinde seninle birlikte', img:ss('magaza-maskot'), deco:D2}],
  ['tasarla', {bg:BG.halka, title:'Kendi seviyeni<br>tasarla', sub:'Kodunu arkadaşına gönder', img:ss('seviye-yap'), spark:SP}],
  ['bulmaca', {bg:BG.kristal, title:'Zekânı<br>bulmacalarla dene', sub:'Blokların sırası belli, hata yok!', img:ss('bulmacalar'), spark:SP}],
  ['turnuva', {bg:BG.lacivert, title:'Hafta sonu<br>turnuvası', sub:'Herkes aynı bloklarla, ilk 10\'a ödül', img:ss('turnuva'), badge:'Her cumartesi', deco:D2}],
  ['modlar', {bg:BG.mor, title:'Bir sürü<br>oyun modu', sub:'Zamana Karşı, Hayatta Kalma, Bulmaca, İki Kişilik', img:ss('modlar'), img2:ss('oyun-mantarya'), layout:'two'}],
  ['kolay', {bg:BG.sari, title:'Bir dokunuşla öğren,<br>saatlerce oyna', sub:'İnternetsiz de oynanır', img:ss('oyun-kristal'), img2:ss('menu'), layout:'two', deco:D1}],
];

async function main(){
  fs.mkdirSync(OUT, {recursive:true});
  const {srv, base} = await startServer();
  const tab = await launch(IPAD ? {width:1032, height:1376, scale:2} : {width:440, height:956, scale:3});
  await tab.goto(base + '/tools/magaza/vitrin.html');
  const files = [];
  for (let i = 0; i < ADS.length; i++){
    const [name, cfg] = ADS[i];
    await tab.eval(`await render(${JSON.stringify({...cfg, ipad:IPAD})})`); await sleep(200);
    const f = `as-${String(i + 1).padStart(2, '0')}-${name}.jpg`;
    await tab.shot(path.join(OUT, f), {quality:90}); files.push(f);
    console.log('✓', f);
  }
  // Özet resim: hepsi yan yana küçük
  const cols = 5, w = IPAD ? 300 : 220, h = Math.round(IPAD ? w*2752/2064 : w*2868/1320), pad = 24;
  await tab.setSize(cols*(w + pad) + pad, Math.ceil(files.length/cols)*(h + pad + 40) + pad, 1);
  await tab.eval(`document.body.style.cssText = 'margin:0;width:auto;height:auto;overflow:visible;background:#eef1f8';
    document.documentElement.style.cssText = 'width:auto;height:auto';
    document.body.innerHTML = '<div style="display:grid;grid-template-columns:repeat(${cols},${w}px);gap:${pad}px;padding:${pad}px;font:700 22px -apple-system;color:#1b2a4a;text-align:center">'
      + ${JSON.stringify(files)}.map((f, i) => '<div><img src="/pictures/${IPAD ? 'appstore-ipad' : 'appstore'}/' + f + '" style="width:${w}px;height:${h}px;border-radius:14px;box-shadow:0 4px 12px #0003;display:block"><div style="margin-top:8px">' + (i + 1) + '</div></div>').join('') + '</div>';
    await Promise.all([...document.images].map(im => im.complete ? 0 : new Promise(r => im.onload = r)));`);
  await sleep(300);
  await tab.shot(path.join(OUT, 'hepsi.jpg'), {quality:85});
  console.log('✓ özet');
  await tab.close(); srv.close();
}
main();
