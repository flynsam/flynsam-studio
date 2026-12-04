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
python3 tools/cutout.py public/assets/characters/lead/reference/half-new.png \
  --out public/assets/characters/lead/reference/cutout --metrics src/characters/lead-pose-metrics.json
```

When adding a pose for Sam: drop the white-background PNG in `reference/` (name it `half-<emotion>.png`), add it to `LEAD_EMOTIONS` in `src/characters/lead.ts` and its landmarks to `src/characters/lead-rig.json`, then run `bash tools/build_lead.sh`.

## Characters

- `lead`: Sam, with a red panda sidekick on her shoulder. Design is **not final**. Animations use the half-body (waist up) framing.
- `spider`: recurring pest, drawn in code (`src/characters/Spider.tsx`).
