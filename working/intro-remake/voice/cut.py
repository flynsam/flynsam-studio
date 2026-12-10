"""Cut Sam's cleaned take into the reel's voice track. Times are in raw.mp3 seconds."""
import json, numpy as np, scipy.io.wavfile as w
LEAD = 0.55
# (src start, src end, gap after)
SEGS = [
    (1.34, 2.26, 0.35),   # Hello!
    (3.06, 4.86, 0.30),   # I am Disney princess. Proof
    (5.38, 6.32, 0.35),   # kavala?
    (6.66, 9.56, 0.75),   # Naa daggara sidekick cute animal kooda undi, choodandi!   (record scratch, drop)
    (12.22, 14.74, 0.30), # SPIDER Abbo! Adi bomma panda ne kadaa?
    (15.84, 17.46, 0.35), # SPIDER Disney princess anta!
    (19.02, 19.42, 0.25), # Ore!
    (20.30, 22.80, 0.75), # Ninnu evaru rammannaru ikkadiki? Po ikkadi nunchi!   (swing out, reset)
    (24.08, 24.96, 0.35), # Anyways, yeah...
    (25.52, 28.68, 0.50), # I am cute little Disney princess.
    (31.30, 33.50, 1.05), # SPIDER Cute little Disney princess~   (teary beat)
    (34.58, 37.44, 0.40), # Ore, nenu alaa annaanaa? Nee baadha enti asalu?
    (38.78, 42.02, 0.95), # SPIDER Aww... princess ki kopam vachindi!   (switch pops up)
    (44.28, 46.74, 0.00), # Ra ra... chooskundaam!
]
sr, x = w.read("clean-full.wav")
x = x.astype(np.float32)
if x.dtype != np.float32 or np.abs(x).max() > 2: x /= 32768
fade = int(sr * 0.015)
out = [np.zeros(int(LEAD * sr), np.float32)]
pos = LEAD; table = []
for a, b, g in SEGS:
    s = x[int(a * sr):int(b * sr)].copy()
    s[:fade] *= np.linspace(0, 1, fade); s[-fade:] *= np.linspace(1, 0, fade)
    table.append({"src": [a, b], "at": round(pos, 3), "to": round(pos + (b - a), 3)})
    out += [s, np.zeros(int(g * sr), np.float32)]
    pos += (b - a) + g
y = np.concatenate(out)
w.write("voice-cut-pre.wav", sr, y)
json.dump(table, open("cut-table.json", "w"), indent=1)
for i, r in enumerate(table): print(i + 1, r)
print("length", round(len(y) / sr, 2))
