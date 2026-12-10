# Work Focus: production file

## A. Overview

| | |
|---|---|
| Title | Work Focus |
| Concept | Sam sits down to work and loses focus within four seconds. "Work" turns into a song, the song turns into "na na na", and the rest of the reel is Sam chanting "focus" at themself, which gets weaker every time. |
| Platform | Instagram Reels, YouTube Shorts |
| Aspect | 9:16, 1080x1920, 30 fps |
| Duration | 27.3 s |
| Art direction | Flat 2D vector, clean outlines, Sam's half-body art, pink room |
| Tone | Confident promise, instant collapse, stubborn but weak recovery |
| Language | **English** (spoken and subtitles). No Tenglish layer for this reel. |
| Script | `scripts/work-focus.md` (v1, **approved** 2026-12-10) |
| Voice | `public/assets/audio/voice/work-focus/voice-cut-v1.wav` (28.3 s): `raw.mp3` cut at 28.3 s with a 0.4 s fade, nothing else touched. Speech ends about 26.3 s. |
| Status | All shots built in one go (Sam, 2026-12-10). Revision 3 (Sam's three new poses swapped in): preview v5 and layers-v4 rendered 2026-12-10, approved and merged to main 2026-12-10. Revision 6 (Sam, 2026-12-11): laptop moved left at an angle, subtitles at the top, end shot matches the slump; laptop redrawn in three-quarter view facing Sam (rev 8); preview v10 and layers-v9 rendered; Sam: "done" (approved), waiting for "push it" to merge, waiting for Sam's OK to push, waiting for Sam's notes. |

## B/C. Characters and assets

**Characters**
- `lead`: Sam + red panda on their left shoulder (viewer's right). Poses: `determined` (01, 04 opening, 05 wake-up), `singing` (02), `annoyed` (03), `focusStrain` (04 from the first "focus"), `dozing` (05), `blank` (06, 07). **New shared poses added by this reel (Sam's art, 2026-12-10):** `focusStrain`, `singing`, `dozing` (`half-focus-strain`, `half-singing`, `half-dozing`).
- `spider`: not used (the optional button was cut in revision 1).
- **Panda note:** the panda is part of each pose's art, so it moves with Sam and can't dance on its own. The "panda keeps vibing" idea from the script would need new panda art, so the music notes do that job instead (shot 03).

**New shared assets (drawn in code, added to the shared folders so later reels can reuse them)**
- `src/props/Laptop.tsx`: a cute, chibi laptop seen from behind at the bottom of frame, pastel lilac with a sticker, soft rounded corners, warm-brown outline to match Sam's line art. Screen glow on Sam's face is optional.
- `src/effects/` `MusicNote`: round, chunky pastel notes that bob on a beat and can "pop".
- `src/effects/` `FocusMeter`: a little battery-style meter labelled FOCUS, top-left, that fills and drains. It's the running visual gag.

**Existing shared assets**: `Room` background, `LeadRig` (still face, no mouth or eye animation per Sam's standing preference), effects `Sparkles`, `AngerMark`, `SpeedLines`, `Impact`.

## Shot list

Times are reel seconds (= raw recording seconds; the reel starts at 0.00 of `raw.mp3`). Line edges come from a 0.1 s loudness map plus Whisper; the animator pins them to frames.

| Shot | Time | Dur | Line | Description |
|---|---|---|---|---|
| 01 | 0.00 to 3.90 | 3.90 | 1 | **Hook, the promise.** Medium shot, Sam centred behind the laptop (bottom of frame), `determined`, straight to camera. FOCUS meter top-left is **full**, with a sparkle. Slow, confident push-in. On "work" (2.6) a little shine on the laptop. |
| 02 | 3.90 to 9.00 | 5.10 | 2, 3 | **"Work, work, work, work... na na na... da da da".** Cut to `pointSmile`. From 4.5 the whole body bounces on the beat of Sam's singing (every syllable burst), music notes pop out of the laptop and float around Sam. Fairy lights blink on the beat, the room gets a warm "party" tint. The FOCUS meter drains fast to nearly empty, flashing red. Camera gently sways side to side. |
| 03 | 9.00 to 11.30 | 2.30 | 4 | **"No, no, no, no."** Hard cut to `annoyed`, lights snap back to normal, anger mark. A quick side-to-side shake of the whole body on each "no". The notes freeze in the air; one last note bobs **one beat too long**, then they all pop. |
| 04 | 11.30 to 19.00 | 7.70 | 5 | **"Let's focus. Focus, focus, focus, focus."** `determined`. Each "focus" (about 11.4, 13.3, 15.5, 17.6) is a punch-in step closer, with a faint speed-line ring and a thin vignette closing in. The FOCUS meter ticks up one block per "focus". By 18.8 we're at a tight medium close-up. |
| 05 | 19.00 to 22.90 | 3.90 | 6 | **Dozing off** (Sam's revision). From 19.2 Sam's eyes close (the `blank` pose with LeadRig's eyelids), head and body droop toward the panda, the room dims to a sleepy blue and "z"s float up. At 20.7 the classic head-jerk: snaps up, eyes half open, then sinks back deeper. On "no, no" (22.06) Sam jolts awake: flash, shake, anger mark, eyes open, `determined`. |
| 06 | 22.90 to 26.45 | 3.55 | 7 | **Punchline, "focus... focus" (quiet).** Cut to `blank`. Slow push to an extreme close-up on the blank face as the "focus"es get quieter. The FOCUS meter flickers and drops to **empty**, a tiny "low battery" blink. Push ends at 1.85x about a point between Sam and the panda. |
| 07 | 26.45 to 28.30 | 1.85 | none | **New ending (rev 2): faceplant.** Snap back out to the wide shot; Sam's eyes shut and their head drops onto the desk behind the laptop (26.78, bonk, laptop jolts, camera shake). Only hair and headband show over the lid, the panda beside it. z's rise. FOCUS meter blinks empty. Hold to 28.3. |

## AV script

| Shot | AUDIO | VISUAL |
|---|---|---|
| 01 | Sam: "All right, let's sit down and work for some time." Light, hopeful BGM starts under the voice. | Determined Sam behind a cute laptop, FOCUS meter full, slow push-in. |
| 02 | Sam sings: "Work, work, work, work... na na na... da da da." BGM gets bouncier, small pops on each note. | Pose swaps to point-smile, body bounces on the beat, music notes everywhere, fairy lights blink, meter drains. |
| 03 | Sam: "No, no, no, no." Music cuts out on the first "no". Record-scratch style hit. | Annoyed, lights snap back, anger mark, notes freeze, one lags, then all pop. |
| 04 | Sam: "Let's focus. Focus, focus, focus, focus." A whoosh or hit on each "focus", no music. | Determined, punch-in on every "focus", vignette closing in, meter ticks up. |
| 05 | Sam's sleepy sound, then "no, no". No music. Dream-bubble swell, a small boing on the head-jerk, a whoosh and a vein-pop on the wake-up. | Eyes close, head droops, z's float, room dims; head-jerk; jolt awake with a flash and anger mark. |
| 06 | Sam, quieter each time: "focus... focus." Then silence. | Blank stare, slow push to extreme close-up, meter drains to empty. |

## D. Continuity

- **Position:** Sam centred, head anchored at the same spot in every shot (`leadPoseBox`, same anchor and headband size), so pose swaps don't jump. All closer framings are camera scales on the same layout, never a re-placed character.
- **Laptop:** always bottom-centre, screen facing Sam, same size in every shot (it scales with the camera). It's in frame in 01 to 05 and drops below frame in 06's close-up.
- **Panda:** always on Sam's left shoulder (viewer's right), part of the pose art.
- **FOCUS meter:** top-left, screen-space (it does **not** scale with the camera). Levels: 01 full → 02 nearly empty → 03 unchanged → 04 +1 block per "focus" (about 60%) → 05 leaks to about 30% → 06 empty.
- **Music notes:** come out of the laptop in 02; in 05 they come from the frame edges (they're "sneaking back").
- **Background:** pink `Room` in every shot. Lighting flat daylight, warm party tint in 02 and a faint return in 05, vignette in 04 to 06.
- **Shot endings and openings:** 01 ends determined; 02 opens on the same framing. 02 to 05 are one continuous medium shot (pose swaps and camera steps only). 05 ends at a tight medium close-up; 06 opens on that framing exactly.

## E. Audio cue sheet

Times are reel seconds; volume relative (voice = 1.0). Source of truth: `timeline.ts` (`sfx`, `music`). Every SFX is from the shared library. I can't listen, so levels need Sam's ears.

**Voice:** `voice-cut-v1.wav` from 0.00, untouched, always foreground.

**Music:** `playful-pluck-intro-83bpm-14s.mp3` (Sam's "doorintro"): 0.00 to 9.12 at 0.14, fills out into its groove at about 6 s, right as the "na na na" starts; **hard stop** under the record scratch on the first "no". Silence under the focus chant, the doze and the zone-out (the relapse music cue was dropped in revision 1).

| Cue | Sound | Start | Vol | Sync |
|---|---|---|---|---|
| S01 | `meme/epic-twinkle` | 0.35 | 0.35 | FOCUS meter full, sparkles |
| S02 | `special/anime-shine` (1.2 s) | 2.55 | 0.3 | Shine on the laptop on "work" |
| S03 | `meme/funny-whoosh` | 3.95 | 0.45 | Cut to the singing pose |
| S04 | `meme/cartoon-pop` | 4.56, 5.24, 5.88, 6.48, 7.47 | 0.25 to 0.3 | Notes popping out of the laptop |
| S05 | `special/flash-item-light-power-zap-down-small` | 7.60 | 0.35 | Meter draining |
| S06 | `meme/record-scratch-stop` | 9.10 | 0.75 | First "no", music stops |
| S07 | `special/anger` (1.5 s) | 9.20 | 0.45 | Anger mark |
| S08 | `meme/surprise-pop` | 11.00 | 0.55 | All the notes pop |
| S09 | `special/hit-impact` | 11.88, 13.34, 15.50, 17.62 | 0.4, 0.5, 0.6, 0.7 | Punch-in on every "focus", growing |
| S10 | `meme/dream-bubble` | 19.50 | 0.3 | Drifting off again |
| S10b | `meme/cartoon-boing` | 20.70 | 0.3 | Head-jerk while dozing |
| S11 | `special/hard-whoosh` + `meme/comical-vein-popping-1` | 22.04, 22.06 | 0.55, 0.7 | Jolt awake on "no, no" |
| S12 | `meme/camera-whoosh-02` | 22.90 | 0.3 | Slow push into the blank stare |
| S13 | `special/energy-electric-pulse-power-down` | 25.90 | 0.5 | Meter dies |

## F. Shot tracker

| Shot | Script | Direction | Audio | Animation | Approval |
|---|---|---|---|---|---|
| 01 | Approved | Approved | Approved | Approved | Approved |
| 02 | Approved | Approved | Approved | Approved | Approved |
| 03 | Approved | Approved | Approved | Approved | Approved |
| 04 | Approved | Approved | Approved | Approved | Approved |
| 05 | Approved | Approved | Approved | Approved | Approved |
| 06 | Approved | Approved | Approved | Approved | Approved |

## G. Revision log

| Date | Asked for | Shot | Change |
|---|---|---|---|
| 2026-12-11 | "The laptop is facing away to the left, face it towards the right; it doesn't look like a laptop in this perspective, redraw it clearly." (screenshot) | all | New shared `LaptopSide` in `src/props/Laptop.tsx`: the chibi laptop in three-quarter view from behind-left, with lid back (stickers), lid edge with a sliver of screen glow, and the keyboard deck reaching right toward Sam, so it reads as a laptop facing her. The CSS perspective wrapper is gone. Notes now pour out of the screen side. Preview v10, layers-v9. |
| 2026-12-11 | "Make the laptop face the character, it is facing to the left side, change it to face the right side." | all | The skew hack is gone: the laptop is now turned in real CSS perspective (`perspective(1400px) rotateY(48deg)` about its base, x 235), so the near (left) edge is taller and the screen faces Sam. `Laptop` lost its `turn` prop. Preview v9, layers-v8. |
| 2026-12-11 | "The character is on the table, so the panda is also a bit lower on the screen for the end shot, for continuity. Move the subtitle to the top. Keep the laptop over to the left side at an angle instead of blocking the character for the whole reel." | all, 07, 08 | Laptop now bottom-left (x 175, 470 wide, turned toward Sam (see rev 7)), desk at 1760; notes now fly out of it. Subtitles sit at the top (330 px down, under the FOCUS meter). Faceplant drop 300 px so Sam's chin lands just above the desk; shot 08 keeps that state, so the panda sits lower with its tail behind the desk, framed from where it really is. Preview v8, layers-v7. |
| 2026-12-11 | "Add a shot at the end zooming in on panda, keep the panda in full shot in center." | 08 (new) | New shot 08, 28.30 to 30.30: cut to the panda from the `dozing` pose, whole and centred, slow push 1.85x to 2.1x; the room has its own soft-focus framing behind it. Cartoon cheat: Sam is drawn undropped in this cutaway so the whole panda clears the desk. SFX: camera whoosh in, crickets under the panda's deadpan. Desk prop widened so it fills wide pushes. Reel now 30.3 s. Preview v7, layers-v6. |
| 2026-12-11 | "Continue the dancing animation till 12 sec (till the focus pose with fingers); for sleeping make my character fall towards left; I don't like the blank face at 24, use something else; zoom out and show more of the room when showing sleeping animation." | 02 to 07 | Shot 02 (singing, bounce, notes, music) now runs 3.9 to 11.86 through "no no no"; shot 03 dropped (zero length), its anger mark and anger SFX removed; record scratch moved to 11.8; notes live 2.6 s each so the frame stays clean. Shot 04 is `focusStrain` from its first frame. Shot 05 pulls out to the full room (1.0x) while dozing and punches back in on the wake-up; droop and the faceplant now fall to screen left. Shot 06 uses `focusStrain` (a last weak try) instead of `blank`; shot 07 faceplants in `dozing`. Shot 02 framed 95 px left so the dancing panda stays in. Preview v6, layers-v5. |
| 2026-12-10 | "Add these and name them accordingly in project for future use too" (three pose images) | 02, 04, 05 | Added to the shared library as `focusStrain`, `singing`, `dozing` (cut-outs, rig layers, landmarks, headband metrics, character.json, README). Shot 02 uses `singing` (framed 1.0x and 60 px left so the dancing panda fits; code notes kept off the panda); shot 04 switches to `focusStrain` on the first "focus"; shot 05 dozes in `dozing` (eyes closed in the art, panda pokes the cheek), so no eyelid trick. Preview v5, layers-v4. |
| 2026-12-10 | "Change the end shot I don't like it; when zoomed make sure panda is visible, panda's ear cuts off." Also asked if new poses (focus, panda disturbing sleep, singing) would be better. | 04 to 07 | Close-ups now zoom about (820, 1050) with max 1.42x (was the face, 1.52x) so the panda's ears stay in frame; shot 06 ends at 1.85x (was 2.35x). New shot 07: faceplant behind the laptop, reel back to 28.3 s (`voice-cut-v1.wav`). Pose prompts written in `new-poses.md`. Preview v4, layers-v3. |
| 2026-12-10 | "No spider at end; after focus show Sam drifting off into sleep before saying no no, and waking up to say focus focus with blank eyes." | 05, 07 | Shot 07 (spider) removed, reel now 27.3 s (`voice-cut-v2.wav`). Shot 05 rebuilt as dozing off (eyes closed with the rig eyelids, droop, head-jerk, z's, dim) and a jolt awake on "no, no"; shot 06 unchanged (blank eyes on "focus"). Relapse notes and music removed. Subtitle for the doze: "Mmm... mmm...". Preview v3, layers-v2. |
| 2026-12-10 | "Build all shots in one go" | all | Shots 01 to 07 built together (no per-shot gate, Sam's call for this reel). Defaults kept: spider button in, still face (no mouth or eye animation). Preview v2, layers-v1. |
| 2026-12-10 | (my change, flagged to Sam) | 05 | The relapse uses the `pointSmile` pose (19.6 to 22.08) instead of `determined`, so the drift reads as happy before "no, no" snaps back. |
| 2026-12-10 | Script approved. No answers to the two open questions, so defaults were taken: 17 to 23 s treated as Sam drifting off again; the tail trimmed to a 1 s hold (voice ends at about 26.3 s, reel at 27.3 s). | all | Shot list written with those defaults. |
