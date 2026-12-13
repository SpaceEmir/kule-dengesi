// Görünmez (headless) Chrome'u yönetmek için küçük yardımcı.
// Oyunu kendi sunucumuzda açar, ekran görüntüsü ve video karesi alır.
// Kullanan dosyalar: ikonlar.mjs, ekranlar.mjs, vitrin.mjs, videolar.mjs
import {spawn} from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import url from 'node:url';

export const ROOT = path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..', '..');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
export const sleep = ms => new Promise(r => setTimeout(r, ms));

// Oyun klasörünü sunan basit sunucu
const TYPES = {'.html':'text/html; charset=utf-8', '.js':'text/javascript', '.mjs':'text/javascript', '.json':'application/json', '.png':'image/png', '.jpg':'image/jpeg', '.webmanifest':'application/manifest+json', '.svg':'image/svg+xml', '.css':'text/css'};
export function startServer(){
  return new Promise(res => {
    const srv = http.createServer((req, rsp) => {
      let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (p.endsWith('/')) p += 'index.html';
      const f = path.join(ROOT, p);
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ rsp.writeHead(404); return rsp.end(); }
      rsp.writeHead(200, {'Content-Type':TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control':'no-store'});
      fs.createReadStream(f).pipe(rsp);
    });
    srv.listen(0, '127.0.0.1', () => res({srv, base:`http://127.0.0.1:${srv.address().port}`}));
  });
}

// Chrome'u başlat ve bir sekmeye bağlan
export async function launch({width = 440, height = 956, scale = 3, offline = true, safe = false} = {}){
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'tb-chrome-'));
  const port = 9300 + Math.floor(Math.random()*500);
  const args = ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check',
    '--mute-audio', '--hide-scrollbars', '--disable-features=Translate', '--lang=tr-TR', '--autoplay-policy=no-user-gesture-required'];
  // Buluta bağlanmasın: sıralamaya ve yönetici sayfasına deneme oyuncuları düşmesin
  if (offline) args.push('--host-resolver-rules=MAP www.gstatic.com 0.0.0.0, MAP *.googleapis.com 0.0.0.0, MAP *.firebaseapp.com 0.0.0.0');
  const proc = spawn(CHROME, [...args, 'about:blank'], {stdio:'ignore'});
  let ws;
  for (let i = 0; i < 100 && !ws; i++){
    await sleep(100);
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const page = list.find(t => t.type === 'page');
      if (page) ws = page.webSocketDebuggerUrl;
    } catch (e){}
  }
  if (!ws) throw new Error('Chrome açılamadı');
  const tab = await connect(ws);
  tab.close = async () => { try { tab.ws.close(); } catch (e){} proc.kill(); await sleep(300); fs.rmSync(prof, {recursive:true, force:true}); };
  await tab.send('Page.enable'); await tab.send('Runtime.enable');
  await tab.setSize(width, height, scale);
  // iPhone gibi: üstte çentik (Dynamic Island), altta ana ekran çizgisi payı
  if (safe) await tab.send('Emulation.setSafeAreaInsetsOverride', {insets:{top:62, bottom:34, left:0, right:0, ...(typeof safe === 'object' ? safe : {})}});
  return tab;
}

function connect(wsUrl){
  return new Promise((res, rej) => {
    const ws = new WebSocket(wsUrl);
    let id = 0; const waiting = new Map(), handlers = new Map();
    const tab = {
      ws,
      send(method, params = {}){ return new Promise((ok, bad) => { const i = ++id; waiting.set(i, {ok, bad, method}); ws.send(JSON.stringify({id:i, method, params})); }); },
      on(ev, fn){ handlers.set(ev, fn); },
      off(ev){ handlers.delete(ev); },
      async setSize(width, height, scale){
        tab.size = {width, height, scale};
        await tab.send('Emulation.setDeviceMetricsOverride', {width, height, deviceScaleFactor:scale, mobile:true, screenWidth:width, screenHeight:height});
        await tab.send('Emulation.setTouchEmulationEnabled', {enabled:true, maxTouchPoints:5});
      },
      async eval(expr){
        const r = await tab.send('Runtime.evaluate', {expression:`(async () => { ${expr} })()`, awaitPromise:true, returnByValue:true});
        if (r.exceptionDetails) throw new Error('Sayfada hata: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
        return r.result.value;
      },
      async goto(u){
        const loaded = new Promise(r => handlers.set('Page.loadEventFired', () => { handlers.delete('Page.loadEventFired'); r(); }));
        await tab.send('Page.navigate', {url:u}); await loaded;
      },
      async shot(file, {quality = 92} = {}){
        const jpg = /\.jpe?g$/i.test(file);
        const r = await tab.send('Page.captureScreenshot', jpg ? {format:'jpeg', quality} : {format:'png'});
        fs.mkdirSync(path.dirname(file), {recursive:true});
        fs.writeFileSync(file, Buffer.from(r.data, 'base64'));
      },
    };
    ws.onopen = () => res(tab);
    ws.onerror = e => rej(e);
    ws.onmessage = m => {
      const d = JSON.parse(m.data);
      if (d.id && waiting.has(d.id)){ const w = waiting.get(d.id); waiting.delete(d.id); d.error ? w.bad(new Error(w.method + ': ' + d.error.message)) : w.ok(d.result); }
      else if (d.method && handlers.has(d.method)) handlers.get(d.method)(d.params);
    };
  });
}

// Oyunu hazırla: sabit tarih (etkinlik süsleri çıkmasın), hazır kayıt, test yazılarını gizle
export async function prepGame(tab, {save, date = '2027-02-17T15:00:00', lang = 'tr'}){
  const s = JSON.stringify({...save, lang});
  await tab.send('Page.addScriptToEvaluateOnNewDocument', {source:`
    (() => {
      const OFF = new Date(${JSON.stringify(date)}).getTime() - Date.now(), D = Date;
      class FD extends D { constructor(...a){ if (a.length) super(...a); else super(D.now() + OFF); } static now(){ return D.now() + OFF; } }
      window.Date = FD;
      try { localStorage.setItem('kd_save', ${JSON.stringify(s)}); localStorage.setItem('kd_cloudT', String(D.now() + OFF)); } catch (e){}
      addEventListener('DOMContentLoaded', () => {
        const st = document.createElement('style');
        st.textContent = '#claimNote,#contNote{display:none!important} .vitrin-gizle{display:none!important}';
        document.head.appendChild(st);
      });
    })();`});
}

// Oyunu kendi kendine oynatan yardımcı (sayfanın içine eklenir)
export const AUTOPLAY = `
window.__auto = {on:false, natural:true, miss:0, stopAt:Infinity};
setInterval(() => {
  const A = window.__auto; if (!A.on || typeof G === 'undefined' || !G || G.state !== 'play') return;
  const c = G.cur; if (!c || c.phase !== 'swing') return;
  if (G.score >= A.stopAt) return;
  if (G.blocks.some(b => b.vx) || G.unstable) return;
  const tb = G.blocks[G.blocks.length - 1];
  let target = tb.x;
  if (G.holeX != null) target -= (G.holeX - tb.x) * .12;
  if (A.natural && Math.abs(c.x - target) > 6) return;
  const off = Math.random() < A.miss ? (Math.random() < .5 ? -1 : 1) * (9 + Math.random()*8) : 0;
  c.x = target + off; c.phase = 'drop'; c.vy = -100;
}, 8);`;
