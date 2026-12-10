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
| Voice | `public/assets/audio/voice/work-focus/voice-cut-v1.wav` (28.3 s): `raw.mp3` cut at 28.3 s with a 0.4 s fade, nothing else touched. Speech ends about 26.3 s. |
| Status | All shots built in one go (Sam, 2026-12-10). Preview v2 and layers-v1 rendered 2026-12-10, waiting for Sam's notes. |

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

Times are reel seconds; volume relative (voice = 1.0). Source of truth: `timeline.ts` (`sfx`, `music`). Every SFX is from the shared library. I can't listen, so levels need Sam's ears.

**Voice:** `voice-cut-v1.wav` from 0.00, untouched, always foreground.

**Music:** `playful-pluck-intro-83bpm-14s.mp3` (Sam's "doorintro"): 0.00 to 9.12 at 0.14, fills out into its groove at about 6 s, right as the "na na na" starts; **hard stop** under the record scratch on the first "no". Comes back faint (0.09, 1.6 s fade-in, from its 6 s mark) for the relapse 19.50 to 22.06, cut dead by "no, no". Silence under the focus chant and the zone-out.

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
| S11 | `meme/comical-vein-popping-1` + `meme/funny-whoosh` | 22.06 | 0.7, 0.5 | "No, no": anger mark, notes scatter |
| S12 | `meme/camera-whoosh-02` | 22.90 | 0.3 | Slow push into the blank stare |
| S13 | `special/energy-electric-pulse-power-down` | 25.90 | 0.5 | Meter dies |
| S14 | `meme/cartoon-boing` | 27.35 | 0.65 | Spider drops in |
| S15 | `special/hard-whoosh` | 27.78 | 0.6 | Whip to the spider |

## F. Shot tracker

| Shot | Script | Direction | Audio | Animation | Approval |
|---|---|---|---|---|---|
| 01 | Approved | Approved | Ready for Review | Ready for Review | Pending |
| 02 | Approved | Approved | Ready for Review | Ready for Review | Pending |
| 03 | Approved | Approved | Ready for Review | Ready for Review | Pending |
| 04 | Approved | Approved | Ready for Review | Ready for Review | Pending |
| 05 | Approved | Approved | Ready for Review | Ready for Review | Pending |
| 06 | Approved | Approved | Ready for Review | Ready for Review | Pending |
| 07 (optional) | Approved | Approved | Ready for Review | Ready for Review | Pending |

## G. Revision log

| Date | Asked for | Shot | Change |
|---|---|---|---|
| 2026-12-10 | "Build all shots in one go" | all | Shots 01 to 07 built together (no per-shot gate, Sam's call for this reel). Defaults kept: spider button in, still face (no mouth or eye animation). Preview v2, layers-v1. |
| 2026-12-10 | (my change, flagged to Sam) | 05 | The relapse uses the `pointSmile` pose (19.6 to 22.08) instead of `determined`, so the drift reads as happy before "no, no" snaps back. |
| 2026-12-10 | Script approved. No answers to the two open questions, so defaults were taken: 17 to 23 s treated as Sam drifting off again; the tail trimmed to a 1 s hold (voice ends at about 26.3 s, reel at 27.3 s). | all | Shot list written with those defaults. |
