"""Original background music for the Fridge Secrets reel (numpy synthesis).

Usage: .venv\\Scripts\\python.exe tools/make_fridge_audio.py
Writes public/assets/audio/music/spy-vault.wav: an over-the-top spy-thriller loop
(walking bass, brushed snare, surf-guitar twangs, brass stabs) that builds toward
the vault door opening. The reel cuts it dead with a record stop.
Sound effects come from the shared SFX library, not from here.
"""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from make_placeholder_audio import ROOT, SR, env, note, pluck, save  # noqa: E402

rng = np.random.default_rng(23)
BPM = 132
BEAT = 60 / BPM
TOTAL = 12.6


def lowpass(x, k):
    return np.convolve(x, np.ones(k) / k, mode="same")


def saw(freq, dur):
    tt = np.arange(int(SR * dur)) / SR
    ph = (tt * freq) % 1.0
    return 2 * ph - 1


def brass(freqs, dur):
    """Short muted-brass stab: detuned saws, low-passed, quick swell."""
    n = int(SR * dur)
    x = sum(saw(f * d, dur) for f in freqs for d in (0.997, 1.003))
    x = lowpass(lowpass(x, 9), 5)
    tt = np.arange(n) / SR
    shape = np.minimum(1, tt / 0.03) * np.exp(-np.maximum(0, tt - 0.06) / 0.18)
    return x * shape / len(freqs)


def brush(dur=0.18):
    n = int(SR * dur)
    x = lowpass(rng.uniform(-1, 1, n), 3)
    return x * env(n, 0.004, 0.06)


def tick(dur=0.05):
    n = int(SR * dur)
    x = rng.uniform(-1, 1, n)
    x = x - lowpass(x, 4)  # bright
    return x * env(n, 0.001, 0.012)


def kick(dur=0.35):
    tt = np.arange(int(SR * dur)) / SR
    f = 50 + 70 * np.exp(-tt * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9)


def music():
    n = int(SR * TOTAL)
    out = np.zeros((n, 2))

    def add(sig, start, gain=1.0, pan=0.0):
        i = int(start * SR)
        if i >= n:
            return
        j = min(n, i + len(sig))
        s = sig[: j - i] * gain
        out[i:j, 0] += s * (1 - max(0, pan))
        out[i:j, 1] += s * (1 + min(0, pan))

    beats = int(TOTAL / BEAT)
    # walking bass, E minor spy ostinato (8 eighth-notes per bar)
    bass = ["E2", "E2", "G2", "E2", "A#2", "A2", "G2", "F#2"]
    for k in range(beats * 2):
        tm = k * BEAT / 2
        add(pluck(note(bass[k % 8]), 0.5, 0.993) * env(int(SR * 0.5), 0.003, 0.22), tm, 0.8)
    # drums: kick on 1 and 3, brush on 2 and 4, swung ticks
    for b in range(beats):
        tm = b * BEAT
        if b % 2 == 0:
            add(kick(), tm, 0.7)
        else:
            add(brush(), tm, 0.45)
        add(tick(), tm, 0.12, pan=0.3)
        add(tick(), tm + BEAT * 0.66, 0.08, pan=0.3)
    # surf-guitar twang melody from bar 3, with tremolo
    mel = [("B3", 0), ("B3", 1.5), ("C4", 2), ("B3", 3), ("G3", 4), ("A3", 5.5), ("B3", 6), ("E4", 7)]
    bar = 4 * BEAT
    for rep in range(1, int(TOTAL / (2 * bar)) + 1):
        for name, pos in mel:
            tm = rep * 2 * bar - bar + pos * BEAT / 2 + bar
            dur = 0.9
            tt = np.arange(int(SR * dur)) / SR
            trem = 0.75 + 0.25 * np.sin(2 * np.pi * 7 * tt)
            add(pluck(note(name), dur, 0.997) * trem * env(int(SR * dur), 0.002, 0.5), tm, 0.5, pan=-0.35)
    # brass stabs on the downbeat of every other bar, a big hit when the vault appears (8 s)
    for b in range(0, beats, 8):
        add(brass([note("E3"), note("G3"), note("B3")], 0.5), b * BEAT, 0.5, pan=0.25)
    add(brass([note("E3"), note("A#3"), note("D#4"), note("G4")], 1.2), 8.0, 0.9)
    # rising string tremolo from 9 s to the door opening
    tt = np.arange(int(SR * (TOTAL - 9))) / SR
    f = 330 * 2 ** (tt / (TOTAL - 9))
    rise = np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.5 + 0.5 * np.sin(2 * np.pi * 14 * tt))
    add(rise * (tt / tt[-1]) ** 2, 9.0, 0.35)
    # small fades so the loop starts and ends without clicks
    fade = int(SR * 0.01)
    out[:fade] *= np.linspace(0, 1, fade)[:, None]
    out[-fade:] *= np.linspace(1, 0, fade)[:, None]
    return out


if __name__ == "__main__":
    save(os.path.join(ROOT, "music", "spy-vault.wav"), music(), gain=0.85)
