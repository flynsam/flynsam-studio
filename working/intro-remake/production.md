# Intro remake ("Princess Mode OFF"): production file

## A. Overview

| | |
|---|---|
| Title | Channel intro, remake: "Princess Mode OFF" |
| Concept | Sam introduces themself as a real Disney princess with a cute sidekick. The Spider drops in, roasts the panda, mimics Sam's princess voice and taunts them until "princess mode" switches off. The fight is so wild it knocks the camera over. |
| Platform | Instagram Reels, YouTube Shorts |
| Aspect | 9:16, 1080x1920, 30 fps |
| Duration | about 34 s (re-timed to the real voice later) |
| Art direction | Flat 2D vector, clean outlines, Sam's half-body art, pink room |
| Tone | Sugary princess set-up, rude interruption, chaos |
| Language | Tenglish spoken, English subtitles (`--subs en,te`) |
| Script | `scripts/intro-remake.md` (v1, **approved** by Sam 2026-12-10) |
| Reference | Old intro (`working/intro/`, v3 render). Reference only; nothing is copied blindly. |
| Composition | `IntroRemake` (+ `IntroRemakeCaptions`) |
| Status | Stage 2 (scene direction) ready for Sam's review |

## B/C. Characters and assets

**Characters**
- `lead`: Sam + red panda on their left shoulder (viewer's right). Poses used, all existing: `smug` (01, 05), `pointSmile` (02), `surprised` (03), `annoyed` (04, 07), `teary` (06), `determined` (09, 10), `boxing` (10). **No new poses.** Still face, no mouth or eye animation (Sam's standing preference); motion comes from camera, body bounce and lean, and effects.
- `spider`: `src/characters/Spider.tsx`, on its silk thread from the top of frame, always on **viewer's left** of Sam (the panda owns the right). Expressions: `shocked`, `smirk`, `mock`, `laugh`, `dizzy`.
- **Panda:** baked into every pose. It can't act alone, so its moments are sold with camera (punch-in in 02), a heart pop, and the `boxing` pose where it's already in a fighting stance.

**Existing shared assets**: `Room` (pink wall, window, fairy lights), effects `Sparkles`, `Star4`, `Heart`, `AngerMark`, `SpeedLines`, `Impact`, `DustCloud`, `LensCrack`, `Flames`.

**One new shared prop (proposed)**: `src/props/PrincessSwitch.tsx`, a cute chibi toggle switch (pastel pink, rounded, little crown on the knob, warm-brown outline) that pops up beside Sam on "Princess mode..." and flips from ON (pink, sparkles) to OFF (grey, a puff of smoke) on "OFF". Reusable for any "mode off" gag. No text other than tiny ON / OFF on the switch.

## Shot list

Times are target reel seconds from the approved script; everything is re-timed once Sam's voice is in.

| Shot | Time | Dur | Line | Description |
|---|---|---|---|---|
| 01 | 0.0 to 3.2 | 3.2 | 1 | **Hook, the claim.** Medium shot, Sam centred, `smug`. Frame opens on the empty pink room; at 0.1 Sam springs up from below frame with a squash-and-stretch bounce, sparkles twinkle round the head. Fairy lights twinkle. Line 1 straight to camera. Tiny happy bob on "princess". |
| 02 | 3.2 to 6.8 | 3.6 | 2 | **The sidekick.** Cut to `pointSmile` (Sam points at the panda). On "idigo!" (5.9) quick punch-in to 1.4x about the panda (ears fully in frame), heart pops above it, little squash bounce of the whole figure. Hold. |
| 03 | 6.8 to 11.7 | 4.9 | 3, 4 | **The Spider drops in.** 6.8: freeze for 2 frames, record scratch, sparkles vanish, camera snaps back to 1.0x. Sam to `surprised`. The Spider zips down on its thread at viewer's left, level with Sam's head, bounces and settles, slowly spinning (`shocked` → `smirk`). Line 3: legs fold like crossed arms, looking the panda up and down. Line 4: small punch-in (1.15x, two-shot) on "princess anta", Spider `mock` with an eye roll. |
| 04 | 11.7 to 14.6 | 2.9 | 5 | **Shoo.** Hard cut to `annoyed`, quick zoom 1.25x about the point between Sam and panda, anger mark pops on the temple. Sam leans toward the Spider on "Po ra!" (13.3) with a flick; the Spider gets swept off and swings out of frame left like a pendulum (13.6 to 14.2), camera pulls back to 1.0x. |
| 05 | 14.6 to 17.6 | 3.0 | 6 | **Princess mode again.** `smug`, a tiny "ahem" settle (shoulders up and down), sparkles come back, music resumes. Gentle push-in toward 1.1x. Bob on "cute little princess". |
| 06 | 17.6 to 20.3 | 2.7 | 7 + pause | **The mimic.** The Spider swings back in **upside down** from the left, `mock`, eyelashes fluttering, swaying side to side on the thread (line 7). Sparkles die. 19.2: Sam to `teary`, lip-wobble beat sold by a slow push-in and a tiny tremble of the whole figure; colour dips slightly blue. Silence except the sad trombone. |
| 07 | 20.3 to 22.2 | 1.9 | 8 | **Snap.** Hard cut to `annoyed`, white flash, screen shake, `Flames` rise in the background, anger mark. Spider flips upright, `shocked`, then `laugh`. |
| 08 | 22.2 to 25.2 | 3.0 | 9 | **The taunt.** The Spider (`laugh`) rocks on its thread and dangles **toward camera** (grows from 1.0 to 1.5x scale, overlapping Sam a little), so it fills the left of frame on "pinsess?". Sam stays `annoyed` behind, flames low. |
| 09 | 25.2 to 27.8 | 2.6 | 10 | **"Princess mode... OFF."** Cut to `determined`, Spider swings back to its spot. Slow push-in with a vignette closing in. On "Princess mode..." the `PrincessSwitch` pops up at viewer's left of Sam, ON and sparkling. Beat. On "OFF" (27.2): the switch flips, puff of smoke, the frame flashes, flames blast up, knuckle crack, fairy lights flicker off. Spider `shocked`. |
| 10 | 27.8 to 30.4 | 2.6 | none | **The fight.** Sam lunges toward the Spider: `boxing` alternating with `determined` every 4 to 5 frames, speed lines, impact stars, punch-in shakes. From 28.6 a cartoon `DustCloud` swallows both, with fists, Spider legs and stars popping out of it, panda tail flicking out once. |
| 11 | 30.4 to 34.0 | 3.6 | none | **The camera falls.** 30.4: a fist flies straight at the lens, big impact frame, white flash. The frame spins and drops, landing rotated 90° (lying on its side, 30.5 to 31.0) with a bounce and a `LensCrack` across the screen. The dust cloud keeps fighting sideways in the background, muffled. Spider `dizzy` pops out once. Hold, then fade to black 33.4 to 34.0. No channel name. |

## AV script

| Shot | AUDIO | VISUAL |
|---|---|---|
| 01 | Light, cheeky BGM starts. Sparkle shine on the pop-up. Sam: "Hello! Nenu oka Disney princess ni." | Sam springs up, sparkles, smug to camera. |
| 02 | Sam: "Proof? Princess ki cute sidekick undaali kada... idigo!" Cute pop on the heart. | Points at the panda, punch-in, heart. |
| 03 | Record scratch, music stops. Drop zip. Spider: "Abbo! Adi bomma panda ra." "Bomma ni pettukoni princess anta!" | Freeze, Spider drops, Sam surprised, Spider smirks then rolls its eyes. |
| 04 | Anger pop. Sam: "Rey! Ninnu evadu pilichaadu? Po ra!" Whoosh as the Spider swings out. | Annoyed punch-in, anger mark, shoo, Spider pendulums away. |
| 05 | Music back. Sparkle. Sam: "Ahem... anyway. I am a cute little princess." | Smug reset, sparkles, gentle push-in. |
| 06 | Whoosh in. Spider (squeaky): "Cute lill pinsess~" Music cuts. Silence, sad trombone. | Upside-down Spider flutters lashes; Sam teary, slow push-in. |
| 07 | Flash hit, rumble. Sam: "Nenu alaa annaanaa?!" | Snap to annoyed, shake, flames. |
| 08 | Spider giggles. Spider: "Aww, kopam vachindaa? Em chestav, pinsess?" | Spider laughs and swings into camera. |
| 09 | Low tension riser. Sam: "Em chestaanaa? Princess mode... OFF." Switch click, knuckle crack, big hit. | Determined, push-in, switch pops up, flips OFF, flames blast. |
| 10 | Fight music kicks in. Punches, squeaks, cartoon fight sounds. | Lunge, punches, speed lines, dust cloud. |
| 11 | Big punch, glass crack, thud. Music stops. Muffled punches, then silence. | Fist into lens, camera falls sideways and cracks, fight continues, fade to black. |

## D. Continuity

- **Sam:** centred, head anchored at the same spot in every pose (`leadPoseBox`), so pose swaps don't jump. Closer framings are camera scales on the same layout.
- **Zooms:** about a point between Sam and the panda (Work Focus used (820, 1050), max about 1.42x) so the **panda's ears stay in frame**. Never zoom about Sam's face alone.
- **Spider:** always viewer's left, thread from the top of frame. Exits left in 04, re-enters left (upside down) in 06, upright from 07. Grows toward camera only in 08 and returns to its normal size and spot at the start of 09.
- **Screen direction:** Sam faces camera throughout; the shoo (04) and lunge (10) both go to screen left, toward the Spider.
- **Background:** pink `Room` in every shot. Daylight; slight blue dip in 06; flames behind Sam in 07 to 09 (low in 08); fairy lights go off on "OFF" and stay off.
- **Sparkles:** on in 01, 02 (to 6.8), 05 (to 17.6), the switch in 09 only. Off everywhere else.
- **Shot endings and openings:** 01 ends smug at 1.0x, 02 opens on the same framing. 02 ends at 1.4x on the panda; 03 snaps back to 1.0x on its first frame. 04 ends at 1.0x with Spider gone; 05 opens there. 05 ends at 1.1x; 06 continues the same framing. 07 to 09 are one continuous medium shot. 10 ends inside the dust cloud at 1.0x; 11 opens on that frame before the fist hits.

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
| 09 | Approved | Ready for Review | Not Started | Not Started | Pending |
| 10 | Approved | Ready for Review | Not Started | Not Started | Pending |
| 11 | Approved | Ready for Review | Not Started | Not Started | Pending |

## G. Revision log

| Date | Asked for | Shot | Change |
|---|---|---|---|
| 2026-12-10 | "Remake the intro by running full pipeline, change dialogue to make it more catchy." Script v1 approved ("yeah okay go ahead"). | all | Script rewritten (34 s, new catchphrase "Princess mode... OFF."). Shot list and AV script written. |
