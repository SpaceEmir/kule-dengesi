// Oyunun dosyalarını (bir üst klasördeki web sitesi) uygulamanın içine, www/ klasörüne kopyalar.
// iPhone'un web görünümü settings.json ve dil dosyalarını oyunun kullandığı yöntemle (eşzamanlı okuma) veremediği için
// bu dosyalar index.html'in içine "GOMULU" adıyla gömülür.
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const kok = fileURLToPath(new URL('../', import.meta.url)), hedef = fileURLToPath(new URL('www/', import.meta.url));
rmSync(hedef, { recursive: true, force: true }); mkdirSync(hedef);
for (const f of ['index.html', 'settings.json', 'manifest.webmanifest', 'sw.js', 'icons', 'lang'])
  cpSync(kok + f, hedef + f, { recursive: true });
const gomulu = { 'settings.json': JSON.parse(readFileSync(kok + 'settings.json', 'utf8')) };
for (const f of readdirSync(kok + 'lang')) if (f.endsWith('.json')) gomulu['lang/' + f] = JSON.parse(readFileSync(kok + 'lang/' + f, 'utf8'));
const html = readFileSync(hedef + 'index.html', 'utf8');
const etiket = '<script>window.GOMULU = ' + JSON.stringify(gomulu).replace(/</g, '\\u003c') + ';</script>\n';
const i = html.indexOf('<script>');
if (i < 0) throw new Error('index.html içinde <script> bulunamadı');
writeFileSync(hedef + 'index.html', html.slice(0, i) + etiket + html.slice(i));
console.log('Oyun www/ klasörüne kopyalandı (' + Object.keys(gomulu).length + ' dosya gömüldü).');
