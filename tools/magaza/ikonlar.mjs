// ikonlar.html'deki ikon tasarımlarını 1024×1024 PNG olarak kaydeder → pictures/icons/
// Ayrıca hepsini iPhone'daki gibi yuvarlak köşeli gösteren bir özet resim yapar: pictures/icons/hepsi.png
//   node tools/magaza/ikonlar.mjs
import fs from 'node:fs';
import path from 'node:path';
import {ROOT, startServer, launch, sleep} from './cdp.mjs';

const OUT = path.join(ROOT, 'pictures', 'icons');
fs.mkdirSync(OUT, {recursive:true});
const {srv, base} = await startServer();
const tab = await launch({width:1024, height:1024, scale:1});
await tab.goto(base + '/tools/magaza/ikonlar.html');
const n = await tab.eval('return ICON_COUNT');
for (let i = 0; i < n; i++){
  await tab.eval(`render(${i})`); await sleep(150);
  await tab.shot(path.join(OUT, `icon-${String(i + 1).padStart(2, '0')}.png`));
  console.log('✓ ikon', i + 1);
}
// Özet: 4 sütun, iPhone köşe yuvarlaklığıyla ve numarasıyla
const cols = 4, cell = 300, pad = 40, rows = Math.ceil(n / cols);
await tab.setSize(cols*(cell + pad) + pad, rows*(cell + pad + 50) + pad, 1);
const imgs = [...Array(n)].map((_, i) => `icon-${String(i + 1).padStart(2, '0')}.png`);
await tab.goto(base + '/pictures/icons/' + imgs[0]);   // aynı kökten açmak için
await tab.eval(`document.documentElement.innerHTML = '<body style="margin:0;background:#eef1f8;font:600 28px -apple-system,sans-serif;display:grid;grid-template-columns:repeat(${cols},${cell}px);gap:${pad}px;padding:${pad}px">'
  + ${JSON.stringify(imgs)}.map((f, i) => '<div style="text-align:center"><img src="/pictures/icons/' + f + '?' + Date.now() + '" style="width:${cell}px;height:${cell}px;border-radius:${Math.round(cell*.2237)}px;box-shadow:0 6px 18px #0003;display:block"><div style="margin-top:10px;color:#1b2a4a">' + (i + 1) + '</div></div>').join('') + '</body>';
  await Promise.all([...document.images].map(im => im.complete ? 0 : new Promise(r => im.onload = r)));`);
await sleep(300);
await tab.shot(path.join(OUT, 'hepsi.png'));
console.log('✓ özet');
await tab.close(); srv.close();
