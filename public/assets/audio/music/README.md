# Shared BGM library

Background music any reel can use. Load a track with `staticFile('assets/audio/music/<file>')`. The same list is in `catalog.json` for tools.

File names read `<mood>-<tempo>bpm-<length>`. Tempo, key and loudness were measured with ffmpeg and a numpy analysis, not by ear, so a BPM may be half or double the felt beat. Listen before locking a cue.

## Sam's tracks (added 2026-12-09)

Supplied by Sam. Kept exactly as uploaded (no re-encode, no loudness change).

| File | Length | Tempo | Key | Loudness | Mood and shape | Good for | Sam's original name |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `stinger-punchy-stop-start-129bpm-10s.wav` | 0:10 | ~129 | F major | -18 LUFS | Short punchy hits with gaps between them, then a reverb tail from about 0:08. A sting, not a loop. | Cold open, title card, reveal | `intro.wav` |
| `playful-pluck-intro-83bpm-14s.mp3` | 0:14 | ~83 | C major | -17.5 LUFS | Plucky melody that fills out with a fuller groove at about 0:06. Light and cheeky. | Intro, setup beat | `doorintro.mp3` |
| `bright-bouncy-game-160bpm-37s.mp3` | 0:37 | ~160 | C major | -15 LUFS | Fast, bright and busy, game-jam feel, a short break near the end. | Hype or chaos montage, quick reels | `gamejamdoordashintro.mp3` |
| `chill-warm-mellow-118bpm-50s.mp3` | 0:50 | ~118 (soft pulse) | D major | -11.6 LUFS | Warm, soft, sustained pads with a gentle build, fades out at the end. The calmest track. | Lazy or "time pass" scenes, under dialogue | `Time pass.mp3` |
| `bouncy-happy-groove-118bpm-2m40s.mp3` | 2:40 | ~118 (very steady) | C major | -14.9 LUFS | Steady, bouncy, upbeat groove with short breaks every 20 to 30 s. | Everyday comedy bed under dialogue | `doordaah1.mp3` |
| `driving-minor-groove-123bpm-2m55s.mp3` | 2:55 | ~123 | D minor | -14 LUFS | Driving, slightly tense minor groove with regular breaks. | Scheming, chase, mission, "something's off" | `maindoordash.mp3` |
| `dark-bass-epic-build-152bpm-2m56s.mp3` | 2:56 | ~152 (maybe 76 half-time) | C major | -12.3 LUFS | Bass-heavy and dark; quiet start, builds over the first 40 s, wide dynamics, quiet ending. | Showdown, dramatic build, boss moment | `tower.mp3` |

## Stand-in loops (code-generated)

Made by `tools/make_placeholder_audio.py` for earlier reels.

| File | Used by |
| --- | --- |
| `fight-loop.wav` | Intro |
| `playful-loop.wav` | Intro |
| `spy-vault.wav` | Fridge Secrets |
| `water-battle.wav` | Water Breathing |
