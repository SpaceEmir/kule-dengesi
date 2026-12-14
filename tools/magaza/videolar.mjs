// 3 tanıtım videosu (App Store önizleme boyutu 886×1920, 30 kare/sn, 30 saniyeden kısa) → videos/
//   node tools/magaza/videolar.mjs        (hepsi)
//   node tools/magaza/videolar.mjs 2      (sadece 2. video)
// Oyun görünmez Chrome'da kendi kendine oynar; kayıt sırasında üstte Türkçe yazılar çıkar.
// Sonra müzik eklemek için:  python3 tools/magaza/muzik.py  (oyunun kendi şarkılarından)
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {execFileSync} from 'node:child_process';
import {ROOT, startServer, launch, prepGame, sleep, AUTOPLAY} from './cdp.mjs';
import {richSave} from './ekranlar.mjs';

const OUT = path.join(ROOT, 'videos');

// Sayfaya eklenen yardımcılar: oyun hızı, üst yazı, kapanış ekranı
const HELPERS = `
(() => {
  const st = document.createElement('style');
  st.textContent = \`
    #__cap{position:fixed;left:50%;top:20%;transform:translate(-50%,-14px) scale(.85);opacity:0;transition:opacity .3s,transform .4s cubic-bezier(.3,1.6,.5,1);z-index:50;
      background:#1b2a4aee;border:3px solid #f6c453;color:#fff;font:900 29px/1.15 -apple-system,sans-serif;padding:14px 26px;border-radius:22px;text-align:center;box-shadow:0 8px 24px #0006;width:max-content;max-width:86vw}
    #__cap.on{opacity:1;transform:translate(-50%,0) scale(1)}
    #__end{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;
      background:linear-gradient(170deg,#3d8fe0,#7cc6f2 55%,#5ec88a);opacity:0;transition:opacity .45s;color:#fff;font-family:-apple-system,sans-serif;text-align:center}
    #__end.on{opacity:1}
    #__end img{width:150px;height:150px;border-radius:34px;box-shadow:0 10px 30px #0005}
    #__end b{font-size:44px;font-weight:900;text-shadow:0 3px 0 #0002}
    #__end span{font-size:22px;font-weight:700;opacity:.95}
    #toast{z-index:40}\`;
  document.head.appendChild(st);
  const cap = document.createElement('div'); cap.id = '__cap'; document.body.appendChild(cap);
  const end = document.createElement('div'); end.id = '__end'; end.innerHTML = '<img src="/pictures/icons/icon-03.png"><b>Tower Balance</b><span>Dokun, bırak, dengede tut!</span>'; document.body.appendChild(end);
  window.__capT = 0;
  window.__cap = (txt, ms = 2600) => { clearTimeout(__capT); cap.innerHTML = txt; cap.classList.add('on'); __capT = setTimeout(() => cap.classList.remove('on'), ms); };
  window.__end = () => end.classList.add('on');
})();`;
const SPEED = `(() => { const raf = window.requestAnimationFrame.bind(window); let vt = null, lt = null; window.__speed = 1;
  window.requestAnimationFrame = cb => raf(t => { if (lt === null){ lt = t; vt = t; } vt += (t - lt)*window.__speed; lt = t; cb(vt); }); })();`;

// Kaydedici: sadece istenen anlarda kare toplar, aradaki hazırlık kısımları videoya girmez
class Rec {
  constructor(tab, dir){
    this.tab = tab; this.dir = dir; this.frames = []; this.on = false; this.n = 0;
    tab.on('Page.screencastFrame', p => {
      tab.send('Page.screencastFrameAck', {sessionId:p.sessionId}).catch(() => {});
      if (!this.on) return;
      const f = path.join(dir, `f${String(++this.n).padStart(5, '0')}.jpg`);
      fs.writeFileSync(f, Buffer.from(p.data, 'base64'));
      this.frames.push({f, t:p.metadata.timestamp, seg:this.seg});
    });
    this.seg = 0; this.ends = [];
  }
  async start(){ this.seg++; this.on = true; await this.tab.send('Page.startScreencast', {format:'jpeg', quality:90, maxWidth:886, maxHeight:1920, everyNthFrame:1}); }
  async stop(){ await sleep(50); this.ends[this.seg] = Date.now()/1000; this.on = false; await this.tab.send('Page.stopScreencast'); }
  async rec(ms){ await this.start(); await sleep(ms); await this.stop(); }
  // Kareleri birleştirip mp4 yap (sessiz stereo ses izi ile: App Store öyle istiyor)
  encode(out){
    const lines = ['ffconcat version 1.0'];
    let total = 0;
    this.frames.forEach((fr, i) => {
      const nx = this.frames[i + 1], end = nx && nx.seg === fr.seg ? nx.t : this.ends[fr.seg];
      const d = Math.max(1/60, Math.min(.5, end - fr.t)); total += d;
      lines.push(`file '${fr.f}'`, `duration ${d.toFixed(4)}`);
    });
    lines.push(`file '${this.frames[this.frames.length - 1].f}'`);
    const list = path.join(this.dir, 'list.txt'); fs.writeFileSync(list, lines.join('\n'));
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list,
      '-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=44100',
      '-vf', 'fps=30,scale=886:1920:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-profile:v', 'high', '-crf', '20', '-preset', 'medium',
      '-c:a', 'aac', '-b:a', '128k', '-shortest', '-movflags', '+faststart', out]);
    return total;
  }
}

const play = (n, natural, miss = 0) => `__auto.on = true; __auto.natural = ${natural}; __auto.miss = ${miss}; __auto.stopAt = ${n};`;
const waitScore = n => `const t0 = Date.now(); while (G.score < ${n} && G.state === 'play' && Date.now() - t0 < 120000) await new Promise(r => setTimeout(r, 100));`;
const PLANETS = [[0, '🌍 Yeşilova'], [1, '🟠 Kızıl Kum'], [2, '🧊 Buzul'], [3, '🌋 Ateş Taşı'], [7, '🌊 Su Gezegeni'], [8, '🕳️ Kara Delik']];

const VIDEOS = [
  ['video-1-oynanis', 'Oynanış: kuleyi bulutların üstüne kadar çıkar', async (tab, R) => {
    await tab.eval(`save.sky = 'day'; startGame(); __speed = 1.45;`);
    await sleep(600);
    await R.start();
    await tab.eval(`__cap('Dokun, bırak,<br>dengede tut!', 3200); ${play(99, true)}`);
    await sleep(7000);
    await tab.eval(`__cap('Mükemmel koy,<br>kombo yap! 🔥', 3000)`);
    await sleep(7500);
    await R.stop();
    await tab.eval(`__speed = 3; ${play(27, false)} ${waitScore(27)} __speed = 1.45; ${play(99, true)}`);
    await R.start();
    await tab.eval(`__cap('Bulutların<br>üstüne çık! ☁️', 3500)`);
    await sleep(5200);
    await tab.eval(`__end()`); await sleep(3000);
    await R.stop();
  }],
  ['video-2-gezegenler', 'Gezegenler: 6 gezegen ve roket kalkışı', async (tab, R) => {
    for (const [p, name] of PLANETS){
      await tab.eval(`startLevel(${p*10 + 9}); __speed = 3; ${play(3, false)} ${waitScore(3)} __speed = 1.45; ${play(99, true)}`);
      await R.start();
      await tab.eval(`__cap(${JSON.stringify(name)}, 2500)`);
      await sleep(2900);
      await R.stop();
    }
    await tab.eval(`startLevel(9); __speed = 3; ${play(19, false)} ${waitScore(19)} __speed = 1.3; ${play(99, true)}`);
    await R.start();
    await tab.eval(`__cap('Roketle<br>uzaya uç! 🚀', 3500)`);
    await tab.eval(`const t0 = Date.now(); while (G.state !== 'rocket' && Date.now() - t0 < 15000) await new Promise(r => setTimeout(r, 50));`);
    await sleep(5600);
    await tab.eval(`__end()`); await sleep(3000);
    await R.stop();
  }],
  ['video-3-ozellikler', 'Özellikler: seviyeler, yıldızlar, mağaza, çark, sıralama', async (tab, R) => {
    await tab.eval(`show('menu')`); await sleep(400);
    await R.start();
    await tab.eval(`__cap('Tower Balance', 2000)`); await sleep(2200);
    await tab.eval(`openLevels(0); __cap('9 gezegen, 90 seviye', 2500)`); await sleep(2800);
    await R.stop();
    await tab.eval(`delete save.lv[0]; startLevel(0); __speed = 3; ${play(4, false)} ${waitScore(4)} __speed = 1.3; ${play(99, true)}`);
    await R.start();
    await tab.eval(`__cap('3 yıldızın hepsini<br>topla ⭐', 3500)`);
    await tab.eval(`const t0 = Date.now(); while (G.state === 'play' && Date.now() - t0 < 15000) await new Promise(r => setTimeout(r, 50));`);
    await sleep(3200);
    await R.stop();
    await tab.eval(`__speed = 1; shopTab = 'blocks'; show('shop')`); await sleep(300);
    await R.start();
    await tab.eval(`__cap('Kuleni süsle 🎨', 3500)`); await sleep(1600);
    await tab.eval(`shopTab = 'sky'; show('shop')`); await sleep(1300);
    await tab.eval(`shopTab = 'pet'; show('shop')`); await sleep(1500);
    await R.stop();
    await tab.eval(`save.whFree = false; save.whDay = ''; show('wheel')`); await sleep(400);
    await R.start();
    await tab.eval(`__cap('Şans çarkını çevir!', 2600); setTimeout(() => spinWheel(), 500)`); await sleep(5200);
    await R.stop();
    await tab.eval(`lbTab = 'e'; show('lb'); await new Promise(r => setTimeout(r, 2500));
      const box = $('lbList'); box.innerHTML = '';
      [['Zeynep', 112], ['KuleUstası', 98], ['Mert', 91], ['Elif', 84], ['Kaptan', 77], ['Arda', 70], ['Defne', 66], ['Can', 61], ['Ece', 57], ['Yusuf', 52]]
        .forEach(([n, s], i) => box.append(lbRow(i + 1, n, s, n === 'Kaptan')));`);
    await R.start();
    await tab.eval(`__cap('Arkadaşlarınla<br>yarış! 🏆', 2400)`); await sleep(2600);
    await tab.eval(`__end()`); await sleep(3000);
    await R.stop();
  }],
];

async function main(){
  const only = process.argv.slice(2).map(Number).filter(Boolean);
  fs.mkdirSync(OUT, {recursive:true});
  const {srv, base} = await startServer();
  for (let i = 0; i < VIDEOS.length; i++){
    if (only.length && !only.includes(i + 1)) continue;
    const [name, desc, script] = VIDEOS[i];
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tb-video-'));
    const tab = await launch({width:443, height:960, scale:2, safe:true});
    await tab.send('Page.addScriptToEvaluateOnNewDocument', {source:SPEED});
    await prepGame(tab, {save:richSave({whFree:true})});
    await tab.goto(base + '/?v=' + Date.now());
    await sleep(1300);
    await tab.eval(AUTOPLAY + HELPERS + `; qProg = () => {}; document.getElementById('toast').style.display = 'none';`);
    const R = new Rec(tab, tmp);
    await script(tab, R);
    const out = path.join(OUT, name + '.mp4');
    const sec = R.encode(out);
    console.log(`✓ ${name}.mp4  ${sec.toFixed(1)} sn, ${R.frames.length} kare`);
    await tab.close(); fs.rmSync(tmp, {recursive:true, force:true});
  }
  srv.close();
}
main();
