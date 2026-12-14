# flynsam studio

2D animated reels (30 s to 2 min) built with React and Remotion. Characters are shared assets and must look the same in every reel.

## Layout

| Path | What lives there |
| --- | --- |
| `public/assets/characters/<id>/reference/` | Reference and draft art. Inspiration only. |
| `public/assets/characters/<id>/finalised/` | Approved art used in published reels. |
| `public/assets/characters/<id>/character.json` | Character spec: palette, traits, emotion map. |
| `public/assets/audio/sfx-library/<pack>/` | **The shared SFX library** (Special SFX and Meme SFX packs). Every new reel takes its sound effects from here; see "Sound effects" below. |
| `public/assets/audio/music/` | **The shared BGM library**: Sam's tracks plus the old stand-in loops. `README.md` there lists each track's mood, tempo, key and length (`catalog.json` has the same for tools). |
| `public/assets/backgrounds`, `props`, `audio/{sfx,voice}`, `fonts` | Other shared assets. `audio/sfx/` holds the older code-generated SFX, kept only for the Intro and Water Breathing reels. |
| `scripts/` | Reel scripts, one Markdown file per reel. |
| `working/<reel>/` | Code for the reel in production, plus `renders/` for temporary output (not synced). |
| `src/` | Shared code: compositions, character helpers, formats. |
| `tools/` | `build_lead.sh` rebuilds all of Sam's derived art (cut-outs, sleeve clean-up, rig layers). `make_srt.py` writes subtitles from a reel's timeline. `erase_strokes.py` paints out small texture strokes. `rig.py` splits each pose into head and body layers using `src/characters/lead-rig.json` (mouth, eyes, neck seam per pose); `cutout.py` removes white backgrounds from character art; `make_placeholder_audio.py` regenerates the stand-in music and old SFX. `import_sfx.py` adds an SFX pack (zip) to the library. `export_layers.py` renders a reel's delivery layers. |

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

Every reel is handed over as a clean video plus **exactly four layers**, all full length from 0:00, in `working/<reel>/renders/layers-vN/`:

| File | Layer |
| --- | --- |
| `01-video-clean.mp4` | The picture: no subtitles, no sound. |
| `02-voice.wav` | Voice: every line on one track. |
| `03-bgm.wav` | Background music. |
| `04-sfx.wav` | Sound effects. |
| `05-subtitles.mov` + `05-subtitles.srt` | Subtitles: transparent ProRes 4444, plus the same text as .srt. |

One command renders all of it (about 2 minutes for a 24 s reel):

```
.venv\Scripts\python.exe tools/export_layers.py water-breathing WaterBreathing v11
```

For this to work, a reel needs:
- a component that takes `LayerProps` from `src/lib/layers.ts` (`showCaptions` and `stem`: `mix` | `voice` | `sfx` | `music` | `none`) and plays each sound only when `plays(stem, kind)` is true;
- a `<Composition>Captions` composition that draws only the subtitles;
- `working/<reel>/timeline.ts` with the `lines` table (used for the .srt).

**Subtitle language:** Sam speaks Telugu, subtitles are English so more people can follow. Give each line an `en` field next to `text` in `timeline.ts`, give the captions composition a `lang` prop, and export with `--subs en,te`: English becomes the subtitle layer and Tenglish comes as an optional extra `05-subtitles-te.mov/.srt`.

Per-line voice files are no longer part of the delivery. `tools/split_voice_lines.py` still works if one reel needs them.

### Sound effects

New reels use the shared library only, not code-generated sounds:

```tsx
import { sfx } from "../../src/lib/sfx-library";
<Audio src={sfx("meme/vine-boom")} />
```

IDs are `<pack>/<name>` and are type-checked; `public/assets/audio/sfx-library/catalog.json` lists every sound with its original file name. Packs: `special` (77 anime and cinematic hits, whooshes, risers, shines) and `meme` (174 meme and cartoon sounds). To add a pack:

```
.venv\Scripts\python.exe -I tools/import_sfx.py newpack="path/to/New Pack.zip"
```

Other one-off commands:

```
python3 tools/cutout.py public/assets/characters/lead/reference/half-new.png   --out public/assets/characters/lead/reference/cutout --metrics src/characters/lead-pose-metrics.json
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
- New pose `blank` (half-blank-stare): empty eyes, slack mouth, one palm forward (holding a fridge door). Used in Fridge Secrets.
- New poses from Work Focus: `focusStrain` (half-focus-strain: fingers on temples, eyes squeezed, panda copies), `singing` (half-singing: singing into a pen, panda dancing, two music notes baked in) and `dozing` (half-dozing: head drooping, drool, panda poking her cheek). The singing pose's headband metric ignores the baked notes (measured on the left 78% of the image); re-running `cutout.py` on it overwrites that, so fix it again if you rebuild.
- New poses from Same Timeline: `breathing` (half-breathing: eyes closed, hands on chest, panda meditating) and `slapped` (half-slapped: spiral eyes, paw print on the cheek, panda smug with its paw raised).
- New poses from The Awkward Reveal: `laughPoint` (half-laugh-point: laughing hard, pointing to the viewer's left, panda curious), `frozenLaugh` (half-frozen-laugh: laugh frozen, shock lines, sweat drop), `awkwardSmile` (half-awkward-smile: tiny forced smile, panda side-eyes her) and `sneakAway` (half-sneak-away: side view facing right, hugging her burgundy phone; keep it still, no head tilt).
- Panda-only art (`pandaPose()` in `src/characters/lead.ts`): `deadpan` (panda-deadpan) and `uhOh` (panda-uh-oh), the panda alone with a cream belly, paws up as if still holding Sam's shoulder. Cut out without `--metrics` (no headband).
- `spider`: recurring pest, drawn in code (`src/characters/Spider.tsx`).
