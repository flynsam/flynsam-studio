# Work Focus: production file

## A. Overview

| | |
|---|---|
| Title | Work Focus |
| Concept | Sam sits down to work and loses focus within four seconds. "Work" turns into a song, the song turns into "na na na", and the rest of the reel is Sam chanting "focus" at themself, which gets weaker every time. |
| Platform | Instagram Reels, YouTube Shorts |
| Aspect | 9:16, 1080x1920, 30 fps |
| Duration | about 27.3 s (voice), 28.3 s with the optional spider button |
| Art direction | Flat 2D vector, clean outlines, Sam's half-body art, pink room |
| Tone | Confident promise, instant collapse, stubborn but weak recovery |
| Language | **English** (spoken and subtitles). No Tenglish layer for this reel. |
| Script | `scripts/work-focus.md` (v1, **approved** 2026-12-10) |
| Voice | `public/assets/audio/voice/work-focus/raw.mp3` (31.35 s). Plan: cut the room-tone tail at 27.3 s (Sam's choice: keep a 1 s hold). |
| Status | Stage 2 (scene direction) ready for review |

## B/C. Characters and assets

**Characters**
- `lead`: Sam + red panda on their left shoulder (viewer's right). Existing poses only: `determined`, `pointSmile`, `annoyed`, `blank`. No new poses.
- `spider` (optional button only, shot 07).
- **Panda note:** the panda is part of each pose's art, so it moves with Sam and can't dance on its own. The "panda keeps vibing" idea from the script would need new panda art, so the music notes do that job instead (shot 03).

**New shared assets (drawn in code, added to the shared folders so later reels can reuse them)**
- `src/props/Laptop.tsx`: a cute, chibi laptop seen from behind at the bottom of frame, pastel lilac with a sticker, soft rounded corners, warm-brown outline to match Sam's line art. Screen glow on Sam's face is optional.
- `src/effects/` `MusicNote`: round, chunky pastel notes that bob on a beat and can "pop".
- `src/effects/` `FocusMeter`: a little battery-style meter labelled FOCUS, top-left, that fills and drains. It's the running visual gag.

**Existing shared assets**: `Room` background, `LeadRig` (still face, no mouth or eye animation per Sam's standing preference), effects `Sparkles`, `AngerMark`, `SpeedLines`, `Impact`, `Spider`.

## Shot list

Times are reel seconds (= raw recording seconds; the reel starts at 0.00 of `raw.mp3`). Line edges come from a 0.1 s loudness map plus Whisper; the animator pins them to frames.

| Shot | Time | Dur | Line | Description |
|---|---|---|---|---|
| 01 | 0.00 to 3.90 | 3.90 | 1 | **Hook, the promise.** Medium shot, Sam centred behind the laptop (bottom of frame), `determined`, straight to camera. FOCUS meter top-left is **full**, with a sparkle. Slow, confident push-in. On "work" (2.6) a little shine on the laptop. |
| 02 | 3.90 to 9.00 | 5.10 | 2, 3 | **"Work, work, work, work... na na na... da da da".** Cut to `pointSmile`. From 4.5 the whole body bounces on the beat of Sam's singing (every syllable burst), music notes pop out of the laptop and float around Sam. Fairy lights blink on the beat, the room gets a warm "party" tint. The FOCUS meter drains fast to nearly empty, flashing red. Camera gently sways side to side. |
| 03 | 9.00 to 11.30 | 2.30 | 4 | **"No, no, no, no."** Hard cut to `annoyed`, lights snap back to normal, anger mark. A quick side-to-side shake of the whole body on each "no". The notes freeze in the air; one last note bobs **one beat too long**, then they all pop. |
| 04 | 11.30 to 19.00 | 7.70 | 5 | **"Let's focus. Focus, focus, focus, focus."** `determined`. Each "focus" (about 11.4, 13.3, 15.5, 17.6) is a punch-in step closer, with a faint speed-line ring and a thin vignette closing in. The FOCUS meter ticks up one block per "focus". By 18.8 we're at a tight medium close-up. |
| 05 | 19.00 to 22.90 | 3.90 | 6 | **The relapse** (sound but no clear words, then "no, no" at about 22.1). Same framing. Sam's body starts swaying again; music notes **sneak back in** from the frame edges one at a time; the meter leaks back down. On the two sharp bursts (22.1, 22.6) the anger mark pops and the notes scatter. |
| 06 | 22.90 to 27.30 | 4.40 | 7 | **Punchline, "focus... focus" (quiet).** Cut to `blank`. Slow push to an extreme close-up on the blank face as the "focus"es get quieter. The FOCUS meter flickers and drops to **empty**, a tiny "low battery" blink. Hold the stare in the last second (room tone). |
| 07 | 27.30 to 28.30 | 1.00 | none | **Optional silent button.** The spider drops into frame on its thread, top-right, and waves. Sam doesn't move. Camera whips to the spider. Cut. |

## AV script

| Shot | AUDIO | VISUAL |
|---|---|---|
| 01 | Sam: "All right, let's sit down and work for some time." Light, hopeful BGM starts under the voice. | Determined Sam behind a cute laptop, FOCUS meter full, slow push-in. |
| 02 | Sam sings: "Work, work, work, work... na na na... da da da." BGM gets bouncier, small pops on each note. | Pose swaps to point-smile, body bounces on the beat, music notes everywhere, fairy lights blink, meter drains. |
| 03 | Sam: "No, no, no, no." Music cuts out on the first "no". Record-scratch style hit. | Annoyed, lights snap back, anger mark, notes freeze, one lags, then all pop. |
| 04 | Sam: "Let's focus. Focus, focus, focus, focus." A whoosh or hit on each "focus", no music. | Determined, punch-in on every "focus", vignette closing in, meter ticks up. |
| 05 | Sam drifts (no clear words), then "no, no". Faint music creeps back, cut by a hit. | Body sways, notes sneak back in, meter leaks; anger mark and notes scatter on "no, no". |
| 06 | Sam, quieter each time: "focus... focus." Then silence. | Blank stare, slow push to extreme close-up, meter drains to empty. |
| 07 | Silence, one tiny cartoon "boing" on the spider. | Spider drops in and waves, whip pan, cut. |

## D. Continuity

- **Position:** Sam centred, head anchored at the same spot in every shot (`leadPoseBox`, same anchor and headband size), so pose swaps don't jump. All closer framings are camera scales on the same layout, never a re-placed character.
- **Laptop:** always bottom-centre, screen facing Sam, same size in every shot (it scales with the camera). It's in frame in 01 to 05 and drops below frame in 06's close-up.
- **Panda:** always on Sam's left shoulder (viewer's right), part of the pose art.
- **FOCUS meter:** top-left, screen-space (it does **not** scale with the camera). Levels: 01 full → 02 nearly empty → 03 unchanged → 04 +1 block per "focus" (about 60%) → 05 leaks to about 30% → 06 empty.
- **Music notes:** come out of the laptop in 02; in 05 they come from the frame edges (they're "sneaking back").
- **Background:** pink `Room` in every shot. Lighting flat daylight, warm party tint in 02 and a faint return in 05, vignette in 04 to 06.
- **Shot endings and openings:** 01 ends determined; 02 opens on the same framing. 02 to 05 are one continuous medium shot (pose swaps and camera steps only). 05 ends at a tight medium close-up; 06 opens on that framing exactly. 07 opens on 06's last frame.

## E. Audio cue sheet

Not started (stage 3, after Sam approves this scene direction).

## F. Shot tracker

| Shot | Script | Direction | Audio | Animation | Approval |
|---|---|---|---|---|---|
| 01 | Approved | Ready for Review | Not Started | Not Started | Pending |
| 02 | Approved | Ready for Review | Not Started | Not Started | Pending |
| 03 | Approved | Ready for Review | Not Started | Not Started | Pending |
| 04 | Approved | Ready for Review | Not Started | Not Started | Pending |
| 05 | Approved | Ready for Review | Not Started | Not Started | Pending |
| 06 | Approved | Ready for Review | Not Started | Not Started | Pending |
| 07 (optional) | Approved | Ready for Review | Not Started | Not Started | Pending |

## G. Revision log

| Date | Asked for | Shot | Change |
|---|---|---|---|
| 2026-12-10 | Script approved. No answers to the two open questions, so defaults were taken: 17 to 23 s treated as Sam drifting off again; the tail trimmed to a 1 s hold (voice ends at about 26.3 s, reel at 27.3 s). | all | Shot list written with those defaults. |
