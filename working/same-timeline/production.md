# Same Timeline: production file

## A. Overview

| | |
|---|---|
| Title | Same Timeline |
| Concept | Your body is in the present, your mind is stuck in a 2015 cringe replay, and your anxiety has already boarded a flight to the future. Sam calls a "team meeting" to get everyone on one timeline, tries three deep breaths, it fails, and the real fix is a slap: the panda delivers it and every timeline snaps into one. |
| Platform | Instagram Reels, YouTube Shorts |
| Aspect | 9:16, 1080x1920, 30 fps |
| Target duration | 41.0 s, synced to Sam's recording |
| Art direction | Flat 2D vector, clean warm-brown outlines, Sam's half-body art, pink room. PAST is sepia with VHS lines, FUTURE is the room gone cold and dim blue, NOW is the normal pink room. |
| Tone | Soft wellness-guru calm for two thirds, then slapstick |
| Language | Spoken in **Tenglish** (Sam reworded the lines while recording, 2026-12-16). **English subtitles only.** |
| Script | `scripts/same-timeline.md`, **option C, approved** 2026-12-14 |
| Composition | `SameTimeline` (code in `working/same-timeline/`) |
| Voice | `public/assets/audio/voice/same-timeline/raw.mp3` (Sam, 46.6 s) cleaned by `voice/clean.sh` into `voice-clean-v1.wav` (41.0 s, -16 LUFS, no pitch change, breaths kept). Reel time = recording time. |
| Status | Synced to Sam's voice (2026-12-16): preview v6, final layers-v4. Waiting for Sam's review. |

## B/C. Characters and assets

**Characters**
- `lead`: Sam with the red panda on their left shoulder (viewer's right). Still art, no mouth or eye animation; motion comes from camera, body bounce and props.
  - Existing poses: `pointSmile` (01), `teary` (02, sepia flashback), `surprised` (03), `determined` (04), `blank` (06), `smug` (07), `annoyed` (fallback).
  - **New shared poses added by this reel (Sam's art, 2026-12-14):**
    - `breathing` (`half-breathing`): eyes closed, calm smile, hands on chest, panda meditating. Shot 05.
    - `slapped` (`half-slapped`): spiral eyes, crooked glasses, red paw print on her left cheek (viewer's right), drool; panda smug with its paw raised. Shots 07 end and 08.
- `spider`: not used.

**New shared assets to draw in code** (cute, round, pastel, warm-brown outline)
- `src/props/DepartureBoard.tsx`: split-flap departures board (built for the first FUTURE; not used since rev 2, kept for later reels).
- `src/effects/RainCloud.tsx` (rev 2): small dark worry cloud with rain and a silent lightning flicker.
- `src/characters/WorryBlob.tsx`: Sam's anxiety, a small lilac scribble-cloud with worried eyes; optional suitcase and ticket (off in this reel since rev 2). Reusable for any future "anxiety" gag.
- `src/effects/VhsOverlay.tsx`: sepia tint, scan lines, "▶ REPLAY" and a "2025" date stamp.
- `src/effects/TimeTag.tsx`: pastel label sticker (NOW, PAST, FUTURE, ALL PRESENT ✓) that pops on.
- `src/effects/BreathRing.tsx`: a soft ring that inflates and deflates, with a 1/2/3 counter.
- `src/props/PandaPaw.tsx`: big chibi red-panda paw (rust fur, dark round pads) for the slap; it swings in from the panda's side so it reads as the panda's.

**Existing shared assets:** `Room`, `LeadRig`, `Sparkles`, `Star4`, `AngerMark`, `SpeedLines`, `Impact`.

## Shot list

Times are script targets; they move to the real recording before animation.

| Shot | Time | Dur | Line | Description |
|---|---|---|---|---|
| 01 | 0.0 to 3.0 | 3.0 | 1 | **Hook, the split.** Medium shot, Sam centred in the pink room, `pointSmile`, pointing at camera. On "present" a **NOW** tag pops on Sam's chest. At the same time a sepia, see-through ghost of Sam peels off and drifts out frame-left (the mind), and the little worry blob scurries out frame-right (the anxiety). Slow push-in. |
| 02 | 3.0 to 7.5 | 4.5 | 2 | **PAST.** Quick whip-pan left into a sepia flashback: Sam in `teary`, VHS lines, "▶ REPLAY" top-left, "2025" date stamp bottom-right, a **PAST** tag. On "regrets" the image rewinds a step and replays (VHS stutter twice). Handheld wobble. |
| 03 | 7.5 to 12.5 | 5.0 | 3 | **FUTURE (rev 2).** Whip-pan right into the same room gone cold and dim (blue, desaturated, vignette). Sam in `focusStrain` (fingers on temples, sweat drop) under a small dark rain cloud that flickers with silent lightning; pale question marks drift up; the worry blob (Sam's anxiety, no luggage) trembles at Sam's side. Slow uneasy push-in. **FUTURE** tag. Serious, no jokes.
| 04 | 12.5 to 18.2 | 5.7 | 4, 5 | **The team meeting.** Cut to a three-window video-call grid: PAST (sepia Sam, still replaying) top-left, FUTURE (the cold room, Sam under the rain cloud, the worry blob; badge ⏩ 20XX) top-right, NOW (Sam `determined`) big in the bottom half. "Hello!" makes the NOW window bounce. The windows are out of sync: PAST stutters, FUTURE runs fast-forward. |
| 05 | 18.2 to 28.6 | 10.4 | 6, 7 | **The deep breath.** Back to full-frame Sam in the room, `breathing`. One real deep breath, synced to Sam's audible inhale (19.8 to 23.5) and exhale (23.5 to 27.4) on the recording (rev 3). A BreathRing around Sam inflates on each inhale and deflates on each exhale, a "BREATHE IN" / "BREATHE OUT" guide at the top; Sam's body rises and falls with it, the room softens to lavender. Slow push-in across all three breaths. |
| 06 | 28.6 to 33.0 | 4.4 | 8, 9 | **Didn't work.** Cut back to the three-window grid: nothing has changed (PAST still replaying, FUTURE still raining). Sam asks "Anni present timeline ki vachaya?" over the unchanged grid; on "Ayyo, raleda?" punch-in on the NOW window to Sam in `blank`, deadpan. |
| 07 | 33.0 to 37.6 | 4.6 | 10, 11 | **The fix.** Full-frame Sam, `smug`, delivering the line to camera with a slight lean-in. During "okati ichuko" the PandaPaw winds up behind Sam's head on the panda's side (viewer's right). In the pause right after "Laagi okkati ichukondi" (37.05) the **slap**: one white impact frame, "SLAP!" Impact word, camera shake, cut to `slapped`, stars circle Sam's head. |
| 08 | 37.6 to 41.0 | 3.4 | 12 | **All present.** On "dabbuna anni vachestayi" the PAST and FUTURE windows fly in from the edges and snap onto Sam (sepia and blue flash off), the **ALL PRESENT ✓** tag stamps on. Sam dazed, panda smug. Hold about 1 s so the reel loops. |

## AV script

| Shot | AUDIO | VISUAL |
|---|---|---|
| 01 | Sam (calm): "My body is in the present." Calm BGM fades in. | Sam pointing, NOW tag pops, ghost drifts left, worry blob scurries right. |
| 02 | Sam: "My mind is in the regrets of the past." Soft whip whoosh. | Sepia flashback, teary Sam, REPLAY and 2015 stamps, stutter replay. |
| 03 | Sam: "And my anxiety is fearing the future." Soft whip whoosh. | Cold dim room, stressed Sam under a rain cloud, question marks, trembling worry blob, slow push-in. |
| 04 | Sam: "Hello? Please, can we all just stay in the present?" BGM only. | Three-window grid, out of sync, NOW window bounces on "Hello". |
| 05 | Sam: "Come on, take deep breaths with me." Then three 8 s breaths, BGM softer. | Calm Sam, breath ring 1/2/3, body rises and falls, lavender room. |
| 06 | Silence, then Sam: "Work avvaleda?" BGM out. No SFX. | Grid unchanged, hold, punch-in on deadpan Sam. |
| 07 | Sam: "Ninnu nuvvu okka saari laagi gattiga okati ichuko, full present aypothav!" A riser into a big slap hit (the first comedy sound in the reel). | Smug Sam, paw winds up, slap: impact frame, shake, dazed pose, stars. |
| 08 | Snap and ding, tweety-bird stars, silence for the loop. | Windows snap together, ALL PRESENT ✓, dazed Sam, smug panda. |

Exact SFX IDs: section E.

## D. Continuity

- **Position:** in full-frame shots (01, 05, 07, 08) Sam is centred with the head anchored at the same spot (`leadPoseBox`), so pose swaps don't jump. Closer framings are camera scales about a point between Sam and the panda, so the panda's ears stay in frame.
- **Panda:** always on Sam's left shoulder (viewer's right), part of the pose art. The PandaPaw enters from that side only.
- **Screen direction:** PAST is always **left**, FUTURE always **right**, NOW centre. The ghost leaves left in 01 and the PAST pan goes left in 02; the worry blob leaves right in 01 and the FUTURE pan goes right in 03. The grid in 04 and 06 keeps PAST top-left, FUTURE top-right; in 08 they fly in from those sides.
- **WorryBlob:** same design, no luggage (rev 2), always at Sam's left (viewer's left) in the FUTURE scene; it scurries off right in 01.
- **Background:** pink `Room` for NOW; PAST is the same room in sepia; FUTURE is the same room gone cold and dim (rev 2). Lavender tint only in 05.
- **Tags:** pastel stickers, the same font and size each time; NOW pink, PAST sepia, FUTURE blue, ALL PRESENT green.
- **Subtitles** at the **top** of the frame (Sam's standing preference), 300 px down; English big, Tenglish small in previews. The departure board sits just below them (y 690), the VHS REPLAY label at y 730.
- **Shot endings and openings:** 01 ends at the pushed-in medium; 02 and 03 open mid-whip from it. 04 and 06 are the same grid layout. 05 ends pushed in; 07 opens at the normal medium. 07 ends on the dazed pose; 08 opens on that exact frame.

## E. Audio cue sheet

Times are reel seconds on the script timing (re-time to the recording). Volume relative (voice = 1.0). Source of truth: `timeline.ts` (`sfx`, `music`). All SFX from the shared library. I can't listen, so levels need Sam's ears.

**Rev 1 (Sam): serious until the slap.** No comedy sounds before it; only soft whooshes on the two whip-pans.

**Voice:** Sam's recording, not in yet (`VOICE = null`). Natural voice, no pitch shift.

**Music:** `chill-warm-mellow-118bpm-50s.mp3` (Sam's "Time pass"), 0 to 12.0 at 0.07 (the track is loud, -11.6 LUFS), then 12.0 to 38.8 at 0.05 under the breaths, fading out for the silent "didn't work" hold. No music after that, so the slap and the loop land dry.

| Cue | Sound | Start | Vol | Sync |
|---|---|---|---|---|
| S01 | `special/g-whoosh` | 1.0 | 0.2 | Ghost peels off left |
| S02 | `special/large-whoosh` | 2.9 | 0.35 | Whip-pan to PAST |
| S03 | `special/large-whoosh-2` | 7.4 | 0.35 | Whip-pan to FUTURE |
| S04 | `special/riser-whoosh` | 36.32 | 0.4 | Wind-up, lands on the slap |
| S05 | `special/hit-impact` + `special/low-impact` | 37.05 | 0.75, 0.55 | THE SLAP, in the pause after "ichukondi" |
| S06 | `special/star-point` | 37.3, 37.6 | 0.3, 0.25 | Dizzy stars |
| S07 | `special/drop-impact` | 37.9, 38.2 | 0.45 | PAST, then FUTURE snap into Sam on "dabbuna anni vachestayi" |
| S08 | `meme/done-bell` (1.4 s) | 38.75 | 0.4 | ALL PRESENT ✓ stamp |

Music now runs 0 to 18.2 at 0.07 and 18.2 to 28.6 at 0.05 (fading out over the last 0.8 s), then silence.

## F. Shot tracker

| Shot | Script | Direction | Audio | Animation | Approval |
|---|---|---|---|---|---|
| 01 | Approved | Approved | Approved | Ready for Review | Pending |
| 02 | Approved | Approved | Approved | Ready for Review | Pending |
| 03 | Approved | Approved | Approved | Ready for Review | Pending |
| 04 | Approved | Approved | Approved | Ready for Review | Pending |
| 05 | Approved | Approved | Approved | Ready for Review | Pending |
| 06 | Approved | Approved | Approved | Ready for Review | Pending |
| 07 | Approved | Approved | Approved | Ready for Review | Pending |
| 08 | Approved | Approved | Approved | Ready for Review | Pending |

## G. Revision log

| Date | Asked for | Shot | Change |
|---|---|---|---|
| 2026-12-16 | "This is the voice for same timeline reel. Some dialogues are modified, sync them accordingly." (raw.mp3) | all | Transcribed (Whisper large-v3, Telugu in chunks, plus an English pass for timings). Sam spoke Tenglish and reworded lines: 12 subtitle lines now follow the recording (English only). One long breath instead of three: shot 05 follows Sam's real inhale and exhale, no counter. New sync: slap in the pause after "Laagi okkati ichukondi", windows snap in on "dabbuna anni vachestayi". Reel 47.9 s to 41.0 s. Voice cleaned (`voice/clean.sh`). Unsure hearings flagged to Sam: lines 4, 5, 12. Preview v6, layers-v4. |
| 2026-12-14 | "Change the animation for future since we changed the dialogue there. Make sure it's changed when showing three at a time too." | 01, 03, 04, 06, 08 | The airport (board, plane, running blob with luggage) is gone. New FUTURE scene: the room in cold dim blue, Sam in `focusStrain` under a small rain cloud with silent lightning, drifting question marks, the worry blob trembling beside Sam, slow push-in. The same scene now fills the FUTURE window in the grid (badge ⏩ 20XX) and the FUTURE card in shot 08. Shot 01's anxiety exit is the worry blob instead of a suitcase. New shared effect `src/effects/RainCloud.tsx`. `DepartureBoard` stays in the shared library, unused here. Preview v5, layers-v3. |
| 2026-12-14 | "Breathe in, breathe out timings should be for deep breathing, like 4 secs in and 4 secs out. For past use 2025 instead of 2015. Use only English subs. Use this script: 'My body is in present, my mind is in regrets of past and my anxiety is fearing the future. Hello please can we all just stay in the present. Come on, take deep breaths with me.' Rest of script is good. Remove the funny SFX till the end, serious video till the slap." | all | Lines 1 to 5 replaced with Sam's English; lines 6 and 7 kept. Shot 05 now three 8 s breaths (4 in, 4 out) with a BREATHE IN / OUT guide; reel 28.5 s to 47.9 s, everything after shot 05 shifted. VHS stamp and grid badge say 2025. Previews and export English subtitles only. All comedy SFX before the slap removed (pops, runs, rewind, clock, plane, call join, boing, counter dings, crickets, vine boom); slap hits lowered. Preview v4, layers-v2. |
| 2026-12-14 | "Yeah run and render everything" | all | Stage 3 cue sheet; new shared assets (`TimeTag`, `VhsOverlay`, `BreathRing` in src/effects; `WorryBlob` in src/characters; `DepartureBoard`, `PandaPaw` in src/props); all 8 shots built on the script timing. My calls: English subtitles trimmed for lines 2 and 3 to fit the top; departure board row 2 reads PRESENT CANCELLED; the paw rises from behind Sam's head on the panda's side, swings in front for the slap. Preview v3 (v1, v2 were paw placement fixes), provisional layers-v1 with no voice. |
| 2026-12-14 | "Here are the new poses, add it to the folders" (two images) | 05, 07, 08 | Added to the shared library as `breathing` and `slapped` (cut-outs, rig layers, landmarks, headband metrics, `lead.ts`, character.json, README). Code fallbacks dropped. |
| 2026-12-14 | "Go with option C and run full pipeline" | all | Script option C approved; shot list, AV script and continuity written (stage 2). |
