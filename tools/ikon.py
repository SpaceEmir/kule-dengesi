# iPhone uygulamasının ikonunu (1024x1024) ve açılış ekranını çizer.
# Çalıştırma: python3 tools/ikon.py
import math
from PIL import Image, ImageDraw

N = 1024
img = Image.new('RGBA', (N, N))
d = ImageDraw.Draw(img)
for y in range(N):  # gökyüzü
    t = y / N
    d.line([(0, y), (N, y)], fill=(int(90 + 110 * t), int(169 + 63 * t), int(230 + 25 * t), 255))
d.rectangle([0, 860, N, N], fill=(63, 143, 90, 255)); d.rectangle([0, 860, N, 884], fill=(86, 176, 114, 255))

def blk(cx, y, w, h, col, shade):
    gölge = Image.new('RGBA', (N, N)); ImageDraw.Draw(gölge).rounded_rectangle(
        [cx - w // 2 + 10, y + 12, cx + w // 2 + 10, y + h + 12], radius=22, fill=(0, 0, 0, 50))
    img.alpha_composite(gölge)
    d.rounded_rectangle([cx - w // 2, y, cx + w // 2, y + h], radius=22, fill=col)
    parlak = Image.new('RGBA', (N, N)); ImageDraw.Draw(parlak).rounded_rectangle(
        [cx - w // 2 + 16, y + 10, cx + w // 2 - 16, y + 26], radius=8, fill=(255, 255, 255, 90))
    img.alpha_composite(parlak)
    d.rectangle([cx - w // 2 + 16, y + h - 26, cx + w // 2 - 16, y + h - 16], fill=shade)

blk(512, 770, 520, 90, (70, 85, 122, 255), (50, 62, 92, 255))
y = 770
for cx, w, col, sh in [(512, 300, (246, 196, 83, 255), (214, 165, 60, 255)), (530, 380, (94, 200, 166, 255), (70, 160, 130, 255)),
                       (498, 250, (239, 123, 108, 255), (200, 95, 85, 255)), (520, 300, (246, 196, 83, 255), (214, 165, 60, 255)),
                       (505, 210, (127, 181, 255, 255), (95, 145, 215, 255))]:
    y -= 100; blk(cx, y, w, 96, col, sh)
cx, cy, R, r = 512, 170, 90, 38
d.polygon([(cx + (R if i % 2 == 0 else r) * math.cos(-math.pi / 2 + i * math.pi / 5),
            cy + (R if i % 2 == 0 else r) * math.sin(-math.pi / 2 + i * math.pi / 5)) for i in range(10)], fill=(255, 213, 74, 255))

ikon = img.convert('RGB')  # Apple ikonunda saydamlık olmamalı; köşeleri iPhone kendisi yuvarlar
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
print('İkon ve açılış ekranı hazır.')
