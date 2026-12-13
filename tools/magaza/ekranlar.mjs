// Oyundan App Store boyutunda (1320×2868) ekran görüntüleri çeker → pictures/screenshots/
// Çalıştırmak için:  node tools/magaza/ekranlar.mjs            (hepsi)
//                    node tools/magaza/ekranlar.mjs 12 13       (sadece bu numaralar)
//                    TB_LANG=en node tools/magaza/ekranlar.mjs  (başka dilde, pictures/screenshots-en/ içine)
//                    TB_IPAD=1 node tools/magaza/ekranlar.mjs   (13 inç iPad boyutunda, 2064×2752, pictures/screenshots-ipad/ içine)
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import {ROOT, startServer, launch, prepGame, sleep, AUTOPLAY} from './cdp.mjs';

const LANG = process.env.TB_LANG || 'tr';
const IPAD = !!process.env.TB_IPAD;
const OUT = path.join(ROOT, 'pictures', (LANG === 'tr' ? 'screenshots' : 'screenshots-' + LANG) + (IPAD ? '-ipad' : ''));
// iPhone 6.9 inç: 440×956 nokta ×3 = 1320×2868 · iPad 13 inç: 1032×1376 nokta ×2 = 2064×2752
const DEVICE = IPAD ? {width:1032, height:1376, scale:2, safe:{top:24, bottom:20}} : {safe:true};

// Zengin bir oyuncu kaydı: çok seviye geçmiş, jetonu ve görünümleri olan biri
export function richSave(extra = {}){
  const lv = {}; for (let i = 0; i < 85; i++) lv[i] = i % 7 === 3 ? 2 : 3;
  return {nick:'Kaptan', tut:true, coins:2450, best:47, lv, music:false, sfx:false, vib:false, px:2400,
    ownedBlocks:['classic', 'wood', 'candy', 'ice', 'neon', 'diamond', 'lego', 'gold'], blockSkin:'classic',
    ownedSky:['day', 'sunset', 'night', 'aurora'], sky:'day', mascot:'cat', ownM:['none', 'cat', 'frog', 'penguin', 'robot'],
    hat:'none', ownH:['none', 'party', 'crown'], lastClaim:'2027-02-17', ls:{d:'2027-02-17', n:6, got:[]},
    seen:['normal', 'wide', 'small', 'heavy', 'balloon', 'bomb', 'ice', 'hot', 'mush', 'sticky', 'magnet', 'glass', 'goldb', 'cloud', 'sponge', 'spring', 'ghost'],
    st:{place:1800, perfect:640, level:85, games:210, stars:243, rocket:8}, ...extra};
}

// Oyunu oynat: n kata kadar (instant: bloğu hemen tam üstüne bırakır)
const play = (n, {natural = false, miss = 0} = {}) => `__auto.on = true; __auto.natural = ${natural}; __auto.miss = ${miss}; __auto.stopAt = ${n};`;
const waitScore = (n, max = 90000) => `const t0 = Date.now(); while (G.score < ${n} && G.state === 'play' && Date.now() - t0 < ${max}) await new Promise(r => setTimeout(r, 200));`;

// Sahneler: [dosya adı, açıklama, sayfada çalışacak kod, bekleme (ms), seçenekler]
// Harita: gezegenin ilk k seviyesi geçilmiş gibi göster, başlığı görünsün diye en üste kaydır
const MAP_JS = `window.MAP = async (p, k) => { for (let i = p*10 + k; i < 90; i++) delete save.lv[i]; openLevels(p); await new Promise(r => setTimeout(r, 400)); $('levels').scrollTop = 0; };`;
const P = (p, floors, extra = '') => [`startLevel(${p*10 + 9}); ${extra} ${play(floors)} ${waitScore(floors)}`, 1600];
export const SCENES = [
  ['menu', 'Ana menü', `show('menu')`, 700],
  ['harita-yesilova', 'Seviye haritası: Yeşilova', `await MAP(0, 6)`, 900],
  ['harita-kizilkum', 'Seviye haritası: Kızıl Kum', `await MAP(1, 4)`, 900],
  ['harita-buzul', 'Seviye haritası: Buzul', `await MAP(2, 7)`, 900],
  ['harita-atestasi', 'Seviye haritası: Ateş Taşı', `await MAP(3, 3)`, 900],
  ['harita-mantarya', 'Seviye haritası: Mantarya', `await MAP(4, 8)`, 900],
  ['harita-halkadunya', 'Seviye haritası: Halka Dünya', `await MAP(5, 5)`, 900],
  ['harita-kristal', 'Seviye haritası: Kristal Çekirdek', `await MAP(6, 6)`, 900],
  ['harita-su', 'Seviye haritası: Su Gezegeni', `await MAP(7, 4)`, 900],
  ['harita-karadelik', 'Seviye haritası: Kara Delik', `await MAP(8, 3)`, 900],
  ['seviye-giris', 'Seviye başlangıç ekranı (yıldız kuralları)', `showIntro(13)`, 700],
  ['oyun-yesilova', 'Oyun: Yeşilova', ...P(0, 7)],
  ['oyun-kizilkum', 'Oyun: Kızıl Kum (iki güneş)', ...P(1, 7)],
  ['oyun-buzul', 'Oyun: Buzul (kaygan buz blokları)', ...P(2, 7)],
  ['oyun-atestasi', 'Oyun: Ateş Taşı (lav topları)', ...P(3, 7)],
  ['oyun-mantarya', 'Oyun: Mantarya (zıplayan mantarlar)', ...P(4, 7)],
  ['oyun-halkadunya', 'Oyun: Halka Dünya', ...P(5, 7)],
  ['oyun-kristal', 'Oyun: Kristal Çekirdek', ...P(6, 7)],
  ['oyun-su', 'Oyun: Su Gezegeni (dalgalar)', ...P(7, 6)],
  ['oyun-karadelik', 'Oyun: Kara Delik (çekim)', ...P(8, 6)],
  ['sonsuz-gunbatimi', 'Sonsuz Kule, gün batımı gökyüzü', `save.sky = 'sunset'; startGame(); ${play(12)} ${waitScore(12)}`, 1600],
  ['sonsuz-uzay', 'Sonsuz Kule: bulutların üstü, uzaya yakın', `save.sky = 'night'; startGame(); ${play(51)} ${waitScore(51, 150000)}`, 1800],
  ['roket', 'Roket kalkıyor!', `startLevel(9); ${play(20)} ${waitScore(20)} const t1 = Date.now(); while (G.state !== 'rocket' && Date.now() - t1 < 15000) await new Promise(r => setTimeout(r, 100));`, 5600],
  ['kazandin', 'Seviye kazanıldı, 3 yıldız', `delete save.lv[40]; startLevel(40); ${play(99, {natural:true})} const t0 = Date.now(); while (G.state === 'play' && Date.now() - t0 < 60000) await new Promise(r => setTimeout(r, 100));`, 2600],
  ['oyun-bitti', 'Kule yıkıldı ekranı (devam et)', `startGame(); ${play(9)} ${waitScore(9)} __auto.on = false; await new Promise(r => setTimeout(r, 800)); gameOver('Kule yıkıldı!');`, 1500],
  ['magaza-bloklar', 'Mağaza: blok görünümleri', `shopTab = 'blocks'; show('shop')`, 800],
  ['magaza-gokyuzu', 'Mağaza: gökyüzleri', `shopTab = 'sky'; show('shop')`, 800],
  ['magaza-maskot', 'Mağaza: maskotlar ve şapkalar', `shopTab = 'pet'; show('shop')`, 800],
  ['magaza-guc', 'Mağaza: güçlendirmeler', `shopTab = 'upg'; show('shop')`, 800],
  ['magaza-premium', 'Mağaza: premium paketler', `shopTab = 'prem'; show('shop')`, 800],
  ['cark', 'Şans çarkı', `show('wheel')`, 900],
  ['gorevler', 'Görevler', `show('quests')`, 800],
  ['basarimlar', 'Başarımlar', `show('achs')`, 800],
  ['sezon', 'Sezon kartı', `show('season')`, 800],
  ['profil', 'Oyuncu profili', `show('prof')`, 900],
  ['siralama', 'Sıralama', `lbTab = 'e'; show('lb'); await new Promise(r => setTimeout(r, 2500));
    const box = $('lbList'); box.innerHTML = '';
    [['Zeynep', 112], ['KuleUstası', 98], ['Mert', 91], ['Elif', 84], ['Kaptan', 77], ['Arda', 70], ['Defne', 66], ['Can', 61], ['Ece', 57], ['Yusuf', 52]]
      .forEach(([n, s], i) => box.append(lbRow(i + 1, n, s, n === 'Kaptan')));`, 600],
  ['modlar', 'Oyun modları', `show('modes')`, 800],
  ['bulmacalar', 'Bulmacalar', `show('pzlist')`, 800],
  ['seviye-yap', 'Kendi seviyeni yap', `show('maker')`, 800],
  ['haftalik', 'Haftalık meydan okuma', `show('weekly')`, 900],
  ['gunluk-odul', 'Günlük ödül', `save.lastClaim = ''; show('daily')`, 800],
  ['album', 'Blok albümü', `show('album')`, 900],
  ['turnuva', 'Hafta sonu turnuvası', `show('tour')`, 900, {date:'2027-02-20T15:00:00'}],
];

async function main(){
  const only = process.argv.slice(2).map(Number).filter(Boolean);
  fs.mkdirSync(OUT, {recursive:true});
  const {srv, base} = await startServer();
  let tab = null, curDate = null;
  const done = [];
  for (let i = 0; i < SCENES.length; i++){
    const [name, desc, code, wait, opt = {}] = SCENES[i], n = String(i + 1).padStart(2, '0');
    if (only.length && !only.includes(i + 1)) continue;
    const date = opt.date || '2027-02-17T15:00:00';
    if (!tab || date !== curDate){
      if (tab) await tab.close();
      tab = await launch(DEVICE); curDate = date;
      await prepGame(tab, {save:richSave(), date, lang:LANG});
    }
    const t0 = Date.now();
    try {
      await tab.goto(base + '/?v=' + Date.now());
      await sleep(1200);
      await tab.eval(AUTOPLAY + MAP_JS + `; qProg = () => {}; document.getElementById('toast').style.display = 'none';`);
      await tab.eval(code);
      await sleep(wait);
      const file = path.join(OUT, `ss-${n}-${name}.jpg`);
      await tab.shot(file);
      done.push({file:path.relative(ROOT, file), desc});
      console.log(`✓ ${n} ${name} (${((Date.now() - t0)/1000).toFixed(1)} sn)`);
    } catch (e){ console.log(`✗ ${n} ${name}: ${e.message}`); }
  }
  if (tab) await tab.close();
  srv.close();
  fs.writeFileSync(path.join(OUT, 'liste.json'), JSON.stringify(SCENES.map(([name, desc], i) => ({n:i + 1, name, desc})), null, 1));
}
if (import.meta.url === url.pathToFileURL(process.argv[1]).href) main();
