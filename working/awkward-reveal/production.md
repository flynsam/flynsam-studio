# The Awkward Reveal: production file

## A. Overview

| | |
|---|---|
| Title | The Awkward Reveal |
| Concept | Sam roasts a friend for using a cringe app. Deadpan: "It's your phone." Sam freezes, forces a smile, says "Anyway..." and flees so fast the red panda is left floating in mid-air, where it judges us and then falls. |
| Platform | Instagram Reels, YouTube Shorts |
| Aspect | 9:16, 1080x1920, 30 fps |
| Target duration | About 16 s on script timing; re-timed to Sam's recording |
| Art direction | Flat 2D vector, warm-brown outlines, Sam's half-body art, pink room (`Room.tsx`). Phone insert is a clean close-up on a soft pink blur. |
| Tone | Relatable cringe comedy, snappy cuts, one hard freeze |
| Language | **Open:** Tenglish or English (Sam records). English subtitles only, at the top of the frame. |
| Script | `scripts/awkward-reveal.md`, draft 1, waiting on Sam |
| Composition | `AwkwardReveal` (to be built in `working/awkward-reveal/`) |
| Status | Stage 1 (script) and stage 2 draft (shot list) ready for Sam. Nothing animated yet. |

## B/C. Characters and assets

**Characters**
- `lead`: Sam with the red panda on their left shoulder (viewer's right). Still art, no mouth or eye animation.
  - New shared poses needed (prompts in `new-poses.md`): `laughPoint`, `frozenLaugh`, `awkwardSmile`, `sneakAway`.
  - New panda-only art: `panda-deadpan`, `panda-uh-oh` (standalone red panda; first panda-only art in the library).
- **Friend:** proposal is an off-screen chibi hand (Sam's skin tone, round and soft, a different sleeve colour, mint) holding the phone in from frame-left. Line 2 as a deadpan speech bubble from off-screen. Waiting on Sam.
- `spider`: not used (alternative for the friend).

**New shared assets to draw in code**
- `src/props/Phone.tsx`: chibi smartphone, pastel pink case, screen states: app glow (seen only from behind in shot 01), lock screen with Sam's selfie wallpaper (a cutout of `pointSmile`), time 9:41.
- `src/props/FriendHand.tsx`: off-screen friend's hand, mint sleeve, holds and taps the phone.
- `src/effects/DustPuff.tsx`: cartoon dust cloud left behind by a zip-out exit.
- Reuse: `Room`, `LeadRig`, `SpeedLines`, `Impact`, `Sparkles`.

## Shot list (draft, stage 2)

| Shot | Time | Dur | Line | Description |
|---|---|---|---|---|
| 01 | 0.0 to 3.5 | 3.5 | 1 | **The roast.** Medium shot, Sam centre-right in the pink room. The friend's hand slides the phone in from frame-left (back of the phone to camera, screen to Sam). Sam leans in (`blank` or `surprised` for 0.4 s), then snaps to `laughPoint`, pointing at the phone, laughing body shake. Panda leans in curious (baked in). Quick punch-in on "THIS". |
| 02 | 3.5 to 6.0 | 2.5 | 2 | **The reveal.** Record scratch, hard cut to an insert: the phone big in frame, the hand turns it round and taps the side button, the lock screen lights up: Sam's own selfie with the panda, "9:41". Deadpan bubble "It's your phone." (1.2 s). Cut back to the shot 01 framing: Sam in `frozenLaugh`, total freeze, slow 3% zoom. |
| 03 | 6.0 to 9.0 | 3.0 | 3 | **Processing.** Close-up (zoom about the point between Sam and panda, panda fully in frame), `awkwardSmile`, slow push-in, crickets. "Hehe..." at about 7.2 s with a tiny shoulder shrug bounce. Panda's judgemental side-eye is the button of the shot. |
| 04 | 9.0 to 12.5 | 3.5 | 4 | **The escape.** Back to medium. Sam's hand-side snatch: the phone zips out of the friend's hand (hand left empty, fingers twitch). Swap to `sneakAway` facing right. "Anyway..." Two casual steps (body bob, slides right about 120 px per step). Beat. Then ZIP: smear and speed lines, she's gone off frame-right, a dust puff, and the panda stays floating where her shoulder was. |
| 05 | 12.5 to 16.0 | 3.5 | none | **Panda's verdict.** Hold on the floating panda in the empty room (`panda-deadpan`), dust settling. It stares into the camera (0.8 s), slow disappointed head shake (whole sprite rocks, 1 s), swap to `panda-uh-oh`, it looks down (0.5 s), back at camera for a frame, then drops out of frame. Off-screen thud. Hard cut to black. |

**Proposed ending** is shot 05 above; alternatives are in the script file. Waiting on Sam.

## D. Continuity

- Friend is always off frame-left; Sam faces and exits to frame-right (away from the friend).
- Panda on Sam's left shoulder (viewer's right) in every Sam pose; in shot 05 the panda floats at the exact screen spot of that shoulder in shot 04's last frame.
- The phone has a pastel pink case in every shot (it's Sam's).
- Shot 02 insert cuts back to the exact shot 01 framing.
- Pink room, same daytime lighting throughout; shot 05 is the empty room.

## E. Audio cue sheet (draft, stage 3 after the script is locked)

| Cue | Shot | Type | Library ID | Notes |
|---|---|---|---|---|
| S01 | 01 | SFX | `meme/funny-whoosh` | phone slides in |
| S02 | 01 | SFX, low | `meme/cartoon-laugh` | under Sam's laugh, optional |
| S03 | 02 | SFX | `meme/record-scratch-stop` | hard cut to the insert, BGM stops |
| S04 | 02 | SFX | `special/pop` | lock screen lights up |
| S05 | 02 to 03 | SFX | `meme/crickets` | under the freeze and "Hehe..." |
| S06 | 03 | SFX | `special/awkward-realise` or `meme/awkward-pause` | on the forced smile |
| S07 | 04 | SFX | `special/swoosh-4` | phone snatch |
| S08 | 04 | SFX | `meme/cartoon-run` | the zip-out |
| S09 | 04 | SFX | `special/hard-whoosh` | exit, with the dust puff |
| S10 | 05 | SFX | `meme/funny-fall` then `meme/funny-bonk` | the drop and off-screen thud |
| BGM | 01 | Music | a light playful loop from `public/assets/audio/music/` | 0 to 3.5 s only, cut dead by the record scratch, silence after |

## F. Shot tracker

| Shot | Script | Direction | Audio | Animation | Approval |
|---|---|---|---|---|---|
| 01 | Ready for Review | Ready for Review | In Progress | Not Started | Pending |
| 02 | Ready for Review | Ready for Review | In Progress | Not Started | Pending |
| 03 | Ready for Review | Ready for Review | In Progress | Not Started | Pending |
| 04 | Ready for Review | Ready for Review | In Progress | Not Started | Pending |
| 05 | Ready for Review | Ready for Review | In Progress | Not Started | Pending |

## G. Revision log

| Date | Asked by Sam | Shot | Change |
|---|---|---|---|
| 2026-12-14 | New reel from ChatGPT script, adapt to studio | all | Draft 1: ending proposed, friend as off-screen hand, escape as half-body zip-out, 6 new poses listed |
