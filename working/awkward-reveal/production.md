# The Awkward Reveal: production file

## A. Overview

| | |
|---|---|
| Title | The Awkward Reveal |
| Concept | Sam roasts a friend for using a cringe app. Deadpan: "It's your phone." Sam freezes, forces a smile, says "Anyway..." and flees so fast the red panda is left floating in mid-air, where it judges us and then falls. |
| Platform | Instagram Reels, YouTube Shorts |
| Aspect | 9:16, 1080x1920, 30 fps |
| Target duration | 21.8 s, timed to Sam's recording (rev 4) |
| Art direction | Flat 2D vector, warm-brown outlines, Sam's half-body art, pink room (`Room.tsx`). Phone insert is a clean close-up on a soft pink blur. |
| Tone | Relatable cringe comedy, snappy cuts, one hard freeze |
| Language | Sam's recording: Tenglish and English mix ("Idigo", "Bro, asli app evaranna use chestara? That's so embarrassing!", "Idi nee phone", "Hehe", "Anyways"). Sam voiced the friend too. English subtitles only, at the top; the friend's lines are English bubbles in the picture and are not in the subtitle layer. |
| Script | `scripts/awkward-reveal.md`, draft 1. Sam: "go ahead and make the reel" (2026-12-14) with the recommended ending and friend. |
| Composition | `AwkwardReveal` and `AwkwardRevealCaptions` (code in `working/awkward-reveal/`) |
| Status | Rev 4 (2026-12-16): synced to Sam's voice recording, cleaned. Preview v5 and layers-v4 exported with the real voice. Waiting on Sam's review and "push it". |

## B/C. Characters and assets

**Characters**
- `lead`: Sam with the red panda on their left shoulder (viewer's right). Still art, no mouth or eye animation.
  - **New shared poses added by this reel (Sam's art, 2026-12-14),** cut out, rigged, in `LEAD_EMOTIONS`: `laughPoint` (01), `frozenLaugh` (02), `awkwardSmile` (03, 04 start), `sneakAway` (04; side view, burgundy phone baked in; drawn with its own head anchor `SNEAK_HEAD`).
  - **New panda-only art** (Sam's redraw with cream belly; the first pair was rejected as inconsistent): `pandaPose("deadpan")`, `pandaPose("uhOh")`. Shots 04 end and 05.
- **Friend:** off-screen chibi hand in a mint sleeve (`src/props/FriendHand.tsx`) holding the phone in from frame-left. Line 2 is a deadpan speech bubble from off-screen.
- `spider`: not used (alternative for the friend).

**New shared assets to draw in code**
- `src/props/Phone.tsx`: chibi smartphone, **burgundy case** (Sam), back with camera bump, front with a lock screen (Sam's `pointSmile` selfie as wallpaper, time 9:41 only, no date: rev 3), `flip` to turn it round, `wake` to light it.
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
- The phone has the burgundy case in every shot (it's Sam's; matches the phone in the `sneakAway` art).
- Shot 02 insert cuts back to the exact shot 01 framing.
- Pink room, same daytime lighting throughout; shot 05 is the empty room.
- Rev 2: a light-wood desk (`Desk`, y 1640) sits in front of Sam in every room shot, so the half-body art never floats. It stays in shot 05 under the floating panda.

## E. Audio cue sheet (built; exact values in `timeline.ts`)

| Cue | Shot | Type | Library ID | Notes |
|---|---|---|---|---|
| S01 | 01 | SFX | `meme/funny-whoosh` | phone slides in |
| S02 | 01 | SFX, low | `meme/cartoon-laugh` | under Sam's laugh (0.22, cut at 1.6 s); drop it if Sam's real laugh carries |
| S03 | 02 | SFX | `meme/record-scratch-stop` | hard cut to the insert, BGM stops |
| S04 | 02 | SFX | `special/pop` | lock screen lights up |
| S05 | 02 to 03 | SFX | `meme/crickets` | under the freeze and "Hehe..." |
| S06 | 03 | SFX | `special/awkward-realise` or `meme/awkward-pause` | on the forced smile |
| S07 | 04 | SFX | `special/swoosh-4` | phone snatch |
| S08 | 04 | SFX | `meme/cartoon-run` | the zip-out |
| S09 | 04 | SFX | `special/hard-whoosh` | exit, with the dust puff |
| S10 | 05 | SFX | `meme/funny-fall` then `meme/funny-bonk` | the drop and off-screen thud |
| BGM1 | 01 | Music | `bouncy-happy-groove-118bpm-2m40s` (0.08) | 0 to 3.5 s, cut dead by the record scratch |
| BGM2 | 04 | Music | `playful-pluck-intro-83bpm-14s` (0.12) | 9.4 to 11.55 s under the "casual" walk-away, cut by the zip. Silence everywhere else |

## F. Shot tracker

| Shot | Script | Direction | Audio | Animation | Approval |
|---|---|---|---|---|---|
| 01 | Approved | Approved | Ready for Review | Ready for Review | Pending |
| 02 | Approved | Approved | Ready for Review | Ready for Review | Pending |
| 03 | Approved | Approved | Ready for Review | Ready for Review | Pending |
| 04 | Approved | Approved | Ready for Review | Ready for Review | Pending |
| 05 | Approved | Approved | Ready for Review | Ready for Review | Pending |

## G. Revision log

| Date | Asked by Sam | Shot | Change |
|---|---|---|---|
| 2026-12-14 | New reel from ChatGPT script, adapt to studio | all | Draft 1: ending proposed, friend as off-screen hand, escape as half-body zip-out, 6 new poses listed |
| 2026-12-14 | Burgundy phone case; 6 poses; "make the reel" | all | Built all 5 shots; phone prop burgundy |
| 2026-12-14 | "save all the poses to character library", then "dont add the panda one its inconsistent" | 04, 05 | 4 Sam poses in the library; first panda pair pulled; Sam's redrawn panda pair (cream belly) added and used |
| 2026-12-14 | "add a wait at the starting before laughing, maybe a dialogue bubble 'here' from friend; only english subtitles in the reel; render layers" | 01, all | +1.5 s at the start: phone in, "Here." bubble, Sam leans in curious, then the laugh; everything after shifted 1.5 s (17.8 s). Bubbles English only. Layers-v1 exported with --subs en |
| 2026-12-14 | "character is floating in first scene can you add something there" | all room shots | Desk in front of Sam (shared `Desk` prop) in shots 01 to 05; preview v3, layers-v2 |
| 2026-12-14 | "remove the date from phone screenshot just the time" | 02 | Date removed from the lock screen (`Phone.tsx`); preview v4, layers-v3 |
| 2026-12-16 | "this is the audio for awkward reel. remove unnessary noise and syn with the animation" | all | Voice cleaned (`voice/clean.sh`: trim, high-pass, FFT denoise, gate, EQ, 2:1 comp, -16 LUFS, click muted); reel time = raw - 1.9 s. All shots re-timed to the take (21.8 s): long laugh in 01, scratch at 8.6, "Idi nee phone" bubble on Sam's line, hehe close-up, anyway walk, zip 16.95, panda 18.0. Subtitles split into Sam's real lines. Cartoon-laugh SFX dropped (Sam's own laugh), crickets lowered. Preview v5, layers-v4 |
