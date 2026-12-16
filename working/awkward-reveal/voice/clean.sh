#!/usr/bin/env bash
# Clean Sam's take for The Awkward Reveal and line it up with the reel.
# Reel time = raw time - 1.9 s (the raw take's first 1.9 s are hiss and a click).
# Chain: trim, high-pass, FFT denoise, gate (kills hiss between lines), gentle EQ,
# 2:1 compression, -16 LUFS. The click at raw 16.5 s (reel 14.6 s) is muted.
set -euo pipefail
cd "$(dirname "$0")"
OUT=../../../public/assets/audio/voice/awkward-reveal/voice-clean-v1.wav
ffmpeg -hide_banner -loglevel error -y -i ../../../public/assets/audio/voice/awkward-reveal/raw.mp3 -af "\
atrim=start=1.9:end=19.2,asetpts=PTS-STARTPTS,\
highpass=f=80,afftdn=nr=20:nf=-50:tn=1,\
agate=threshold=0.012:ratio=6:range=0.03:attack=4:release=180,\
equalizer=f=250:t=q:w=1:g=-2,equalizer=f=3500:t=q:w=1.2:g=2,\
acompressor=threshold=-20dB:ratio=2:attack=10:release=150:makeup=2,\
volume=0:enable='between(t,14.45,14.75)',\
loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000" -ac 1 "$OUT"
echo "$OUT"
