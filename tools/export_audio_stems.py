"""Export a reel's background music and sound effects as separate stems.

Usage: python3 tools/export_audio_stems.py working/intro/timeline.ts OUT_DIR

Reads the `sfx` and `music` tables from the reel's timeline.ts and writes:
  bgm.wav  - full-length music track, every cue at its time (no voice ducking,
             so it can be ducked under the voice-over in an editor)
  sfx.wav  - full-length sound-effects track, every hit at its time
  sfx/     - each individual sound effect, for placing by hand
  cue-sheet.txt - what plays when
"""
import os
import re
import shutil
import sys
import wave

import numpy as np

SR = 44100
ROOT = os.path.join(os.path.dirname(__file__), "..", "public", "assets", "audio")


def load(path):
    with wave.open(path) as w:
        assert w.getframerate() == SR and w.getsampwidth() == 2
        x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        return x.reshape(-1, w.getnchannels()).mean(axis=1) if w.getnchannels() > 1 else x


def save(path, x):
    peak = np.max(np.abs(x)) or 1
    if peak > 0.98:
        x = x / peak * 0.98
    data = (np.stack([x, x], axis=1) * 32767).astype(np.int16)
    with wave.open(path, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())


def main(timeline, out):
    src = open(timeline, encoding="utf-8").read()
    total = float(re.search(r"INTRO_SECONDS\s*=\s*([\d.]+)", src).group(1))
    sfx_block = src[src.index("export const sfx") : src.index("];", src.index("export const sfx"))]
    mus_block = src[src.index("export const music") : src.index("];", src.index("export const music"))]
    sfx = [(float(t), n, float(v) if v else 1.0) for t, n, v in re.findall(r'\[([\d.]+),\s*"([\w-]+)"(?:,\s*([\d.]+))?\]', sfx_block)]
    music = [(float(a), float(b), n) for a, b, n in re.findall(r'\[([\d.]+),\s*([\d.]+),\s*"([\w-]+)"\]', mus_block)]

    n = int(total * SR)
    bgm = np.zeros(n)
    fx = np.zeros(n)
    cues = []
    for a, b, name in music:
        loop = load(os.path.join(ROOT, "music", f"{name}.wav"))
        seg = int((b - a) * SR)
        x = np.tile(loop, seg // len(loop) + 1)[:seg].copy()
        fade = min(int(0.25 * SR), seg)
        x[-fade:] *= np.linspace(1, 0, fade)
        s = int(a * SR)
        bgm[s : s + seg] += x[: n - s]
        cues.append(f"{a:6.2f}-{b:6.2f}s  music  {name}")
    for t, name, vol in sfx:
        x = load(os.path.join(ROOT, "sfx", f"{name}.wav")) * vol
        s = int(t * SR)
        e = min(n, s + len(x))
        fx[s:e] += x[: e - s]
        cues.append(f"{t:6.2f}s         sfx    {name}" + (f" (vol {vol})" if vol != 1 else ""))

    os.makedirs(os.path.join(out, "sfx"), exist_ok=True)
    save(os.path.join(out, "bgm.wav"), bgm * 0.6)
    save(os.path.join(out, "sfx.wav"), fx)
    for name in sorted({c[1] for c in sfx}):
        shutil.copy(os.path.join(ROOT, "sfx", f"{name}.wav"), os.path.join(out, "sfx", f"{name}.wav"))
    for name in sorted({m[2] for m in music}):
        shutil.copy(os.path.join(ROOT, "music", f"{name}.wav"), os.path.join(out, f"loop-{name}.wav"))
    cues.sort(key=lambda c: float(c.split("s")[0].split("-")[0]))
    open(os.path.join(out, "cue-sheet.txt"), "w").write(
        f"Cue sheet ({total:.0f} s, matches the intro video timing)\n\n" + "\n".join(cues) + "\n"
    )
    print(out, len(sfx), "sfx hits,", len(music), "music cues")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
