// Her ikonun iPhone ana ekranında gerçek boyutta nasıl göründüğünü gösteren resimler (1320×2868) → pictures/icons/
//   telefonda-01.jpg … telefonda-12.jpg : diğer uygulamaların arasında tek ikon
//   telefonda-hepsi.jpg / telefonda-hepsi-koyu.jpg : 12 ikon aynı ekranda (açık ve koyu duvar kağıdı)
// Önce ikonlar.mjs çalışmış olmalı.   node tools/magaza/telefon.mjs
import path from 'node:path';
import {ROOT, startServer, launch, sleep} from './cdp.mjs';

const OUT = path.join(ROOT, 'pictures', 'icons');
const {srv, base} = await startServer();
const tab = await launch({width:440, height:956, scale:3});
await tab.goto(base + '/tools/magaza/telefon.html');
const snap = async (args, file) => { await tab.eval(`return render(${args})`); await sleep(250); await tab.shot(path.join(OUT, file), {quality:90}); console.log('✓', file); };
for (let i = 1; i <= 12; i++) await snap(i, `telefonda-${String(i).padStart(2, '0')}.jpg`);
await snap('0', 'telefonda-hepsi.jpg');
await snap('0, true', 'telefonda-hepsi-koyu.jpg');
await tab.close(); srv.close();
