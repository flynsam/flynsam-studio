#!/usr/bin/env bash
# Clean Sam's take for the Same Timeline reel. Keeps the voice natural (no pitch change)
# and keeps the audible inhale and exhale: they drive shot 05, so no noise gate.
# raw.mp3 -> voice-clean-v1.wav (48 kHz mono, -16 LUFS, cut at 41.0 s after the last line).
set -euo pipefail
cd "$(dirname "$0")/../../../public/assets/audio/voice/same-timeline"
ffmpeg -v error -y -i raw.mp3 -t 41.0 -ac 1 -ar 48000 \
  -af "highpass=f=80,afftdn=nr=12:nf=-50,acompressor=threshold=-22dB:ratio=2:attack=8:release=120,loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=out:st=40.4:d=0.6" \
  voice-clean-v1.wav
