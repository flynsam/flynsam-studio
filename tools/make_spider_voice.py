"""Generate the Spider's intro lines as placeholder voice audio (offline).

Usage: python3 tools/make_spider_voice.py
Writes public/assets/audio/voice/spider/intro-*.wav plus intro-spider-track.wav,
a single track with every line at its time in working/intro/timeline.ts.

Voice recipe for "very annoying male": eSpeak NG Telugu male voice, pitched up
and whiny, then a nasal EQ (thin lows, honky mids), a little vibrato, and a
touch of speed. Swap these files for a real voice actor or better TTS later.
"""
import os
import subprocess
import sys

sys.path.insert(0, os.path.dirname(__file__))
from espeak_tts import synth  # noqa: E402
import wave  # noqa: E402

ROOT = os.path.join(os.path.dirname(__file__), "..")
OUT = os.path.join(ROOT, "public/assets/audio/voice/spider")

# (file id, start s, end s, Telugu script for the TTS, extra vibrato for the mocking lines)
LINES = [
    ("intro-01-abbo", 10.0, 12.1, "అబ్బో! అది బొమ్మ పాండా నే కదా.", False),
    ("intro-02-real-pet", 12.4, 14.6, "ఏదో రియల్ పెట్ ఉన్నట్టు మాట్లాడ్తావ్.", False),
    ("intro-03-mimic", 23.3, 24.9, "క్యూట్, లిల్, పిన్సెస్!", True),
    ("intro-04-taunt", 29.7, 32.8, "లిల్ పిన్స్వెస్... ఆవ్, కోపం వస్తుందా? ఏం చేస్తావ్?", True),
]
TOTAL = 42.0


def ff(*args):
    subprocess.run(["ffmpeg", "-v", "error", "-y", *args], check=True)


def main():
    os.makedirs(OUT, exist_ok=True)
    finals = []
    for name, start, end, text, mocking in LINES:
        raw = os.path.join(OUT, f".{name}-raw.wav")
        sr, s = synth(text, voice="te+m3", rate=185, pitch=82 if mocking else 72, rng=99)
        with wave.open(raw, "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(sr)
            w.writeframes(b"".join(int(v).to_bytes(2, "little", signed=True) for v in s))
        dur = len(s) / sr
        slot = end - start
        tempo = max(1.0, dur / slot)  # speed up only if the line overruns its slot
        fx = ",".join(
            [
                "aresample=44100",  # loudnorm misbehaves on the 22 kHz eSpeak output
                "volume=-10dB",  # headroom for the EQ boosts
                "highpass=f=320",
                "equalizer=f=1400:t=q:w=1.2:g=9",  # nasal honk
                "equalizer=f=3200:t=q:w=1.5:g=4",  # whiny edge
                "lowpass=f=7000",
                f"vibrato=f={7 if mocking else 5}:d={0.35 if mocking else 0.15}",
                f"atempo={tempo:.3f}",
                "acompressor=threshold=-18dB:ratio=4",
            ]
        )
        final = os.path.join(OUT, f"{name}.wav")
        shaped = raw.replace("-raw", "-fx")
        ff("-i", raw, "-af", fx, "-ar", "44100", "-ac", "1", shaped)
        # peak-normalise to -1.5 dB (loudnorm turned some short clips silent)
        probe = subprocess.run(
            ["ffmpeg", "-hide_banner", "-i", shaped, "-af", "volumedetect", "-f", "null", "-"],
            capture_output=True, text=True,
        ).stderr
        peak = float(probe.split("max_volume:")[1].split("dB")[0])
        ff("-i", shaped, "-af", f"volume={-1.5 - peak:.2f}dB", final)
        os.remove(raw)
        os.remove(shaped)
        finals.append((final, start))
        print(final, f"{dur / tempo:.2f}s (slot {slot:.1f}s)")

    # one full-length track with every line in place
    inputs, chains = [], []
    for i, (f, start) in enumerate(finals):
        inputs += ["-i", f]
        ms = int(start * 1000)
        chains.append(f"[{i}]adelay={ms}|{ms}[a{i}]")
    mix = "".join(f"[a{i}]" for i in range(len(finals)))
    ff(
        *inputs,
        "-filter_complex",
        ";".join(chains) + f";{mix}amix=inputs={len(finals)}:normalize=0,apad,atrim=0:{TOTAL}",
        "-ar", "44100", "-ac", "2",
        os.path.join(OUT, "intro-spider-track.wav"),
    )
    print("track written")


if __name__ == "__main__":
    main()
