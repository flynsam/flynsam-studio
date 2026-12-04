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
| `tools/` | Helper scripts (asset slicing and so on). |

Assets live under `public/` so Remotion's `staticFile()` can load them.

## Commands

```
npm i
npm run dev          # open Remotion Studio
npx remotion render CharacterSheet working/intro/renders/sheet.mp4
```

## Characters

- `lead`: main character with a red panda companion on her shoulder. Design is **not final**. Animations use the half-body (waist up) framing.
