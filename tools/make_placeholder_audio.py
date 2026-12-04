"""Generate placeholder music and sound effects with plain numpy synthesis.

Usage: python3 tools/make_placeholder_audio.py
Writes WAV files into public/assets/audio/{music,sfx}/. Everything here is a
stand-in: swap any file for a real track with the same name and the reels pick
it up automatically.
"""
import os
import wave

import numpy as np

SR = 44100
ROOT = os.path.join(os.path.dirname(__file__), "..", "public", "assets", "audio")
rng = np.random.default_rng(7)


def save(path, x, gain=0.9):
    x = np.asarray(x, dtype=np.float64)
    peak = np.max(np.abs(x)) or 1
    x = x / peak * gain
    if x.ndim == 1:
        x = np.stack([x, x], axis=1)
    data = (x * 32767).astype(np.int16)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with wave.open(path, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())
    print(path, f"{len(x) / SR:.2f}s")


def t(dur):
    return np.arange(int(SR * dur)) / SR


def env(n, a=0.005, d=0.2):
    tt = np.arange(n) / SR
    return np.minimum(1, tt / a) * np.exp(-tt / d)


def pluck(freq, dur, decay=0.996):
    """Karplus-Strong plucked string (ukulele-ish)."""
    n = int(SR * dur)
    period = int(SR / freq)
    buf = rng.uniform(-1, 1, period)
    out = np.empty(n)
    for i in range(n):
        out[i] = buf[i % period]
        buf[i % period] = decay * 0.5 * (buf[i % period] + buf[(i + 1) % period])
    return out


def note(name):
    names = {"C": -9, "D": -7, "E": -5, "F": -4, "G": -2, "A": 0, "B": 2}
    letter, octave = name[0], int(name[-1])
    semis = names[letter] + (1 if "#" in name else 0) + 12 * (octave - 4)
    return 440 * 2 ** (semis / 12)


def music(bpm, bars, chords, melody, swing=0.0):
    beat = 60 / bpm
    total = beat * 4 * bars
    out = np.zeros(int(SR * (total + 1)))

    def add(sig, start):
        s = int(start * SR)
        if s >= len(out):
            return
        e = min(len(out), s + len(sig))
        out[s:e] += sig[: e - s]

    for bar in range(bars):
        chord = chords[bar % len(chords)]
        for b in range(8):  # eighth-note strum pattern
            start = bar * 4 * beat + b * beat / 2 + (swing * beat / 2 if b % 2 else 0)
            vel = 0.55 if b % 2 else 0.8
            for k, n in enumerate(chord):
                add(pluck(note(n), beat * 1.2) * vel * 0.5, start + k * 0.008)
        # bass on 1 and 3
        root = note(chord[0]) / 2
        for b in (0, 2):
            tt = t(beat * 0.9)
            add(np.sin(2 * np.pi * root * tt) * env(len(tt), 0.01, 0.25) * 0.6, bar * 4 * beat + b * beat)
        # light shaker on offbeats
        for b in range(8):
            if b % 2:
                n = rng.uniform(-1, 1, int(SR * 0.05)) * env(int(SR * 0.05), 0.002, 0.015)
                add(n * 0.12, bar * 4 * beat + b * beat / 2)
    # glockenspiel-ish melody
    pos = 0.0
    for name, beats in melody * (bars // 2):
        if name != "-":
            f = note(name)
            tt = t(beat * beats + 0.4)
            tone = np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * f * 2.76 * tt)
            add(tone * env(len(tt), 0.003, 0.35) * 0.35, pos)
        pos += beat * beats
    return out[: int(SR * total)]


CHORDS = [["C4", "E4", "G4"], ["A3", "C4", "E4"], ["F3", "A3", "C4"], ["G3", "B3", "D4"]]
MELODY = [("E5", 1), ("G5", 1), ("A5", 0.5), ("G5", 0.5), ("E5", 1),
          ("C5", 1), ("D5", 1), ("E5", 2),
          ("F5", 1), ("A5", 1), ("G5", 1), ("E5", 1),
          ("D5", 1), ("B4", 1), ("C5", 2)]


def main():
    m = os.path.join(ROOT, "music")
    s = os.path.join(ROOT, "sfx")
    save(f"{m}/playful-loop.wav", music(112, 8, CHORDS, MELODY, swing=0.15), 0.7)
    save(f"{m}/fight-loop.wav", music(160, 8, [["A3", "C4", "E4"], ["F3", "A3", "C4"], ["G3", "B3", "D4"], ["E3", "G#3", "B3"]],
                                       [("A5", 0.5), ("E5", 0.5), ("A5", 0.5), ("C6", 0.5), ("B5", 1), ("G5", 1)] * 2), 0.7)

    # sparkle: rising glassy chimes
    out = np.zeros(int(SR * 0.6))
    for i, f in enumerate([1568, 2093, 2637, 3136]):
        tt = t(0.45)
        sig = np.sin(2 * np.pi * f * tt) * env(len(tt), 0.002, 0.12)
        st = int(i * 0.05 * SR)
        out[st:st + len(sig)] += sig
    save(f"{s}/sparkle.wav", out, 0.5)

    # boing: pitch-bent sine with vibrato
    tt = t(0.5)
    f = 220 + 400 * np.exp(-tt * 8) + 30 * np.sin(2 * np.pi * 18 * tt)
    save(f"{s}/boing.wav", np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.005, 0.18), 0.6)

    # record scratch: filtered noise with a fast pitch wobble
    tt = t(0.55)
    noise = rng.uniform(-1, 1, len(tt))
    wob = np.sin(2 * np.pi * np.cumsum(300 + 900 * np.abs(np.sin(2 * np.pi * 3 * tt))) / SR)
    save(f"{s}/record-scratch.wav", noise * wob * env(len(tt), 0.01, 0.25), 0.7)

    # zip: falling whistle (spider drop)
    tt = t(0.45)
    f = 1800 * np.exp(-tt * 4) + 200
    save(f"{s}/zip-drop.wav", np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.005, 0.3), 0.5)

    # anger pop
    tt = t(0.2)
    f = 900 * np.exp(-tt * 30) + 120
    save(f"{s}/pop.wav", np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.001, 0.05), 0.7)

    # whoosh: noise with a swelling envelope
    tt = t(0.6)
    n = rng.uniform(-1, 1, len(tt))
    n = np.convolve(n, np.ones(12) / 12, mode="same")
    save(f"{s}/whoosh.wav", n * np.sin(np.pi * tt / tt[-1]) ** 2, 0.6)

    # squeaky honk (mimic)
    tt = t(0.5)
    f = 700 + 120 * np.sin(2 * np.pi * 9 * tt)
    ph = np.cumsum(f) / SR
    save(f"{s}/squeak.wav", np.sign(np.sin(2 * np.pi * ph)) * 0.4 * env(len(tt), 0.01, 0.3), 0.4)

    # sad trombone: four falling notes, last one wobbles
    out = []
    for i, (fq, d) in enumerate([(294, 0.32), (277, 0.32), (262, 0.32), (247, 0.9)]):
        tt = t(d)
        f = fq + (6 * np.sin(2 * np.pi * 6 * tt) if i == 3 else 0)
        ph = np.cumsum(f * np.ones_like(tt)) / SR
        saw = 2 * (ph % 1) - 1
        out.append(saw * np.minimum(1, tt / 0.03) * np.exp(-tt / (d * 1.5)))
    save(f"{s}/sad-trombone.wav", np.concatenate(out), 0.5)

    # rumble: low noise
    tt = t(1.2)
    n = np.convolve(rng.uniform(-1, 1, len(tt)), np.ones(200) / 200, mode="same")
    save(f"{s}/rumble.wav", (n + 0.4 * np.sin(2 * np.pi * 45 * tt)) * np.sin(np.pi * tt / tt[-1]), 0.8)

    # giggle: quick pitched blips
    out = np.zeros(int(SR * 0.9))
    for i in range(7):
        tt = t(0.09)
        fq = 900 - i * 40 + (60 if i % 2 else 0)
        sig = np.sin(2 * np.pi * fq * tt) * np.sin(np.pi * tt / tt[-1])
        st = int(i * 0.11 * SR)
        out[st:st + len(sig)] += sig
    save(f"{s}/giggle.wav", out, 0.45)

    # knuckle crack: few sharp clicks
    out = np.zeros(int(SR * 0.5))
    for st in (0.0, 0.12, 0.2):
        n = rng.uniform(-1, 1, int(SR * 0.02)) * env(int(SR * 0.02), 0.0005, 0.004)
        i = int(st * SR)
        out[i:i + len(n)] += n
    save(f"{s}/knuckle-crack.wav", out, 0.6)

    # punch: low thump + noise slap
    tt = t(0.25)
    thump = np.sin(2 * np.pi * np.cumsum(160 * np.exp(-tt * 18) + 50) / SR) * env(len(tt), 0.001, 0.08)
    slap = rng.uniform(-1, 1, len(tt)) * env(len(tt), 0.0005, 0.02)
    save(f"{s}/punch.wav", thump + 0.6 * slap, 0.85)

    # big thud (camera hits floor)
    tt = t(0.7)
    thud = np.sin(2 * np.pi * np.cumsum(90 * np.exp(-tt * 6) + 35) / SR) * env(len(tt), 0.001, 0.2)
    save(f"{s}/thud.wav", thud + 0.3 * rng.uniform(-1, 1, len(tt)) * env(len(tt), 0.0005, 0.03), 0.95)

    # glass crack: bright crackle bursts
    out = np.zeros(int(SR * 0.6))
    for i in range(14):
        st = int(rng.uniform(0, 0.25) * SR)
        n = rng.uniform(-1, 1, int(SR * 0.03))
        n = np.diff(n, prepend=0) * env(len(n), 0.0005, 0.008)
        out[st:st + len(n)] += n
    save(f"{s}/glass-crack.wav", out, 0.6)

    # ding
    tt = t(1.2)
    sig = sum(np.sin(2 * np.pi * f * tt) * a for f, a in [(1319, 1), (2637, 0.4), (3956, 0.15)])
    save(f"{s}/ding.wav", sig * env(len(tt), 0.002, 0.4), 0.5)


if __name__ == "__main__":
    main()
