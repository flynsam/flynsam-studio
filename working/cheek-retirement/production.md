# Cheek Retirement: production file

## A. Overview

| | |
|---|---|
| Title | Cheek Retirement |
| Concept | Everyone has pinched Sam's cheeks since birth. She makes a public announcement: her cheeks deserve retirement. It ends in a threat, and then the panda pinches her anyway. |
| Platform | Instagram Reels, YouTube Shorts |
| Aspect | 9:16, 1080x1920, 30 fps |
| Duration | 47.49 s (voice 45.18 s with comedy pauses + silent ending) |
| Art direction | Flat 2D vector, clean outlines, Sam's half-body art, pink room |
| Tone | Exasperated rant to camera, escalating from a polite request to a threat |
| Script | `scripts/cheek-retirement.md` (v2, **approved** 2026-12-09) |
| Voice | `public/assets/audio/voice/cheek-retirement/voice-cut-v4.wav` (45.18 s: Sam's cuts, dead air removed, comedy pauses, "Artham ayyindi" cut) |
| Status | Preview v4 and layers-v4 rendered 2026-12-09. Waiting for Sam's notes or OK to push. |

## B/C. Characters and assets

**Characters**
- `lead` (Sam + red panda on her left shoulder, viewer's right). Existing poses used: `annoyed`, `teary`, `determined`, `smug`, `surprised` (shrug), `pointSmile`, `boxing`. Talking mouth from `LeadRig`.
- No new poses for Sam. Shot 08 (lying down) uses the `teary` art rotated on a pillow; see the open question at the end.

**New shared props (drawn in code, added to `src/props/` so later reels can reuse them)**
- `PinchHand.tsx`: a cartoon adult hand, sleeve cuff, thumb and finger that open and pinch. Skin a shade warmer than Sam's, warm-brown outline to match her line art. Different cuff colours = different relatives.
- `BabyBonnet.tsx`, `SchoolBag.tsx` (straps over the hoodie), `GradCap.tsx`: overlays for the shot 03 "photos". Sam's own face and hair stay untouched under them.
- `PandaPaw.tsx`: the panda's paw and arm reaching from its shoulder spot to Sam's cheek (shot 13).
- `Pillow.tsx`: for shot 08.

**Existing shared assets**: `Room` background, effects `AngerMark`, `Sparkles`, `Heart`, `SpeedLines`, `Impact`.

## Shot list

Times are reel seconds (`voice-cut-v3.wav` starts at 0:00). **Pause** marks a silent comedy hold added in sound design v2 (room tone, no words).

| Shot | Time | Dur | Line | Description |
|---|---|---|---|---|
| 01 | 0.00 to 4.85 | 4.85 | 1 | **Hook.** Medium shot, Sam centred, annoyed, straight to camera, talking. From 2.2 s a pinching hand creeps in from screen left toward her right cheek. On "aapandi" (4.1) she glares sideways at it, anger mark pops, hand freezes and slowly withdraws. |
| 02 | 4.85 to 7.10 | 2.25 | 2 | **"Eppudu aaptar ra?"** Punch-in to a close-up (head and shoulders), annoyed. Small camera shake on "ra". |
| 03 | 7.10 to 12.00 | 4.90 | 3 | **Montage, rule of three.** Three snap cards, each a polaroid photo pinned to the pink wall with a year label, with a hand pinching her cheek in every one: **3a** 7.10 to 8.75 "puttinappudu gillaru": baby bonnet, label "AGE 0". **3b** 8.75 to 10.45 "perugutunnappudu gillaru": school bag straps, "AGE 8". **3c** 10.45 to 12.00 "chaduvukuntunnappudu gillaru": graduation cap, "AGE 21". Sam uses the `teary` pose in all three (same face, only the overlay changes). Each card slaps in with a slight tilt; the pinch lands on "gillaru". |
| 04 | 12.00 to 16.19 | 4.19 | 4 | **"Pedda gaynaka aaptaru anukunna... assalu aapatledu!"** Back to the medium shot. Sam `determined`, hopeful, sparkles (she thinks she's free). On "assalu" (14.45) TWO hands pinch both cheeks at once from both sides; snap to `annoyed`. **Pause 15.59 to 16.19:** she stares at camera, cheeks still pinched, hands give one extra jiggle. |
| 05 | 16.19 to 19.34 | 3.15 | 5 | **Title line, "Eppudu ra naa buggalaku retirement?"** Hands gone. Sam `teary`, slow push-in. On "retirement" (17.8) a hand-lettered sign drops in: "CHEEK RETIREMENT?" with a little cheek doodle. **Pause 18.64 to 19.34:** the sign swings to a stop, Sam blinks once. |
| 06 | 19.34 to 23.10 | 3.76 | 6 | **"Telusu, naaku telusu... nene cute ga untanani."** Sam `smug`, anime sparkles and a soft glow; the panda does the same smug face (it's in the art). Gentle push-in. |
| 07 | 23.10 to 27.35 | 4.25 | 7 | **"I know, I know. But still... buggalu gilladam aapandra!"** Starts `smug` ("I know, I know"), cuts to `annoyed` on "but still" (24.0), crash zoom with speed lines and an impact flash on "aapandra" (26.6). |
| 08 | 27.35 to 32.79 | 5.44 | 8 | **Gravity gag.** Cut to Sam lying on her side on a pillow (the `teary` art rotated 90°), framed sideways. On "jaaripotunnay" (29.2) her cheeks (code-drawn skin-tone shapes over the face edge) slowly sag down toward the pillow, with a big "↓ GRAVITY" arrow and a little "9.8 m/s²" label. On "anta peddagunnay" (31.2) the cheeks puff up bigger with a boing. **Pause 31.99 to 32.79:** music cuts, the puffed cheeks wobble in silence. |
| 09 | 32.79 to 33.70 | 0.91 | 9 | **"Artham ayyindi?"** Hard cut back to the medium shot, Sam `determined`, quick punch-in, dead stare at camera. |
| 10 | 33.70 to 39.10 | 5.40 | 10 | **The deal.** 33.70 to 36.30 "Nenu cute ga unnanantu ... kaavala?": `surprised` shrug, palms up. 36.30 to 37.60 "Ante oka hug ista, randi": `pointSmile`, warm, hearts float up. 37.60 to 39.10 "Buggalu matram gilladam aapeyyandi": back to `annoyed`, a finger-wag style shake. |
| 11 | 39.10 to 42.60 | 3.50 | 11 | **The turn.** **Pause 39.39 to 39.89:** silence, Sam's eyes slide sideways; the first hand appears at the edge. Then "Kaadu, gaadu, buggale gillutanu annara?": Sam `determined`, eyes narrow. Pinching hands creep in from both sides (four or five, different cuffs), the room light dims a touch, slow push-in with a slight Dutch tilt. |
| 12 | 42.60 to 46.40 | 3.80 | 12 | **Punchline, "Randi... chooskuntam."** On "randi" (42.6) snap to `boxing`, crash zoom, speed lines; on "chooskuntam" (44.35) impact flash and all hands yank back out of frame. Hold on the boxing pose to 46.4. |
| 13 | 46.40 to 48.40 | 2.00 | none | **Button (silent).** Same framing, Sam still in `boxing`, proud. The panda's paw reaches over from its shoulder and pinches her cheek (47.2). Sam freezes (the whole frame holds, one small "pinch" squeeze). Cut to black at 48.4. |

## AV script

| Shot | AUDIO | VISUAL |
|---|---|---|
| 01 | Sam: "Ray, mee manchi kosame cheptunna, naa buggalu gilladam aapandi." BGM starts soft under the voice. | Medium, annoyed Sam straight to camera. A hand creeps in from the left, she glares, anger mark, hand retreats. |
| 02 | Sam: "Eppudu aaptar ra?" | Punch-in close-up, small shake. |
| 03 | Sam: "Puttinappudu gillaru, perugutunnappudu gillaru, chaduvukuntunnappudu gillaru." A pinch sound on each "gillaru". | Three polaroids slap onto the wall: baby bonnet (AGE 0), school bag (AGE 8), grad cap (AGE 21); a hand pinches her cheek in each. |
| 04 | Sam: "Pedda gaynaka aaptaru anukunna, assalu aapatledu!" Hopeful shimmer, then a double pinch hit. | Determined and hopeful with sparkles, then two hands pinch both cheeks, snap to annoyed. |
| 05 | Sam: "Eppudu ra naa buggalaku retirement?" Music dips. | Teary, slow push-in, "CHEEK RETIREMENT?" sign drops in. |
| 06 | Sam: "Telusu, naaku telusu, mee andarikante kooda nene cute ga untanani." Sparkle shine. | Smug Sam and smug panda, sparkles, glow, gentle push-in. |
| 07 | Sam: "I know, I know. But still, buggalu gilladam aapandra!" Hit on "aapandra". | Smug to annoyed on "but still", crash zoom and flash on "aapandra". |
| 08 | Sam: "Padukunte naa buggalu kindiki jaaripotunnay, gravity valla. Anta peddagunnay." Slow slide sound, then a boing. | Lying on a pillow, cheeks sag with a GRAVITY arrow, then puff up bigger. |
| 09 | Sam: "Artham ayyindi?" Vine boom under it, no music (music dropped out in the pause before). | Hard cut, determined stare, quick punch-in. |
| 10 | Sam: "Nenu cute ga unnanantu buggalu gilli cheppalane kaavala? Ante oka hug ista, randi. Buggalu matram gilladam aapeyyandi." | Shrug, then point-smile with hearts, then annoyed. |
| 11 | Sam: "Kaadu, gaadu, buggale gillutanu annara?" Tension sting, music thins. | Determined, many hands creep in, light dims, Dutch push-in. |
| 12 | Sam: "Randi... chooskuntam." Big anime hit on "randi", impact on "chooskuntam". | Boxing pose, crash zoom, speed lines, flash, hands yank away. |
| 13 | Silence, then one small squeaky pinch. Hard cut to silence. | Panda paw pinches her cheek, frame freezes, cut to black. |

## D. Continuity

- **Position:** Sam centred, head anchored at the same spot in every medium shot (`leadPoseBox`, same anchor and headband size), so pose swaps don't jump. Close-ups and punch-ins are camera scales on the same layout, never a re-placed character.
- **Panda:** always on Sam's left shoulder (viewer's right). It's part of each pose's art, so it mirrors her emotion. In shot 13 the code-drawn paw starts from the panda's shoulder spot in the `boxing` art.
- **Screen direction:** relatives' hands enter from **screen left** in shot 01 and 03, from **both sides** in 04 and 11. The panda's paw in 13 comes from the **right**, so it reads as "not a relative".
- **Background:** the pink `Room` (window on the left, fairy lights at the top) in every shot except 08, which is a tight sideways frame on a pillow against the same pink wall colour.
- **Lighting:** flat daylight throughout; dims about 15% in shot 11, snaps back bright with the flash in 12.
- **Shot endings and openings:** 01 ends annoyed, hand gone; 02 opens on the same pose punched in. 03 is a cutaway. 04 opens on the medium shot. 05 to 07 keep the medium framing (push-ins only). 08 is a cutaway. 09 opens on the medium shot. 10 to 13 are one continuous medium-shot sequence (pose swaps only). 13 opens on 12's last frame exactly.

## E. Audio cue sheet

Stage 3 **v2**, ready for review (v1 used the code-made loops and had no pauses). Times are reel seconds. Volume is relative (voice = 1.0). Every SFX is from the shared library. Music is Sam's own tracks (uploaded 2026-12-09; file names below are Sam's originals until they're filed in `public/assets/audio/music/`). Sound preview: `renders/sound-preview-v2.mp3`.

**Voice plan:** one track, `voice-cut-v3.wav` from 0.00, untouched apart from the cuts (no pitch change, no effects), always foreground. Everything else sits under it.

**Comedy pauses** (room tone from Sam's own recording, so the noise floor doesn't drop out):

| Pause | Reel time | Length | Why |
|---|---|---|---|
| P1 | 15.59 to 16.19 | 0.6 | After "assalu aapatledu!": deadpan stare while still being pinched |
| P2 | 18.64 to 19.34 | 0.7 | After "retirement?": let the title line and the sign land |
| P3 | 31.99 to 32.79 | 0.8 | After "anta peddagunnay": music cuts, cheeks wobble, then "artham ayyindi?" |
| P4 | 39.39 to 39.89 | 0.5 | Before "Kaadu, gaadu": the beat before the turn |
| P5 | 45.60 to 46.40 | 0.8 | After "chooskuntam": hold the boxing pose before the panda strikes |

**Music plan** (chosen by tempo and energy; I can't listen, so this needs Sam's ears):
- **Rant bed:** "Time pass" (49.9 s, about 123 bpm, it builds through the track). 0.13 under speech, dips further for the title line, **hard cut** at P3.
- **Back in** for the deal (shot 10), from the matching point in the track, fades out at 39.1.
- **The turn:** the quiet, dark opening of "tower" (about 76 bpm) under shot 11.
- **Punchline:** "gamejamdoordashintro" (about 160 bpm) slams in on "Randi" from its 10 s mark, **hard stop** at 46.4 so the panda's pinch plays in silence.

| Cue | Type | Sound | Start | Dur | Vol | Layer | Notes / sync |
|---|---|---|---|---|---|---|---|
| M1 | BGM | Time pass (from 0.0) | 0.00 | to 31.99 | 0.13 | Back | 0.4 s fade-in; dips to 0.08 for 16.1 to 19.34; 0.25 s out at P3 |
| S01 | SFX | `meme/tense-moment` | 2.20 | 1.9 | 0.35 | Back | Hand creeping in |
| S02 | SFX | `special/anger` | 4.10 | 2.9 | 0.7 | Front | Anger mark on "aapandi" |
| S03 | SFX | `meme/camera-whoosh-01` | 4.80 | 1.1 | 0.6 | Front | Punch-in to shot 02 |
| S04 | SFX | `special/take-photo-designed-flash-shutter-click` | 7.10, 8.75, 10.45 | 1.2 | 0.6 | Front | Each polaroid slaps onto the wall |
| S05 | SFX | `meme/rubber-duck-squeak` | 8.05, 9.90, 11.40 | 0.9 | 0.7 | Front | The pinch on each "gillaru" |
| S06 | SFX | `meme/epic-twinkle` | 12.05 | 1.0 | 0.5 | Back | Hopeful sparkles |
| S07 | SFX | `special/bonk-2` + `meme/rubber-duck-squeak` | 14.45 | 1.9 | 0.8 | Front | Double pinch on "assalu" |
| S08 | SFX | `special/drop-impact` | 17.80 | 0.5 | 0.6 | Front | "CHEEK RETIREMENT?" sign lands |
| S09 | SFX | `special/anime-shine` | 19.40 | 2.6 | 0.55 | Back | Smug sparkles |
| S10 | SFX | `meme/camera-whoosh-02` | 23.95 | 1.4 | 0.5 | Front | Smug to annoyed on "but still" |
| S11 | SFX | `special/hard-whoosh` | 26.30 | 0.6 | 0.7 | Front | Crash zoom |
| S12 | SFX | `special/hit-impact` | 26.60 | 1.2 | 0.8 | Front | Flash on "aapandra" |
| S13 | SFX | `meme/funny-whoosh` | 27.30 | 0.6 | 0.5 | Front | Cut to the pillow |
| S14 | SFX | `special/charge-down-power-off-descend` | 29.20 | 1.4 (trimmed, 0.3 s fade-out) | 0.5 | Back | Cheeks sagging on "jaaripotunnay" |
| S15 | SFX | `meme/cartoon-boing` | 31.20 | 0.5 | 0.8 | Front | Cheeks puff up on "anta peddagunnay" |
| S15b | SFX | `meme/cartoon-boing` | 31.50 | 0.5 | 0.5 | Front | Wobble in pause P3 |
| S16 | SFX | `meme/vine-boom` | 32.75 | 3.2 | 0.6 | Front | The stare, "Artham ayyindi?" |
| M2 | BGM | Time pass (from 32.0) | 33.70 | to 39.10 | 0.13 | Back | 0.2 s fade-in, 0.3 s fade-out |
| S17 | SFX | `meme/cute-appearance-1` | 36.30 | 2.5 | 0.5 | Back | Hearts on "hug ista, randi" |
| M3 | BGM | tower (from 1.0) | 39.10 | to 42.60 | 0.35 | Back | Quiet, dark opening under the turn |
| S18 | SFX | `meme/suspense-2` | 39.10 | 3.6 | 0.55 | Back | The turn, hands creeping in |
| S19 | SFX | `special/trembling` | 40.60 | 1.8 | 0.35 | Back | Room dims, tension |
| M4 | BGM | gamejamdoordashintro (from 10.0) | 42.60 | to 46.40 | 0.20 | Back | Slams in on "Randi", hard stop at 46.40 |
| S20 | SFX | `special/dark-impact` | 42.60 | 0.7 | 0.9 | Front | Snap to boxing pose |
| S21 | SFX | `special/hit-impact` | 44.35 | 1.2 | 0.9 | Front | Flash on "chooskuntam" |
| S22 | SFX | `meme/funny-whoosh` | 44.50 | 0.6 | 0.6 | Front | All hands yank out of frame |
| S23 | SFX | `meme/rubber-duck-squeak` | 47.20 | 0.9 | 0.8 | Front | The panda's pinch, in silence. Then nothing until the cut to black at 48.40 |

**Rules:** no SFX lands on top of a word except the deliberate hits (S07, S12, S20, S21), which sit under the voice at the start of the word. The pinch squeak (S05, S07, S23) is the reel's running sound: the same squeak every time, so the panda's pinch at the end pays it off.

## F. Shot tracker

| Shot | Script | Direction | Audio | Animation | Approval |
|---|---|---|---|---|---|
| 01 | Approved | Approved | Approved | Assembled | Pending (Sam waived per-shot review) |
| 02 | Approved | Approved | Approved | Assembled | Pending (Sam waived per-shot review) |
| 03 | Approved | Approved | Approved | Assembled | Pending (Sam waived per-shot review) |
| 04 | Approved | Approved | Approved | Assembled | Pending (Sam waived per-shot review) |
| 05 | Approved | Approved | Approved | Assembled | Pending (Sam waived per-shot review) |
| 06 | Approved | Approved | Approved | Assembled | Pending (Sam waived per-shot review) |
| 07 | Approved | Approved | Approved | Assembled | Pending (Sam waived per-shot review) |
| 08 | Approved | Approved | Approved | Assembled | Pending (Sam waived per-shot review) |
| 09 | Cut | Cut | Cut | Cut | Removed at Sam's request |
| 10 | Approved | Approved | Approved | Assembled | Pending (Sam waived per-shot review) |
| 11 | Approved | Approved | Approved | Assembled | Pending (Sam waived per-shot review) |
| 12 | Approved | Approved | Approved | Assembled | Pending (Sam waived per-shot review) |
| 13 | Approved | Approved | Approved | Assembled | Pending (Sam waived per-shot review) |

## Shot 01 build notes (v1)

- **Objective:** hook: the warning to camera, a relative's hand caught mid-creep.
- **References:** `annoyed` pose (reference/cutout, rigged), `Room`, new shared prop `src/props/PinchHand.tsx` (sleeve colour 1, blue).
- **Opening:** medium shot, headband at (560, 720), 520 px wide; Sam talking. **Final frame (4.83 s, frame 145):** same framing pushed in 5%, Sam `annoyed`, leaning very slightly left, anger mark over her right temple, hand gone. `renders/shot-01-v1-last.png`.
- **Must-not:** no redrawn face, panda stays on her left shoulder, no head-only turns (they open the rig's neck seam).
- **QC v1:** identity, glasses, headband, earrings, hoodie and panda all match the reference art. Two fixes made before review: (1) the first hand read like a crab claw, redrawn as a hand with knuckles and nails; (2) the glare was a head turn that showed the rig's neck seam (a faint line and a doubled panda ear), now a whole-body lean. Known, pre-existing: while Sam talks the rig's small head wobble can still show a very faint seam line at the hair beside the panda's ear; reduced the wobble for this reel, it's hard to see at phone size.

## Delivery

Current: `working/cheek-retirement/renders/layers-v4/`, review copy `renders/preview-v4.mp4`. Times in the shot list and cue sheet above are v3 times (before the cut); from 32.95 s on, v4 runs 0.91 s earlier, and shot 09 is gone. `timeline.ts` holds the exact v4 timings.

First delivery: `working/cheek-retirement/renders/layers-v1/` (all 48.4 s from 0:00): `01-video-clean.mp4` (H.264 1080x1920 30 fps, no sound, no subtitles), `02-voice.wav`, `03-bgm.wav`, `04-sfx.wav`, `05-subtitles.mov/.srt` (English, transparent ProRes 4444), optional `05-subtitles-te.mov/.srt` (Tenglish). Review copy with subtitles and mix: `renders/preview-v1.mp4`. No end card.

## G. Revision log

| Date | Asked for | Shot | Change |
|---|---|---|---|
| 2026-12-09 | Cut "okka mee 99% kante" and "inka inta peddagayina kooda"; line 9 is "artham ayyindi" | Script lines 6, 8, 9 | Voice re-cut, script v2 |
| 2026-12-09 | Approved script, yes to the panda-pinch ending | All | Script locked; shot 13 added |
| 2026-12-09 | Approved direction | All | Direction locked |
| 2026-12-09 | Different BGM (Sam's uploaded tracks) and comedy pauses where needed | Audio, shots 04, 05, 08, 11, 12, 13 | Sound design v2: Sam's music, 5 pauses, voice-cut-v3 (46.09 s), shot times shifted, reel 48.4 s |
| 2026-12-09 | Remove the panda's paw shape: use the same hand build, small; remove the "Get it" line | 09, 13 | Panda pinches with a small chibi hand (PinchHand, bare, brown fur) on a leg from its far paw; "Artham ayyindi?" cut from voice (32.95 to 33.86 in v3, voice-cut-v4.wav) and shot 09 dropped; next line starts on "...cute ga"; reel 47.49 s; preview-v4, layers-v4 |
| 2026-12-09 | Panda's reach comes out of its eye: use the far paw | 13 | Leg starts at the far paw and curves under its chin; preview-v3, layers-v3 |
| 2026-12-09 | Hands don't touch the cheeks; remove the black pinch lines; panda paw and gravity shot look weird | 01, 03, 04, 08, 13 | Pinch lands on the blush; squish lines removed; gravity shot rebuilt as a "CHEEK SCIENCE" whiteboard doodle beside Sam (no rotated art); new panda leg; preview-v2, layers-v2 |
| 2026-12-09 | Make the pinching hand cute, not a claw; build all shots without per-shot review; no mouth or eye animation | All | Chibi hand in pastel knit sleeves (Sam's skin tone); all 13 shots built; characters fully still (no talk, blink or head turns); preview-v1, layers-v1 |
| 2026-12-09 | Music doesn't suit the rant and turn; keep for now, Sam swaps it in the edit; keep voice, BGM and SFX on separate layers | Audio | Sound approved as is; separate stems confirmed |
| 2026-12-09 | (my fix) 3 s of silence left at the end of the cut voice | Voice | Trimmed; `voice-cut-v2.wav` is 43.49 s (the first 43 s are identical to v1) |

## Open question for Sam

Shot 08 needs Sam lying down. There's no lying pose, so the plan is the `teary` art turned 90° on a pillow. If you'd rather have a proper drawn lying pose, add `half-lying.png` to `reference/` and I'll use it instead.
