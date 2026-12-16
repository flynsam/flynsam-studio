"""Clean Sam's take and cut it into the reel's voice track.

Times are raw.mp3 seconds. Long dead-air pauses (3 s, 2 s) are tightened; Sam's
natural pauses inside lines are kept as recorded. No pitch or speed change.
"""
import json, subprocess, numpy as np, scipy.io.wavfile as w

RAW = "../../../public/assets/audio/voice/content-digestion/raw.mp3"
OUT = "../../../public/assets/audio/voice/content-digestion/voice-cut-v1.wav"
LEAD = 0.4
# (src start, src end, gap after)
SEGS = [
    (1.95, 3.72, 0.35),   # Ree, ni kosam.
    (3.97, 8.06, 0.25),   # Oka goat, oka cow, oka horse... moodu same grass tintayi.
    (8.30, 14.38, 0.70),  # Kaani goat emo pellets chestadi, cow emo patties, horse emo muffins chestadi.
    (17.20, 19.30, 0.50), # Enduku? Grass okate kada?
    (21.06, 22.62, 0.35), # Inko example ivvana?
    (23.40, 32.83, 0.45), # Chala mandi rojantha ... reels choostaru. Kaani chala takkuva mandi life maarutundi.
    (34.85, 35.38, 0.35), # Yup.
    (35.70, 39.12, 0.00), # Content problem kaadu... ni digestion e problem.
]

# clean chain (same idea as intro-remake): high-pass, denoise, gentle EQ, 2:1 comp, -16 LUFS
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", RAW, "-ac", "1", "-ar", "48000", "-af",
    "highpass=f=80,afftdn=nr=20,equalizer=f=250:t=q:w=1:g=-2,equalizer=f=4000:t=q:w=1:g=2,"
    "acompressor=threshold=-20dB:ratio=2:attack=10:release=150,loudnorm=I=-16:TP=-1.5:LRA=11",
    "clean-full.wav"], check=True)
sr, x = w.read("clean-full.wav")
x = x.astype(np.float32)
if np.abs(x).max() > 2:
    x /= 32768
fade = int(sr * 0.015)
out = [np.zeros(int(LEAD * sr), np.float32)]
pos = LEAD
table = []
for a, b, g in SEGS:
    s = x[int(a * sr):int(b * sr)].copy()
    s[:fade] *= np.linspace(0, 1, fade)
    s[-fade:] *= np.linspace(1, 0, fade)
    table.append({"src": [a, b], "at": round(pos, 3), "to": round(pos + (b - a), 3)})
    out += [s, np.zeros(int(g * sr), np.float32)]
    pos += (b - a) + g
y = np.concatenate(out)
w.write(OUT, sr, (np.clip(y, -1, 1) * 32767).astype(np.int16))
json.dump(table, open("cut-table.json", "w"), indent=1)
for i, r in enumerate(table):
    print(i + 1, r)
print("length", round(len(y) / sr, 2))
