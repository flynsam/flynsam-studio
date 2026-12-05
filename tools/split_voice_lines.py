"""Split a rendered voice stem into one WAV per line, for editing.

Usage: .venv/Scripts/python.exe tools/split_voice_lines.py TIMELINE.ts VOICE_STEM.wav OUT_DIR
Each file is full reel length with only that line audible, so every file lines
up when dropped at 0:00 in an editor. Cuts sit between lines (padded, never
overlapping the neighbours) so breaths and tails are kept.
"""
import os
import re
import sys
import unicodedata

import numpy as np
import scipy.io.wavfile as wav

sys.path.insert(0, os.path.dirname(__file__))
from make_srt import LINE  # noqa: E402

src, stem, out = sys.argv[1:4]
rows = [(float(a), float(b), who, text) for a, b, who, text in LINE.findall(open(src, encoding="utf-8").read())]
sr, d = wav.read(stem)
os.makedirs(out, exist_ok=True)
for i, (a, b, who, text) in enumerate(rows):
    prev_end = rows[i - 1][1] if i else 0.0
    next_start = rows[i + 1][0] if i + 1 < len(rows) else len(d) / sr
    start = max(a - 0.3, (prev_end + a) / 2)
    end = min(b + 0.5, (b + next_start) / 2)
    y = np.zeros_like(d)
    i0, i1 = int(start * sr), int(end * sr)
    y[i0:i1] = d[i0:i1]
    fade = int(0.01 * sr)  # 10 ms fades so the cuts don't click
    ramp = np.linspace(0, 1, fade)[:, None] if d.ndim > 1 else np.linspace(0, 1, fade)
    y[i0 : i0 + fade] = (y[i0 : i0 + fade] * ramp).astype(d.dtype)
    y[i1 - fade : i1] = (y[i1 - fade : i1] * ramp[::-1]).astype(d.dtype)
    plain = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    slug = re.sub(r"[^a-z0-9]+", "-", plain.lower()).strip("-")[:30]
    name = f"{i + 1:02}-{who.lower()}-{a:05.2f}s-{slug}.wav"
    wav.write(os.path.join(out, name), sr, y)
    print(name, f"{start:.2f}-{end:.2f}")
