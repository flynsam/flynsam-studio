"""Placeholder music and SFX for the Water Breathing reel (numpy synthesis).

Usage: python3 tools/make_water_breathing_audio.py
Writes public/assets/audio/music/water-battle.wav and new files in
public/assets/audio/sfx/. Swap any file for a real one with the same name.
"""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from make_placeholder_audio import ROOT, SR, env, pluck, save, t  # noqa: E402

rng = np.random.default_rng(11)


def lowpass(x, k):
    return np.convolve(x, np.ones(k) / k, mode="same")


def taiko(dur=0.9, f0=70):
    tt = t(dur)
    body = np.sin(2 * np.pi * np.cumsum(f0 + 60 * np.exp(-tt * 25)) / SR) * np.exp(-tt * 5)
    skin = lowpass(rng.uniform(-1, 1, len(tt)), 6) * np.exp(-tt * 40)
    return body + 0.35 * skin


def battle_music(total=15.5):
    """Serious build: drone, koto-like plucks on a Japanese scale, taiko that speeds up."""
    n = int(SR * (total + 0.5))
    out = np.zeros(n)
    tt = np.arange(n) / SR

    def add(sig, start, gain=1.0):
        i = int(start * SR)
        j = min(n, i + len(sig))
        out[i:j] += sig[: j - i] * gain

    # low drone that swells toward the end
    swell = np.clip(tt / total, 0, 1) ** 1.5
    drone = (np.sin(2 * np.pi * 73.4 * tt) + 0.5 * np.sin(2 * np.pi * 110 * tt + 1)) * (0.25 + 0.5 * swell)
    out += drone * 0.5
    # koto-like plucks, D "in" scale
    scale = [293.7, 311.1, 392.0, 440.0, 466.2, 587.3, 622.3, 784.0]
    pattern = [0, 2, 3, 4, 3, 2, 5, 4, 3, 2, 3, 0, 6, 5, 4, 3]
    beat = 0.5
    for k in range(int((total - 2.5) / beat)):
        start = 2.5 + k * beat
        add(pluck(scale[pattern[k % len(pattern)]], 1.0, 0.994) * env(int(SR * 1.0), 0.002, 0.5), start, 0.45)
    # taiko: sparse, then driving under the sword moves (9 s+)
    hits = [2.5, 5.0, 5.05, 7.0, 7.75, 8.5]
    b = 9.0
    while b < total - 0.1:
        hits.append(b)
        b += 0.375 if b < 12.6 else 0.1875
    for h in hits:
        add(taiko(), h, 0.9)
    out[int(total * SR):] = 0  # dead stop on the fan hit
    return out


def main():
    m = os.path.join(ROOT, "music")
    s = os.path.join(ROOT, "sfx")
    save(f"{m}/water-battle.wav", battle_music(), 0.8)

    # a single water drop
    tt = t(0.35)
    f = 900 + 1400 * np.exp(-tt * 30)
    save(f"{s}/water-plip.wav", np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.001, 0.06), 0.6)

    save(f"{s}/taiko.wav", taiko(1.2, 60), 0.95)

    # blade glint: bright shimmering ring
    tt = t(0.9)
    sig = sum(np.sin(2 * np.pi * f * tt + p) for f, p in [(2093, 0), (3136, 1), (4186, 2)])
    save(f"{s}/glint.wav", sig * env(len(tt), 0.003, 0.25) * (1 + 0.3 * np.sin(2 * np.pi * 14 * tt)), 0.4)

    # long water-sword swoosh: band-passed noise sweeping down, with a watery gurgle
    tt = t(1.3)
    noise = rng.uniform(-1, 1, len(tt))
    hi = noise - lowpass(noise, 4)
    sweep = lowpass(hi, 3) * np.sin(np.pi * tt / tt[-1]) ** 1.5
    gurgle = np.sin(2 * np.pi * np.cumsum(300 + 200 * np.sin(2 * np.pi * 7 * tt)) / SR) * 0.15
    save(f"{s}/water-swoosh.wav", sweep + gurgle * np.sin(np.pi * tt / tt[-1]), 0.7)

    # rising water rush for the stance
    tt = t(2.0)
    rush = lowpass(rng.uniform(-1, 1, len(tt)), 8) * (tt / tt[-1]) ** 2
    save(f"{s}/water-rush.wav", rush, 0.5)

    # hollow plastic "TONK" on the fan (the reveal that the katana is plastic)
    tt = t(0.5)
    tonk = sum(np.sin(2 * np.pi * f * tt) * a for f, a in [(520, 1), (1310, 0.5), (2230, 0.25)])
    click = rng.uniform(-1, 1, len(tt)) * np.exp(-tt * 400)
    save(f"{s}/plastic-tonk.wav", tonk * np.exp(-tt * 22) + 0.5 * click, 0.95)

    # fan wobble: slow creaky rattle that dies away
    tt = t(1.6)
    creak = np.sign(np.sin(2 * np.pi * np.cumsum(140 + 30 * np.sin(2 * np.pi * 3 * tt)) / SR))
    rattle = (np.sin(2 * np.pi * 6 * tt) > 0.6) * rng.uniform(-1, 1, len(tt))
    save(f"{s}/fan-wobble.wav", (0.4 * lowpass(creak, 20) + 0.5 * rattle) * np.exp(-tt * 1.8), 0.5)

    # dust sifting down: soft airy hiss
    tt = t(2.0)
    hiss = rng.uniform(-1, 1, len(tt))
    hiss = hiss - lowpass(hiss, 30)
    save(f"{s}/dust-fall.wav", hiss * np.sin(np.pi * tt / tt[-1]) * (1 + 0.4 * np.sin(2 * np.pi * 9 * tt)), 0.35)

    # cricket chirp: three quick bursts
    out = np.zeros(int(SR * 0.6))
    for k in range(3):
        tt = t(0.06)
        burst = np.sin(2 * np.pi * 4300 * tt) * (np.sin(2 * np.pi * 60 * tt) > 0) * np.sin(np.pi * tt / tt[-1])
        i = int(SR * k * 0.09)
        out[i:i + len(burst)] += burst
    save(f"{s}/cricket.wav", out, 0.3)

    # tiny dust puff
    tt = t(0.25)
    puff = lowpass(rng.uniform(-1, 1, len(tt)), 10) * env(len(tt), 0.005, 0.07)
    save(f"{s}/dust-puff.wav", puff, 0.5)

    # tired exhale for the panda: breathy noise that falls in pitch
    tt = t(0.9)
    breath = lowpass(rng.uniform(-1, 1, len(tt)), 5)
    tone = np.sin(2 * np.pi * np.cumsum(420 - 180 * tt / tt[-1]) / SR) * 0.15
    shape = np.sin(np.pi * np.clip(tt / 0.85, 0, 1)) ** 0.7
    save(f"{s}/sigh.wav", (breath + tone) * shape, 0.45)


if __name__ == "__main__":
    main()
