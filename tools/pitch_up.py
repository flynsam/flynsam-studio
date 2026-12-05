"""Raise a voice clip's pitch by resampling (it also gets faster, like a sped-up tape).

Usage: .venv/Scripts/python.exe tools/pitch_up.py IN.wav OUT.wav [factor]
factor 1.25 = about 4 semitones up and 20% shorter.
"""
import sys
from fractions import Fraction

import numpy as np
import scipy.io.wavfile as wav
from scipy.signal import resample_poly

src, dst = sys.argv[1], sys.argv[2]
f = Fraction(sys.argv[3] if len(sys.argv) > 3 else "1.25").limit_denominator(100)
sr, d = wav.read(src)
y = resample_poly(d.astype(np.float64), f.denominator, f.numerator, axis=0)
wav.write(dst, sr, np.clip(y, -32768, 32767).astype(np.int16))
print(dst, f"{len(y) / sr:.2f} s")
