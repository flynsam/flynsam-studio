"""Offline text-to-speech with eSpeak NG (pip install espeakng-loader).

Usage: python3 tools/espeak_tts.py OUT.wav "text" [--voice te+m3] [--rate 175] [--pitch 70] [--range 90]

Robotic, but works with no network. Used for placeholder character voices.
"""
import argparse
import ctypes
import wave

import espeakng_loader

AUDIO_OUTPUT_SYNCHRONOUS = 2
espeakCHARS_UTF8 = 1
espeakRATE, espeakPITCH, espeakRANGE = 1, 3, 4

SynthCallback = ctypes.CFUNCTYPE(ctypes.c_int, ctypes.POINTER(ctypes.c_short), ctypes.c_int, ctypes.c_void_p)


def synth(text, voice="te+m3", rate=175, pitch=70, rng=90):
    lib = ctypes.cdll.LoadLibrary(espeakng_loader.get_library_path())
    data = espeakng_loader.get_data_path().encode()
    sr = lib.espeak_Initialize(AUDIO_OUTPUT_SYNCHRONOUS, 0, data, 0)
    samples = []

    def cb(wav, n, events):
        if wav and n > 0:
            samples.extend(wav[:n])
        return 0

    callback = SynthCallback(cb)
    lib.espeak_SetSynthCallback(callback)
    lib.espeak_SetVoiceByName(voice.encode())
    lib.espeak_SetParameter(espeakRATE, rate, 0)
    lib.espeak_SetParameter(espeakPITCH, pitch, 0)
    lib.espeak_SetParameter(espeakRANGE, rng, 0)
    buf = text.encode("utf-8")
    lib.espeak_Synth(buf, len(buf) + 1, 0, 0, 0, espeakCHARS_UTF8, None, None)
    lib.espeak_Synchronize()
    return sr, samples


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("out")
    p.add_argument("text")
    p.add_argument("--voice", default="te+m3")
    p.add_argument("--rate", type=int, default=175)
    p.add_argument("--pitch", type=int, default=70)
    p.add_argument("--range", type=int, default=90)
    a = p.parse_args()
    sr, s = synth(a.text, a.voice, a.rate, a.pitch, a.range)
    with wave.open(a.out, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes((ctypes.c_short * len(s))(*s))
    print(a.out, f"{len(s) / sr:.2f}s @ {sr}")
