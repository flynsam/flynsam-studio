# Same Timeline: production file

## A. Overview

| | |
|---|---|
| Title | Same Timeline |
| Concept | Your body is in the present, your mind is stuck in a 2015 cringe replay, and your anxiety has already boarded a flight to the future. Sam calls a "team meeting" to get everyone on one timeline, tries three deep breaths, it fails, and the real fix is a slap: the panda delivers it and every timeline snaps into one. |
| Platform | Instagram Reels, YouTube Shorts |
| Aspect | 9:16, 1080x1920, 30 fps |
| Target duration | about 27 s (re-timed to Sam's recording) |
| Art direction | Flat 2D vector, clean warm-brown outlines, Sam's half-body art, pink room. PAST is sepia with VHS lines, FUTURE is airport blue-grey, NOW is the normal pink room. |
| Tone | Soft wellness-guru calm for two thirds, then slapstick |
| Language | Tenglish voice (Sam records). Subtitles English, plus an optional Tenglish layer. |
| Script | `scripts/same-timeline.md`, **option C, approved** 2026-12-14 |
| Composition | `SameTimeline` (code in `working/same-timeline/`) |
| Status | Stage 2 (scene direction) ready for Sam's review |

## B/C. Characters and assets

**Characters**
- `lead`: Sam with the red panda on their left shoulder (viewer's right). Still art, no mouth or eye animation; motion comes from camera, body bounce and props.
  - Existing poses: `pointSmile` (01), `teary` (02, sepia flashback), `surprised` (03), `determined` (04), `blank` (06), `smug` (07), `annoyed` (fallback).
  - **New shared poses added by this reel (Sam's art, 2026-12-14):**
    - `breathing` (`half-breathing`): eyes closed, calm smile, hands on chest, panda meditating. Shot 05.
    - `slapped` (`half-slapped`): spiral eyes, crooked glasses, red paw print on her left cheek (viewer's right), drool; panda smug with its paw raised. Shots 07 end and 08.
- `spider`: not used.

**New shared assets to draw in code** (cute, round, pastel, warm-brown outline)
- `src/props/DepartureBoard.tsx`: split-flap board, rows flip in; "FUTURE  BOARDING  GATE ∞".
- `src/characters/WorryBlob.tsx`: Sam's anxiety, a small lilac scribble-cloud with worried eyes, a suitcase and a ticket. Reusable for any future "anxiety" gag.
- `src/effects/VhsOverlay.tsx`: sepia tint, scan lines, "▶ REPLAY" and a "2015" date stamp.
- `src/effects/TimeTag.tsx`: pastel label sticker (NOW, PAST, FUTURE, ALL PRESENT ✓) that pops on.
- `src/effects/BreathRing.tsx`: a soft ring that inflates and deflates, with a 1/2/3 counter.
- `src/props/PandaPaw.tsx`: big chibi red-panda paw (rust fur, dark round pads) for the slap; it swings in from the panda's side so it reads as the panda's.

**Existing shared assets:** `Room`, `LeadRig`, `Sparkles`, `Star4`, `AngerMark`, `SpeedLines`, `Impact`.

## Shot list

Times are script targets; they move to the real recording before animation.

| Shot | Time | Dur | Line | Description |
|---|---|---|---|---|
| 01 | 0.0 to 2.6 | 2.6 | 1 | **Hook, the split.** Medium shot, Sam centred in the pink room, `pointSmile`, pointing at camera. On "present" a **NOW** tag pops on Sam's chest. At the same time a sepia, see-through ghost of Sam peels off and drifts out frame-left (the mind), and a tiny suitcase rolls out frame-right (the anxiety). Slow push-in. |
| 02 | 2.6 to 6.2 | 3.6 | 2 | **PAST.** Quick whip-pan left into a sepia flashback: Sam in `teary`, VHS lines, "▶ REPLAY" top-left, "2015" date stamp bottom-right, a **PAST** tag. On "cringe moment" the image rewinds a step and replays (VHS stutter twice). Handheld wobble. |
| 03 | 6.2 to 10.2 | 4.0 | 3 | **FUTURE.** Whip-pan right through pink into airport blue-grey. The departure board flips in at the top: FUTURE, BOARDING, GATE ∞. The WorryBlob with suitcase and ticket hurries across, panicking. Sam in `surprised` (shrug) lower in frame, watching it go. **FUTURE** tag. A tiny plane takes off over the board on "boarding lo undi". |
| 04 | 10.2 to 13.2 | 3.0 | 4 | **The team meeting.** Cut to a three-window video-call grid: PAST (sepia Sam, still replaying) top-left, FUTURE (WorryBlob at the gate) top-right, NOW (Sam `determined`) big in the bottom half. "Hello!" makes the NOW window bounce. The windows are out of sync: PAST stutters, FUTURE runs fast-forward. |
| 05 | 13.2 to 19.4 | 6.2 | 5 | **Three breaths.** Back to full-frame Sam in the room, `breathing`. A BreathRing around Sam inflates on each inhale and deflates on each exhale, counter 1, 2, 3; Sam's body rises and falls with it, the room softens to lavender. Slow push-in across all three breaths. |
| 06 | 19.4 to 21.6 | 2.2 | 6 | **Didn't work.** Cut back to the three-window grid: nothing has changed (PAST still replaying, FUTURE still boarding). Silent hold about 1 s. On "Work avvaleda?" punch-in on the NOW window to Sam in `blank`, deadpan. |
| 07 | 21.6 to 26.0 | 4.4 | 7 | **The fix.** Full-frame Sam, `smug`, delivering the line to camera with a slight lean-in. During "okati ichuko" the PandaPaw winds up behind Sam's head on the panda's side (viewer's right). Right after "full present aypothav!" the **slap**: one white impact frame, "SLAP!" Impact word, camera shake, cut to `slapped`, stars circle Sam's head. |
| 08 | 26.0 to 28.0 | 2.0 | none | **All present.** The PAST and FUTURE windows fly in from the edges and snap onto Sam (sepia and blue flash off), the **ALL PRESENT ✓** tag stamps on. Sam dazed, panda smug. Hold about 1 s so the reel loops. |

## AV script

| Shot | AUDIO | VISUAL |
|---|---|---|
| 01 | Sam (soft guru voice): "Nee body... present lo undi." Calm BGM fades in. | Sam pointing, NOW tag pops, ghost drifts left, suitcase rolls right. |
| 02 | Sam: "Nee mind? Inka 2015 lo, aa cringe moment daggare undi." Whip whoosh, VHS rewind on "cringe". | Sepia flashback, teary Sam, REPLAY and 2015 stamps, stutter replay. |
| 03 | Sam: "Inka nee anxiety? Future ki flight ticket book chesi, boarding lo undi." Whip whoosh, flip-board clatter, airport chime. | Departure board, WorryBlob running with a suitcase, surprised Sam, plane takes off. |
| 04 | Sam: "Hello! Andaru okka timeline ki raandi, please!" Video-call join sound. | Three-window grid, out of sync, NOW window bounces on "Hello". |
| 05 | Sam: "Three deep breaths. Come on. Inhale... exhale..." BGM drops to a soft pad. | Calm Sam, breath ring 1/2/3, body rises and falls, lavender room. |
| 06 | Silence (crickets), then Sam (real voice): "Work avvaleda?" BGM out. | Grid unchanged, hold, punch-in on deadpan Sam. |
| 07 | Sam: "Ninnu nuvvu okka saari laagi gattiga okati ichuko, full present aypothav!" Wind-up whoosh, then a big slap hit. | Smug Sam, paw winds up, slap: impact frame, shake, dazed pose, stars. |
| 08 | Snap and ding, tweety-bird stars, silence for the loop. | Windows snap together, ALL PRESENT ✓, dazed Sam, smug panda. |

Exact SFX IDs from the shared library come in stage 3.

## D. Continuity

- **Position:** in full-frame shots (01, 05, 07, 08) Sam is centred with the head anchored at the same spot (`leadPoseBox`), so pose swaps don't jump. Closer framings are camera scales about a point between Sam and the panda, so the panda's ears stay in frame.
- **Panda:** always on Sam's left shoulder (viewer's right), part of the pose art. The PandaPaw enters from that side only.
- **Screen direction:** PAST is always **left**, FUTURE always **right**, NOW centre. The ghost leaves left in 01 and the PAST pan goes left in 02; the suitcase leaves right in 01 and the FUTURE pan goes right in 03. The grid in 04 and 06 keeps PAST top-left, FUTURE top-right; in 08 they fly in from those sides.
- **WorryBlob:** same design, suitcase in its right hand, ticket in its left, in 03, 04, 06 and 08.
- **Background:** pink `Room` for NOW; PAST is the same room in sepia; FUTURE is the airport blue-grey. Lavender tint only in 05.
- **Tags:** pastel stickers, the same font and size each time; NOW pink, PAST sepia, FUTURE blue, ALL PRESENT green.
- **Subtitles** at the **top** of the frame (Sam's standing preference), clear of the tags and the departure board (the board sits just below them).
- **Shot endings and openings:** 01 ends at the pushed-in medium; 02 and 03 open mid-whip from it. 04 and 06 are the same grid layout. 05 ends pushed in; 07 opens at the normal medium. 07 ends on the dazed pose; 08 opens on that exact frame.

## E. Audio cue sheet

Stage 3, not started.

## F. Shot tracker

| Shot | Script | Direction | Audio | Animation | Approval |
|---|---|---|---|---|---|
| 01 | Approved | Ready for Review | Not Started | Not Started | Pending |
| 02 | Approved | Ready for Review | Not Started | Not Started | Pending |
| 03 | Approved | Ready for Review | Not Started | Not Started | Pending |
| 04 | Approved | Ready for Review | Not Started | Not Started | Pending |
| 05 | Approved | Ready for Review | Not Started | Not Started | Pending |
| 06 | Approved | Ready for Review | Not Started | Not Started | Pending |
| 07 | Approved | Ready for Review | Not Started | Not Started | Pending |
| 08 | Approved | Ready for Review | Not Started | Not Started | Pending |

## G. Revision log

| Date | Asked for | Shot | Change |
|---|---|---|---|
| 2026-12-14 | "Here are the new poses, add it to the folders" (two images) | 05, 07, 08 | Added to the shared library as `breathing` and `slapped` (cut-outs, rig layers, landmarks, headband metrics, `lead.ts`, character.json, README). Code fallbacks dropped. |
| 2026-12-14 | "Go with option C and run full pipeline" | all | Script option C approved; shot list, AV script and continuity written (stage 2). |
