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
| `tools/` | `rig.py` splits each pose into head and body layers using `src/characters/lead-rig.json` (mouth, eyes, neck seam per pose); `cutout.py` removes white backgrounds from character art; `make_placeholder_audio.py` regenerates the stand-in music and SFX. |

Assets live under `public/` so Remotion's `staticFile()` can load them.

## Commands

```
npm i
npm run dev          # open Remotion Studio
npx remotion render Intro working/intro/renders/intro-preview.mp4
python3 tools/cutout.py public/assets/characters/lead/reference/half-new.png \
  --out public/assets/characters/lead/reference/cutout --metrics src/characters/lead-pose-metrics.json
```

When adding a pose for Sam: drop the white-background PNG in `reference/` (name it `half-<emotion>.png`), run `cutout.py` with `--metrics` as above (this records where the headband is, so the head stays in the same spot across poses), then add it to `LEAD_EMOTIONS` in `src/characters/lead.ts`, add its landmarks to `src/characters/lead-rig.json`, and run `python3 tools/rig.py`.

## Characters

- `lead`: Sam, with a red panda sidekick on her shoulder. Design is **not final**. Animations use the half-body (waist up) framing.
- `spider`: recurring pest, drawn in code (`src/characters/Spider.tsx`).
