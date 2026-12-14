# Tanıtım videolarına müzik koyar. Müzik oyunun kendi şarkılarından (index.html → MUSIC) üretilir,
# oyundaki gibi aynı sesle çalınır, üstüne hafif davul eklenir. Bütün sesler burada sıfırdan üretilir (telif sorunu yok).
# Çalıştırmak için (videolar.mjs'den sonra):  python3 tools/magaza/muzik.py
import os, re, json, subprocess, wave, tempfile
import numpy as np

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
SR = 44100

# Oyundaki şarkıları index.html'den oku (aynı notalar, aynı hız)
html = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
blok = html[html.index('const MUSIC = ['):]
blok = blok[:blok.index('];')]
SARKILAR = [dict(bpm=int(m.group(1)), wave=m.group(2), notes=json.loads(m.group(3)), bass=json.loads(m.group(4)))
            for m in re.finditer(r"bpm:(\d+),\s*wave:'(\w+)',\s*vol:[\d.]+,\s*notes:(\[[^\]]*\]),\s*bass:(\[[^\]]*\])", blok)]

# Hangi videoda hangi şarkı (sıra numarası) ve hız (bpm)
VIDEOLAR = {'video-1-oynanis.mp4': (0, 112), 'video-2-gezegenler.mp4': (3, 104), 'video-3-ozellikler.mp4': (1, 108)}

def osc(kind, f, n):
    t = np.arange(n) / SR
    if kind == 'sine': return np.sin(2*np.pi*f*t)
    ph = (f*t) % 1.0
    return 4*np.abs(ph - .5) - 1   # triangle

def env(n, d):   # oyundaki gibi: 20 ms'de yüksel, sonra yavaşça sön
    t = np.arange(n) / SR
    a = np.minimum(t/.02, 1.0)
    return a * np.exp(-np.maximum(t - .02, 0) * (6.9/max(d, .05)))

def ekle(buf, start, sig):
    i = int(start*SR)
    if i >= len(buf): return
    sig = sig[:len(buf) - i]; buf[i:i + len(sig)] += sig

def nota(midi, d, kind, v):
    n = int((d + .05)*SR); f = 440*2**((midi - 69)/12)
    return osc(kind, f, n) * env(n, d) * v

def kick():
    n = int(.25*SR); t = np.arange(n)/SR
    f = 110*np.exp(-t*18) + 45
    return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-t*14) * .9

def hat(rng):
    n = int(.05*SR); t = np.arange(n)/SR
    x = rng.standard_normal(n); x = np.diff(x, prepend=0)   # tiz gürültü
    return x * np.exp(-t*90) * .12

def sarki(no, bpm, sure):
    s = SARKILAR[no]; spb = 60/bpm/2
    L = np.zeros(int((sure + 1)*SR)); R = np.zeros_like(L); rng = np.random.default_rng(7)
    i, t = 0, 0.0
    while t < sure:
        m = nota(s['notes'][i % len(s['notes'])], spb*1.6, s['wave'], .32)
        ekle(L, t, m*.9); ekle(R, t + .012, m*.75)                      # hafif yankı/genişlik
        if i % 4 == 0:
            b = nota(s['bass'][(i//4) % len(s['bass'])], spb*3.8, 'sine', .5)
            ekle(L, t, b); ekle(R, t, b)
        if t >= spb*16:                                                  # ilk 2 ölçüden sonra davul
            if i % 2 == 0: k = kick(); ekle(L, t, k*.55); ekle(R, t, k*.55)
            else: h = hat(rng); ekle(L, t, h); ekle(R, t, h*.8)
        t += spb; i += 1
    st = np.stack([L, R], 1)[:int(sure*SR)]
    n = len(st); fi, fo = int(.4*SR), int(1.6*SR)
    st[:fi] *= np.linspace(0, 1, fi)[:, None]; st[n - fo:] *= np.linspace(1, 0, fo)[:, None]
    return st / np.max(np.abs(st)) * .7

def sure_al(f):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True)
    return float(out.stdout.strip())

for ad, (no, bpm) in VIDEOLAR.items():
    v = os.path.join(ROOT, 'videos', ad)
    if not os.path.exists(v): continue
    sure = sure_al(v); ses = sarki(no, bpm, sure)
    with tempfile.TemporaryDirectory() as tmp:
        w = os.path.join(tmp, 'muzik.wav')
        with wave.open(w, 'wb') as f:
            f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((ses*32767).astype('<i2').tobytes())
        cikti = os.path.join(tmp, ad)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', v, '-i', w, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                        '-c:a', 'aac', '-b:a', '256k', '-ar', '44100', '-shortest', '-movflags', '+faststart', cikti], check=True)
        os.replace(cikti, v)
    print(f'✓ {ad}: {sure:.1f} sn, şarkı {no + 1} ({bpm} bpm)')
