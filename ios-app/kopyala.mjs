// Oyunun dosyalarını (bir üst klasördeki web sitesi) uygulamanın içine, www/ klasörüne kopyalar.
import { cpSync, rmSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const kok = fileURLToPath(new URL('../', import.meta.url)), hedef = fileURLToPath(new URL('www/', import.meta.url));
rmSync(hedef, { recursive: true, force: true }); mkdirSync(hedef);
for (const f of ['index.html', 'settings.json', 'manifest.webmanifest', 'sw.js', 'icons', 'lang'])
  cpSync(kok + f, hedef + f, { recursive: true });
console.log('Oyun www/ klasörüne kopyalandı.');
