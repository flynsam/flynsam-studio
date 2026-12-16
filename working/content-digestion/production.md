# Content Digestion: production file

## A. Overview

| | |
|---|---|
| Title | Content Digestion |
| Concept | Goat, cow and horse eat the same grass yet each drops something different. You binge podcasts, books and motivational reels (you're watching one right now) and nothing changes. Punchline: "Content problem kaadu... ni digestion ye problem." |
| Platform | Instagram Reels, YouTube Shorts |
| Aspect | 9:16, 1080x1920, 30 fps |
| Target duration | about 22.5 s on script timing; re-timed to Sam's recording |
| Art direction | Flat 2D vector, clean warm-brown outlines. Setup in a pastel meadow with three chibi farm animals; the turn and punchline in Sam's pink room. Droppings are tiny cute icons with labels, never gross. |
| Tone | Deadpan "fun fact" setup, friendly roast at the end |
| Language | Tenglish (Telugu in Roman script), Sam records. Assumed until Sam says otherwise: **English subtitles only**, Whisper language Telugu with a manual check. |
| Script | `scripts/content-digestion.md`, **option B, approved** 2026-12-14 |
| Composition | `ContentDigestion` and `ContentDigestionCaptions` (code in `working/content-digestion/`) |
| Status | Rev 3: re-timed to Sam's recording (36.0 s). Preview v4 and layers-v2 ready for Sam's review. |

## B/C. Characters and assets

**Characters**
- `lead`: Sam with the red panda on the left shoulder (viewer's right). Still art: **no mouth movement** (Sam, 2026-12-14, after preview v1) and no blinks; motion comes from the camera, body bounce, props and effects. Existing poses used: `surprised` (03), `focusStrain` (04a), `pointSmile` (04b), `blank` (05), `smug` (06). **No new poses needed.**
- `spider`: not used.

**New shared assets to draw in code** (cute, round, pastel, warm-brown outline, reusable by later reels)
- `src/backgrounds/Meadow.tsx`: pastel meadow, soft green hills, a fence, a few clouds, a little barn far back.
- `src/characters/FarmAnimals.tsx`: chibi `Goat`, `Cow`, `Horse`, side-on, big heads, dot eyes, chewing cycle (jaw bob) and a hop-in.
- `src/props/GrassPile.tsx`: one round tuft pile the three share; shrinks a little as they eat.
- `src/props/Droppings.tsx`: `Pellets` (five tiny round beads), `Patty` (flat swirl disc), `Muffin` (a round lump with a little sparkle, cute rather than gross). Each drops with a squash and bounce.
- `src/props/ContentIcons.tsx`: chibi headphones with a "PODCAST" waveform, a book stack, a phone playing a reel.
- `src/effects/ReelFrame.tsx`: phone-screen overlay of a generic reel UI (heart, comment, share, progress bar; no real app branding).

**Existing shared assets:** `Room`, `LeadRig`, `TimeTag` (labels), `FocusMeter` (meters), `Sparkles`, `Impact`, `SpeedLines`.

## Shot list

**Rev 3 (2026-12-16), on Sam's recording.** Sam's wording changed from the script, so the shots follow what was said (times in `timeline.ts`):

| Shot | Time | What is said | Picture |
|---|---|---|---|
| 01 | 0.0 to 6.75 | "Ree, ni kosam. Oka goat, oka cow, oka horse... moodu same grass tintayi." | Empty meadow with a FOR YOU tag on the opener, then the animals hop in on their names, graze, SAME GRASS tag. |
| 02 | 6.75 to 13.45 | "Kaani goat emo pellets chestadi, cow emo patties chestadi, horse emo muffins chestadi." | Camera visits goat, cow, horse; each output drops on its word; horse looks at camera before the muffin. |
| 03 | 13.45 to 16.05 | "Enduku? Grass okate kada?" | Pink room, Sam shrugs, grass sum and "?". |
| 03b | 16.05 to 17.95 | "Inko example ivvana?" (new) | Sam `pointSmile`, EXAMPLE #2 tag. |
| 04 | 17.95 to 24.3 | "Chala mandi rojantha koochuni podcasts vintaru, books chaduvutaru, motivational reels choostaru." | Binge: icons land on their words, CONTENT meter fills. |
| 05 | 24.3 to 28.75 | "Kaani chala takkuva mandi life maarutundi." "Yup." (new) | Deadpan Sam, LIFE meter at 0 on "life", crickets, small punch-in on "Yup." |
| 06 | 28.75 to 36.0 | "Content problem kaadu... ni digestion e problem." | Smug close-up, vine boom on "digestion"; "And yes, you are all cows." as on-screen text only (not recorded) with three cows popping up. |

The "...ippudu ee reel kooda choostunnav" meta line was not recorded, so shot 04b (the reel-screen gag) is gone; `ReelFrame` stays in the shared library.

### Script-timing shot list (rev 2, superseded)

Times are script targets; they move to the real recording before animation.

| Shot | Time | Dur | Line | Description |
|---|---|---|---|---|
| 01 | 0.0 to 3.0 | 3.0 | 1 | **Hook, same grass.** Wide of the pastel meadow, one grass pile centre. On "Goat", "cow", "horse" each animal hops in (goat left, cow centre-back, horse right) with a squash. On "same grass" all three dip and chew in sync; a **SAME GRASS** tag pops above the pile. Slow push-in. |
| 02 | 3.0 to 7.6 | 4.6 | 2 | **Three outputs.** Camera pans left to right across the three, a little punch-in on each. Goat: pellets drop behind it, **PELLETS** tag. Cow: patty plops, **PATTIES** tag. Horse: half-beat hold on "Horse...", the horse looks at camera, then the muffin drops with a sparkle, **MUFFINS** tag. Ends on a wide with all three outputs in a row. |
| 03 | 7.6 to 9.8 | 2.2 | 3 | **Why?** Cut to Sam in the pink room, `surprised` shrug, medium. Above Sam a small sum: three grass icons with "=" between them, then an arrow to pellets, patty and muffin, and a big "?" that pops on "okate kada". |
| 04a | 9.8 to 13.8 | 4.0 | 4 (first half) | **The binge.** Sam in `focusStrain`, absorbing hard. The content icons fly in from the edges and stack beside Sam on each item: headphones on "podcasts", book stack on "books", phone with a reel on "reels". A **CONTENT INTAKE** meter (FocusMeter) fills up with each one. Quickening push-in. |
| 04b | 13.8 to 15.5 | 1.7 | 4 (meta line) | **You're watching one now.** Snap cut: a reel UI frame (ReelFrame) wraps the whole picture so the reel itself is a reel; Sam in `pointSmile` points at camera. Hearts float up. |
| 05 | 15.5 to 18.2 | 2.7 | 5 | **Nothing changed.** ReelFrame gone. Sam `blank`, deadpan. The CONTENT INTAKE meter sits at 100%; beside it a **LIFE PROGRESS** meter at 0%, blinking. Still camera. |
| 06 | 18.2 to 22.5 | 4.3 | 6 | **Punchline.** Medium close-up on Sam `smug` (zoom about the Sam/panda midpoint so the panda's ears stay in frame). "Content problem kaadu..." then a beat of silence, then a punch-in on "digestion". Rev 2: Sam adds "And yes, you are all cows."; on it three cows pop up along the bottom edge, chewing, and nod. Hold about 1 s for the loop. |

## AV script

| Shot | AUDIO | VISUAL |
|---|---|---|
| 01 | Sam: "Goat, cow, horse... moodu same grass e tintayi." Light, bouncy BGM starts. A pop on each animal, munching. | Meadow, three animals hop in, chew in sync, SAME GRASS tag. |
| 02 | Sam: "Kaani goat pellets vesthundi. Cow patties vesthundi. Horse... muffins vesthundi." A small plop per dropping; silence on "Horse..."; a sparkle on the muffin. | Pan across, each output drops with a label; horse looks at camera. |
| 03 | Sam: "Enduku? Grass okate kada?" Short "huh?" sting on the "?". | Sam shrugs, the grass = grass = grass sum, "?" pops. |
| 04a | Sam: "Mari nuvvu rojantha podcasts vintunnav, books chaduvuthunnav, motivational reels choosthunnav..." A pop per icon, meter fill ticks, BGM builds. | Content icons stack, intake meter fills, push-in. |
| 04b | Sam: "...ippudu ee reel kooda choostunnav." Record-scratch-style stop, then a notification ping. | Reel UI frame around everything, Sam points at camera, hearts. |
| 05 | Sam: "Inka life lo emi maaraledu ante..." BGM drops out. Crickets, quiet. | Deadpan Sam; intake 100%, life progress 0% blinking. |
| 06 | Sam: "Content problem kaadu..." silence "...ni digestion ye problem." Big comedy hit on "digestion", then a little chew sound and BGM tail for the loop. | Close-up smug Sam, punch-in on "digestion", animals pop up chewing and nod. |

Exact SFX IDs come in stage 3, from the shared library only.

## D. Continuity

- **Meadow layout (01, 02, 06 tag):** goat left, cow centre-back, horse right, all facing the pile in the middle. Each animal's dropping lands behind it, so the outputs read left to right as pellets, patty, muffin. The sum in 03 and the pop-up in 06 keep the same left-to-right order.
- **Sam:** centred in the pink room in 03 to 06, head anchored at the same spot so pose swaps don't jump. Closer framings scale about a point between Sam and the panda so the panda stays in frame.
- **Panda:** always on Sam's left shoulder (viewer's right), part of the pose art. Content icons stack on the viewer's left so they never cover the panda.
- **Meters:** CONTENT INTAKE sits on the viewer's left, below the icon stack; LIFE PROGRESS appears beside it in 05. Same style as the shared FocusMeter.
- **Subtitles** at the **top** of the frame (Sam's standing preference). Tags and the sum sit below the subtitle area.
- **Shot endings and openings:** 01 ends pushed in on the meadow; 02 opens there. 02 ends wide with all three outputs. 03 opens fresh in the room. 04a ends pushed in; 04b keeps that framing inside the reel frame. 05 opens back at the normal medium with the icons still stacked. 06 ends on the smug close-up with the animals along the bottom, which loops back to the meadow.

## E. Audio cue sheet

Times are reel seconds on the script timing (re-timed to Sam's recording before animation). Volume relative (voice = 1.0). All SFX from the shared library (`special`, `meme`). I can't listen, so levels need Sam's ears; the source of truth becomes `timeline.ts` (`sfx`, `music`) once the reel is built.

**Voice:** Sam's recording, Tenglish, one take or line by line. Natural voice, no pitch shift; clean chain from `working/intro-remake/voice/cut.py` (noise reduction, EQ, gate, 2:1 compression, -16 LUFS). Keep the pause after "Horse..." and after "Content problem kaadu..." as real room tone. Whisper: Telugu, with a manual check of the line times.

**Music:** `bouncy-happy-groove-118bpm-2m40s` (Sam's, bouncy and happy) from 0.0 at 0.08, ducked to 0.05 under lines 2 to 4, out by 15.5 (fade 0.4 s) so lines 5 and the punchline land dry, then back in at 21.0 at 0.08 for the loop tail. Alternative if it feels too busy: `playful-pluck-intro-83bpm-14s` (playful, cheeky) looped.

| Cue | Shot | Sound | Start | Dur | Vol | FG/BG | Sync and notes |
|---|---|---|---|---|---|---|---|
| S01 | 01 | `meme/cartoon-pop` | 0.35 | 0.77 | 0.35 | FG | Goat hops in, on "Goat" |
| S02 | 01 | `meme/cartoon-pop` | 0.85 | 0.77 | 0.35 | FG | Cow hops in, on "cow" |
| S03 | 01 | `meme/cartoon-pop` | 1.35 | 0.77 | 0.35 | FG | Horse hops in, on "horse" |
| S04 | 01 | `meme/cartoon-chomp` x3 | 2.30, 2.60, 2.90 | 0.34 | 0.3 | BG | All three chew in sync on "same grass" |
| S05 | 01 | `special/pop` | 2.45 | 0.5 (cut) | 0.3 | FG | SAME GRASS tag pops |
| S06 | 02 | `meme/camera-whoosh-01` | 3.0 | 1.1 | 0.25 | BG | Pan to the goat |
| S07 | 02 | `special/j-pop` | 3.9 | 0.71 | 0.35 | FG | Pellets drop |
| S08 | 02 | `meme/icky-squish` | 5.1 | 0.66 | 0.3 | FG | Patty plops (kept low, cute not gross) |
| S09 | 02 | silence | 6.0 to 6.6 | | | | Hold on "Horse...", horse looks at camera, BGM dips to 0.03 |
| S10 | 02 | `special/drop-impact` | 6.7 | 0.47 | 0.35 | FG | Muffin lands |
| S11 | 02 | `special/anime-shine-2` | 6.75 | 1.2 (cut, fade 0.3) | 0.3 | FG | Muffin sparkle, MUFFINS tag |
| S12 | 03 | `meme/camera-whoosh-01` | 7.55 | 1.1 | 0.25 | BG | Cut to the pink room |
| S13 | 03 | `meme/comical-question-mark` | 9.2 | 0.67 | 0.4 | FG | "?" pops on "okate kada" |
| S14 | 04a | `special/plus-point` | 10.9 | 0.47 | 0.3 | FG | Headphones land, on "podcasts" |
| S15 | 04a | `special/plus-point-3` | 11.9 | 0.5 | 0.3 | FG | Books land, on "books" |
| S16 | 04a | `special/plus-point-2` | 13.0 | 0.97 | 0.3 | FG | Phone lands, on "reels"; intake meter tops up |
| S17 | 04b | `meme/record-scratch-stop` | 13.8 | 0.79 | 0.4 | FG | Snap cut to the reel frame |
| S18 | 04b | `special/game-menu-select` | 14.3 | 0.6 (cut) | 0.25 | FG | Like/heart ping as hearts float up |
| S19 | 05 | `meme/crickets` | 15.6 | 2.6 (fade out 0.5) | 0.25 | BG | Nothing changed, BGM out |
| S20 | 05 | `special/plus-point-3` | 16.6 | 0.5 | 0.15 | FG | LIFE PROGRESS 0% blink (one soft tick) |
| S21 | 06 | silence | 19.6 to 20.2 | | | | Pause after "Content problem kaadu..." |
| S22 | 06 | `meme/vine-boom` | 20.55 | 1.5 (cut, fade 0.5) | 0.55 | FG | Hit on "digestion", with the punch-in |
| S23 | 06 | `meme/cartoon-pop` | 21.6 | 0.77 | 0.3 | FG | Animals pop up along the bottom |
| S24 | 06 | `meme/cartoon-chomp` x2 | 21.9, 22.2 | 0.34 | 0.25 | BG | Animals chew and nod, into the loop |

Rules for this reel: SFX never sit on top of a spoken word except the vine boom, which hits right after "digestion" starts; the two silences (S09, S21) are part of the timing.


## F. Shot tracker

| Shot | Script | Direction | Audio | Animation | Approval |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | "here is the voice for content digestion reel. script is changes a bit adjust and animate according to voice." | all | Voice cleaned and cut (`voice/cut.py`, raw.mp3 → voice-cut-v1.wav, 44.3 s → 32.3 s: only the 3 s pause after "muffins", the 2 s pause before "Inko example" and the 1.5 s before "Yup" were tightened). Subtitles follow the recording. New beats for "Ree, ni kosam" (FOR YOU tag), "Inko example ivvana?" (shot 03b) and "Yup." (punch-in). Meta reel shot dropped (line not said). Cows line kept as text only. Reel 24.5 s to 36.0 s. Preview v4, layers-v2. |
| 01 | Approved | Approved | Approved | Ready for Review | Pending |
| 02 | Approved | Approved | Approved | Ready for Review | Pending |
| 03 | Approved | Approved | Approved | Ready for Review | Pending |
| 04a | Approved | Approved | Approved | Ready for Review | Pending |
| 04b | Approved | Approved | Approved | Ready for Review | Pending |
| 05 | Approved | Approved | Approved | Ready for Review | Pending |
| 06 | Approved | Approved | Approved | Ready for Review | Pending |

## G. Revision log

| Date | Sam asked | Shot | Change |
| --- | --- | --- | --- |
| 2026-12-14 | "make the renders for layers and renders for this before pushing" | all | Exported provisional layers-v1 (clean video, voice (silent, no recording yet), BGM, SFX, English subtitles .mov + .srt) and a full-size preview v3. Pushed to main. |
| 2026-12-14 | "change its not the content to its not the grass and add at the end after its your digestion and yes you are all cows" | 06 | English subtitle for "Content problem kaadu..." now "It's not the grass..." (spoken Tenglish unchanged). New closing line 7, "And yes, you are all cows." (21.7 to 23.4). My call: on that line three cows pop up chewing instead of goat, cow and horse. Reel 23.0 s to 24.5 s; music tail and end chomps moved. Preview v3. |
| 2026-12-14 | "no mouth movement" | 03 to 06 | Talking mouth removed; Sam is still art with each pose's own drawn mouth. Preview v2. |
| 2026-12-14 | "yes" (sound approved) | all | Built all 7 shots on script timing with the new shared assets (`Meadow`, `FarmAnimals`, `GrassPile`, `Droppings`, `ContentIcons`, `ReelFrame`). Talking mouth with a smile base. My calls: meter labels shortened to CONTENT and LIFE so they fit; the sum in 03 is grass = grass = grass → "?". Preview v1. |
| 2026-12-14 | "yess" (direction approved) | all | Stage 3 audio cue sheet, voice plan and music written. |
| 2026-12-14 | "Run the full pipeline with B script" | all | Script B approved; stage 2 shot list, AV script, continuity and new asset list written. |
| 2026-12-14 | New reel from Sam's script, small changes allowed | all | Script draft v1 with options A, B, C |
