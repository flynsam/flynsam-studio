# flynsam studio: notes for Claude

Short 2D animated reels (30 s to 2 min) for Sam's channel, built in code with React + Remotion. The details of every command and folder are in `README.md`; this file holds the rules to follow on every reel.

## How reels are made

- **Everything is animated in code** with Remotion (`remotion` 4.x, React 19, TypeScript). Do not swap in generic AI image or video generation for shots. Art comes from the character assets in `public/assets/`, props and backgrounds drawn as React components (`src/props`, `src/backgrounds`) and effects in `src/effects`.
- **Format:** vertical 9:16, 1080x1920 at 30 fps by default (`src/lib/formats.ts`). Use `LANDSCAPE` only when Sam asks for it.
- **Look:** flat 2D, half-body (waist-up) framing for Sam. The home background is Sam's room with the pastel pink wall (`src/backgrounds/Room.tsx`); keep the pink palette unless the script calls for a different place.
- **One folder per reel:** script in `scripts/<reel>.md`, code and `timeline.ts` in `working/<reel>/`, temporary output in `working/<reel>/renders/` (git-ignored, never commit renders).
- Show Sam work in progress as small previews (720p or a short clip), and version every render (`v1`, `v2`, ...).

## Characters stay consistent

Characters are shared assets and must look the same in every reel.

- `lead` (Sam, with the red panda on her shoulder): poses live in `public/assets/characters/lead/`, rigged via `src/characters/lead.ts` and `lead-rig.json`. The design is not final; `reference/` is draft art, `finalised/` is approved art. To add a pose, follow "When adding a pose for Sam" in the README and run `bash tools/build_lead.sh`.
- `spider`: the recurring pest, drawn in code in `src/characters/Spider.tsx`.
- Each character's palette, traits and emotion map are in its `character.json`. Never redraw a character from scratch inside a reel; reuse the shared component or art, and add new poses to the shared folder so later reels get them too.
- Keep recorded voices as they are (no pitch shifting) unless Sam asks.

## Scripts and language

- Sam speaks Telugu. Scripts are written in Telugu in Roman script (Tenglish).
- Subtitles are in **English**: natural and punchy, not word for word, timed to each spoken line. In `timeline.ts` every line carries `text` (Tenglish) and `en` (English).
- In-picture text such as speech bubbles shows the English big and the Tenglish small.

## Delivery: clean video plus exactly four layers

Every reel is handed over in `working/<reel>/renders/layers-vN/`, all full length from 0:00:

| File | Layer |
| --- | --- |
| `01-video-clean.mp4` | Picture only: no subtitles, no sound |
| `02-voice.wav` | All voice lines on one track |
| `03-bgm.wav` | Background music |
| `04-sfx.wav` | Sound effects |
| `05-subtitles.mov` + `05-subtitles.srt` | English subtitles, transparent ProRes 4444, plus the .srt |

Optional extra: `05-subtitles-te.mov/.srt` (Tenglish). One command does it all:

```
.venv\Scripts\python.exe tools/export_layers.py <reel-folder> <Composition> vN --subs en,te
```

The reel component takes `LayerProps` from `src/lib/layers.ts` and plays each sound only when `plays(stem, kind)` is true, and there is a `<Composition>Captions` composition that draws only the subtitles.

- **No baked end cards, disclaimers or watermarks.** Sam adds them in the video editor.
- Per-line voice files are not part of the delivery.

## Sound effects

New reels use only the shared library made from Sam's uploaded packs (`special`: 77 anime and cinematic hits; `meme`: 174 meme and cartoon sounds), in `public/assets/audio/sfx-library/`:

```tsx
import { sfx } from "../../src/lib/sfx-library";
<Audio src={sfx("meme/vine-boom")} />
```

IDs are type-checked; `catalog.json` lists the original file names. Add packs with `tools/import_sfx.py`. The old code-generated sounds in `audio/sfx/` are only for the Intro and Water Breathing reels.

## Working on Sam's PC (E:\flynsam)

Work happens locally in `E:\flynsam` (clone of github.com/flynsam/flynsam-studio) and is pushed to GitHub at the end of each session.

- Node.js LTS, public npm registry (no mirror). `npm ci`, then `npm run dev` for Remotion Studio, `npm run lint` before committing code.
- Python tools run from the venv: `.venv\Scripts\python.exe tools\...`, not `python3`.
- The C: drive is full. Before installs or renders set `$env:TEMP='E:\tmp'; $env:TMP='E:\tmp'; $env:PIP_CACHE_DIR='E:\cache\pip'`.
- Large files: uploads to the project library fail around 17 MB, so share small previews and give local paths for big renders.
- Never commit renders, `.venv`, `node_modules`, `out` or secrets.
