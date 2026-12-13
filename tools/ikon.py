# Seçilen ikonu (pictures/icons/icon-NN.png) iPhone uygulamasına, açılış ekranına ve web sitesine koyar.
# İkonu değiştirmek için tools/magaza/secim.json'daki "ikon" numarasını değiştir ve çalıştır:  python3 tools/ikon.py
# (İkon tasarımları tools/magaza/ikonlar.html'de, PNG'ler tools/magaza/ikonlar.mjs ile yapılır.)
import json
from PIL import Image, ImageDraw

SECILEN = json.load(open('tools/magaza/secim.json'))['ikon']   # Emir'in seçimi (3 = Roket)

ikon = Image.open(f'pictures/icons/icon-{SECILEN:02d}.png').convert('RGB').resize((1024, 1024), Image.LANCZOS)
# Apple ikonunda saydamlık olmamalı; köşeleri iPhone kendisi yuvarlar
A = 'ios-app/ios/App/App/Assets.xcassets/'
ikon.save(A + 'AppIcon.appiconset/AppIcon-512@2x.png')

# Açılış ekranı: oyunun arka plan rengi ve ortada yuvarlak köşeli ikon
S = 2732
açılış = Image.new('RGB', (S, S), (27, 42, 74))
k = 560
maske = Image.new('L', (k, k), 0); ImageDraw.Draw(maske).rounded_rectangle([0, 0, k, k], radius=126, fill=255)
açılış.paste(ikon.resize((k, k), Image.LANCZOS), ((S - k) // 2, (S - k) // 2), maske)
for ad in ('splash-2732x2732.png', 'splash-2732x2732-1.png', 'splash-2732x2732-2.png'):
    açılış.save(A + 'Splash.imageset/' + ad)

# Web sitesi (ana ekrana ekle) ikonları
ikon.resize((180, 180), Image.LANCZOS).save('icons/apple-touch-icon.png')
for n in (192, 512):
    ikon.resize((n, n), Image.LANCZOS).save(f'icons/icon-{n}.png')
ikon.resize((512, 512), Image.LANCZOS).save('icons/icon-maskable-512.png')
print(f'İkon {SECILEN} uygulamaya, açılış ekranına ve web sitesine kondu.')
