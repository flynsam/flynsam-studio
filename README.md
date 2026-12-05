# flynsam studio

2D animated reels (30 s to 2 min) built with React and Remotion. Characters are shared assets and must look the same in every reel.

## Layout

| Path | What lives there |
| --- | --- |
| `public/assets/characters/<id>/reference/` | Reference and draft art. Inspiration only. |
| `public/assets/characters/<id>/finalised/` | Approved art used in published reels. |
| `public/assets/characters/<id>/character.json` | Character spec: palette, traits, emotion map. |
| `public/assets/backgrounds`, `props`, `audio/{music,sfx,voice}`, `fonts` | Other shared assets. |
| `scripts/` | Reel scripts, one Markdown file per reel. |
| `working/<reel>/` | Code for the reel in production, plus `renders/` for temporary output (not synced). |
| `src/` | Shared code: compositions, character helpers, formats. |
| `tools/` | `build_lead.sh` rebuilds all of Sam's derived art (cut-outs, sleeve clean-up, rig layers). `make_srt.py` writes subtitles from a reel's timeline. `erase_strokes.py` paints out small texture strokes. `rig.py` splits each pose into head and body layers using `src/characters/lead-rig.json` (mouth, eyes, neck seam per pose); `cutout.py` removes white backgrounds from character art; `make_placeholder_audio.py` regenerates the stand-in music and SFX. |

Assets live under `public/` so Remotion's `staticFile()` can load them.

## Commands

```
npm i
npm run dev          # open Remotion Studio
npx remotion render Intro working/intro/renders/intro.mp4
# subtitles as a separate transparent layer + .srt, for your video editor
npx remotion render IntroCaptions working/intro/renders/subtitles.mov --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --image-format=png
python3 tools/make_srt.py working/intro/timeline.ts scripts/intro.srt
```

### Delivering a reel as editing layers (default for every reel)

Each reel is handed over as separate layers, all full length from 0:00, in `working/<reel>/renders/layers-vN/`:
`01-video-clean.mp4` (no subtitles), `02-voice.wav`, `02-voice-lines/` (one WAV per voice line), `02-sfx.wav`, `02-bgm.wav`,
`03-subtitles.mov` (transparent ProRes 4444) and `03-subtitles.srt`, plus a short `README.txt`.
The reel component takes a `stem` prop (`mix` | `voice` | `sfx` | `music` | `none`) to render one audio layer. Example for Water Breathing:

```
D=working/water-breathing/renders/layers-v10
npx remotion render WaterBreathing $D/01-video-clean.mp4 --props='{"showCaptions":false,"stem":"mix"}'
npx remotion render WaterBreathing $D/02-voice.wav --codec=wav --props='{"showCaptions":false,"stem":"voice"}'   # also sfx, music (-> 02-bgm.wav)
npx remotion render WaterBreathingCaptions $D/03-subtitles.mov --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --image-format=png
python3 tools/make_srt.py working/water-breathing/timeline.ts $D/03-subtitles.srt
python3 tools/split_voice_lines.py working/water-breathing/timeline.ts $D/02-voice.wav $D/02-voice-lines
python3 tools/cutout.py public/assets/characters/lead/reference/half-new.png \
  --out public/assets/characters/lead/reference/cutout --metrics src/characters/lead-pose-metrics.json
```

## Working locally on Windows

The main working copy lives at `E:\flynsam` on Sam's PC. Reel work there runs as Remote Control sessions and is pushed to GitHub (`main`) at the end of each session.

- Node.js LTS from winget (`C:\Program Files\nodejs`), public npm registry. Install with `npm ci`.
- Python tools run from a local venv: `.venv\Scripts\python.exe tools\make_srt.py ...` (use that instead of `python3`). Set it up with `python -m venv .venv` then `.venv\Scripts\python.exe -m pip install pillow scipy numpy`.
- The C: drive is nearly full, so point temp files at E: before heavy work: `$env:TEMP='E:\tmp'; $env:TMP='E:\tmp'; $env:PIP_CACHE_DIR='E:\cache\pip'`.
- `tools/build_lead.sh` needs Git Bash (`bash tools/build_lead.sh`, after editing `python3` to the venv path or aliasing it). `tools/espeak_tts.py` needs eSpeak NG installed; it is not installed here yet.

When adding a pose for Sam: drop the white-background PNG in `reference/` (name it `half-<emotion>.png`), add it to `LEAD_EMOTIONS` in `src/characters/lead.ts` and its landmarks to `src/characters/lead-rig.json`, then run `bash tools/build_lead.sh`.

## Characters

- `lead`: Sam, with a red panda sidekick on her shoulder. Design is **not final**. Animations use the half-body (waist up) framing.
- `spider`: recurring pest, drawn in code (`src/characters/Spider.tsx`).
