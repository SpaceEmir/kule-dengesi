// lang/xx.json içine "p" (cümle kalıpları) yazar: node tools/lang-p.mjs xx kalip.json
// Kalıplar İngilizce cümleye uygulanır, tablodaki tek parça çevirilerle kurulamayan cümleler içindir.
import fs from 'node:fs';
const [, , lang, file] = process.argv;
const jf = new URL(`../lang/${lang}.json`, import.meta.url);
const J = JSON.parse(fs.readFileSync(jf, 'utf8'));
J.p = JSON.parse(fs.readFileSync(file, 'utf8'));
for (const [re] of J.p) new RegExp(re, 'u');
fs.writeFileSync(jf, JSON.stringify(J, null, 0).replace(/","/g, '",\n"').replace(/^\{"t":\{/, '{"t":{\n').replace(/\],\[/g, '],\n[') + '\n');
console.log(`${lang}: ${J.p.length} kalıp yazıldı`);
