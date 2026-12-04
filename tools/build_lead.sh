#!/usr/bin/env bash
# Rebuild all of Sam's derived art from the white-background originals:
# cut-outs -> sleeve clean-up -> head/body rig layers.
set -euo pipefail
cd "$(dirname "$0")/.."
R=public/assets/characters/lead/reference
python3 tools/cutout.py $R/*.png --out $R/cutout --metrics src/characters/lead-pose-metrics.json
# The shrug pose has knit cuffs; the other poses have plain ones. Make them match.
python3 tools/erase_strokes.py $R/cutout/half-surprised-shrug.png --box 165,835,330,925 --box 800,840,990,935
python3 tools/rig.py
