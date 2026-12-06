# Working

The reel currently in production lives here, one folder per reel (for example `intro/`).

- `Reel.tsx` and any scene files: the Remotion code for this reel.
- `renders/`: temporary preview renders. Ignored by Git, so nothing large gets synced.

Render a preview: `npx remotion render Intro working/intro/renders/preview.mp4`

Deliver a finished reel as layers (clean video, voice, BGM, SFX, subtitles): `.venv\Scripts\python.exe tools/export_layers.py <reel> <Composition> vN`. See the main README.
