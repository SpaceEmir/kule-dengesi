// Dil dosyaları aracı (lang/xx.json).
// Oyunun yazıları Türkçe yazılır, index.html'deki tablolar onları İngilizceye çevirir.
// lang/xx.json dosyaları da İngilizce yazıyı o dile çevirir: {"t": {"İngilizce": "çeviri"}, "p": [[düzenli ifade, yerine]]}.
//
//   node tools/lang.mjs eksik xx dosya.txt   → xx dilinde çevirisi olmayan İngilizce yazıları "numara<TAB>yazı" olarak dosyaya yazar
//   node tools/lang.mjs ekle xx dosya.txt    → "numara<TAB>çeviri" satırlarını (aynı numaralarla) xx.json'a ekler
//
// $1, $2 ve %s gibi yer tutucular çeviride aynen kalmalı; araç bunu kontrol eder.
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';

const ROOT = path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const a = html.indexOf('const EXACT = {'), b = html.indexOf('function toDE(');
if (a < 0 || b < 0) throw new Error('index.html içinde çeviri tabloları bulunamadı');

function englishStrings(){
  let phrases = null;
  const oe = Object.entries;
  Object.entries = o => { if (!phrases && o && 'Haftalık Meydan Okuma' in o) phrases = o; return oe(o); };
  const T = new Function('tx', 'ltr', html.slice(a, b) + '\nreturn {EXACT, PATTERNS, DE};')(x => x, x => x);
  Object.entries = oe;
  const out = new Set();
  const add = s => { if (typeof s === 'string' && /[A-Za-z]/.test(s)) out.add(s); };
  Object.values(T.EXACT).forEach(add);
  T.PATTERNS.forEach(([, r]) => add(r));
  Object.values(phrases || {}).forEach(add);
  Object.keys(T.DE).forEach(add);
  for (const m of ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']) add(m + ' Season');
  return [...out];
}

const holders = s => (s.match(/\$\d|%s/g) || []).sort().join(',');
const [, , cmd, lang, file] = process.argv;
if (!cmd || !lang || !file) { console.log('Kullanım: node tools/lang.mjs eksik|ekle xx dosya.txt'); process.exit(1); }
const jf = path.join(ROOT, 'lang', lang + '.json');
const J = fs.existsSync(jf) ? JSON.parse(fs.readFileSync(jf, 'utf8')) : {t: {}, p: []};
const missing = englishStrings().filter(s => J.t[s] === undefined);

if (cmd === 'eksik'){
  fs.writeFileSync(file, missing.map((s, i) => `${i + 1}\t${s.replace(/\n/g, '\\n')}`).join('\n') + '\n');
  console.log(`${lang}: ${missing.length} eksik yazı → ${file}`);
} else if (cmd === 'ekle'){
  let ok = 0, bad = 0;
  for (const line of fs.readFileSync(file, 'utf8').split('\n')){
    const m = line.match(/^(\d+)\t(.*)$/); if (!m) continue;
    const en = missing[+m[1] - 1], tr = m[2].replace(/\\n/g, '\n');
    if (en === undefined){ console.log('Numara yok:', m[1]); bad++; continue; }
    if (holders(en) !== holders(tr)){ console.log(`Yer tutucu farklı (${m[1]}): "${en}" → "${tr}"`); bad++; continue; }
    J.t[en] = tr; ok++;
  }
  fs.mkdirSync(path.dirname(jf), {recursive: true});
  fs.writeFileSync(jf, JSON.stringify(J, null, 0).replace(/","/g, '",\n"').replace(/^\{"t":\{/, '{"t":{\n') + '\n');
  console.log(`${lang}: ${ok} çeviri eklendi, ${bad} hatalı, ${englishStrings().filter(s => J.t[s] === undefined).length} eksik kaldı`);
} else { console.log('Bilinmeyen komut:', cmd); process.exit(1); }
