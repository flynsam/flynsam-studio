# Channel intro: "Cute little princess"

- **Status:** draft for Sam's approval
- **Length:** about 40 s (with room for voice-over)
- **Format:** vertical 9:16, 1080x1920, 30 fps
- **Language:** Telugu written in English letters, kept as Sam wrote it
- **Cast:**
  - **Sam:** our lead, half-body. The red panda sits on her shoulder and copies her mood.
  - **Panda:** Sam's sidekick. No lines, only reactions.
  - **Spider:** a recurring pest. A gray fluff ball with big eyes, a wide mouth and 8 skinny legs. Cheeky, nasal, sing-song voice.
- **Voice-over:** Sam records all lines later. Each line below has a target length; the animation leaves about 0.5 s of breathing room after every line so the VO can be slotted in. Lip movement is a simple open/close loop timed to these lengths and can be re-timed to the real VO.

Pose names refer to `src/characters/lead.ts`: `smug`, `determined`, `teary`, `surprised`. Poses marked **NEW** don't exist yet (see the end of this file).

---

## Scene 1: The princess (0:00 to 0:08)

**Setting:** Sam's cosy room. Pastel pink wall, a window with soft daylight, fairy lights along the top. Gentle bed-room ambience.

| # | Time | Visual and animation | Pose | Line | Sound |
|---|---|---|---|---|---|
| 1.1 | 0:00 | Fade from white. Sam pops up from the bottom of frame with a springy bounce. Sparkles twinkle around her head. | `smug` (proud smile) | | Light, playful music starts. Sparkle "ting". |
| 1.2 | 0:01 | Little head tilt, sparkles keep twinkling. | `smug` | **SAM:** "Hello! Nenu oka Disney princess ni." (≈2.5 s) | |
| 1.3 | 0:04 | Sam leans in toward camera, eyebrow raise. | `smug` | **SAM:** "Nijanga! Proof kavala?" (≈1.5 s) | |
| 1.4 | 0:06 | Sam points at the panda on her shoulder. Camera does a quick push-in on the panda; a heart pops above it and the panda wiggles. | **NEW** `point-smile` | **SAM:** "Naa daggara side-kick cute animal undi, choodu!" (≈2.5 s) | Cute "boing" on the heart. |

## Scene 2: The spider drops in (0:09 to 0:15)

| # | Time | Visual and animation | Pose | Line | Sound |
|---|---|---|---|---|---|
| 2.1 | 0:09 | Music cuts with a record scratch. The Spider drops down from the top of frame on a silk thread, stops with a bounce next to Sam's head and dangles, slowly spinning. | Sam: `surprised` | | Record scratch, "zip" for the drop. |
| 2.2 | 0:10 | Spider looks the panda up and down with half-closed eyes; its legs fold like crossed arms. | Spider: `smirk` | **SPIDER:** "Abbo! Adi bomma panda ne kadaa." (≈2 s) | |
| 2.3 | 0:12 | Spider rolls its eyes. Panda looks offended (it mirrors Sam). | Spider: `smirk` | **SPIDER:** "Edo real pet unnattu maatladthav." (≈2 s) | |

## Scene 3: Get out (0:15 to 0:19)

| # | Time | Visual and animation | Pose | Line | Sound |
|---|---|---|---|---|---|
| 3.1 | 0:15 | Quick zoom onto Sam. A red anger mark (cross-vein) pops on her temple. She shoos the Spider with a flick. | `determined` (or **NEW** `annoyed`) | **SAM:** "Rey! Evadra ninnu raanichindi ikkadiki? Po ra, po!" (≈3 s) | Anger "pop". |
| 3.2 | 0:18 | The Spider swings out of frame like a pendulum. | | | Whoosh. |

## Scene 4: Back to princess mode (0:19 to 0:23)

| # | Time | Visual and animation | Pose | Line | Sound |
|---|---|---|---|---|---|
| 4.1 | 0:19 | Sam turns back to camera, fixes her hair, and the sparkles come back. Music resumes. | `smug` | **SAM:** "So yeah... I am a cute little princess." (≈2.5 s) | Sparkle "ting". |

## Scene 5: The mimic (0:23 to 0:28)

| # | Time | Visual and animation | Pose | Line | Sound |
|---|---|---|---|---|---|
| 5.1 | 0:23 | The Spider swings back in upside-down, flutters its eyelashes and sways side to side, mocking her. | Spider: `mock` | **SPIDER:** "Cute lill pinsess~" (≈1.5 s, squeaky and exaggerated) | Squeaky honk. |
| 5.2 | 0:25 | Sam's face drops. Her lip wobbles and she tears up for a beat (comedy pause). | `teary` | | Sad trombone "wah". |
| 5.3 | 0:26 | Snap to anger: the screen shakes and red flames flicker in the background. | `determined` | **SAM:** "Rey, nenu ala annana? Nee baadha enti? Po ikkadi nunchi!" (≈3 s) | Rumble. |

## Scene 6: The taunt (0:29 to 0:33)

| # | Time | Visual and animation | Pose | Line | Sound |
|---|---|---|---|---|---|
| 6.1 | 0:29 | The Spider laughs, rocking on its thread, and dangles closer to the camera. | Spider: `laugh` | **SPIDER:** "Lill pinswess... aww, kopam vasthundaa? Em chesthav?" (≈3 s) | Giggle. |

## Scene 7: The fight and the camera fall (0:33 to 0:40)

| # | Time | Visual and animation | Pose | Line | Sound |
|---|---|---|---|---|---|
| 7.1 | 0:33 | Sam cracks her knuckles and the panda gets into a boxing stance too. | `determined` | **SAM:** "Em chesthana? Ra ra, chooskundam da!" (≈2.5 s) | Knuckle crack. Music speeds up. |
| 7.2 | 0:36 | Sam lunges and throws a flurry of punches: quick zoom-ins, speed lines and impact stars. A cartoon dust cloud swallows her and the Spider, with fists, legs and stars popping out of it. | **NEW** `boxing` (or `determined` with a punch shake) | | Punches "pow pow pow", spider squeaks. |
| 7.3 | 0:38 | A stray punch hits the camera. The frame tilts and spins, falls, and lands sideways with a crack across the "lens". The fight is now sideways and still going in the background. | | | Big thud, glass crack. Music stops. |
| 7.4 | 0:39 | The cracked frame holds, then the channel name slides in. | | | Final "ding". |
| | 0:40 | End. | | | |

---

## What's needed before animation

**Poses for Sam.** The script uses the four reference poses. These extra half-body poses would make it land better, ideally drawn in the same style, PNG with a transparent background:

1. `point-smile`: happy, pointing at the panda (Scene 1.4).
2. `annoyed`: frowning, shooing gesture (Scene 3). `determined` works as a fallback.
3. `boxing`: fists up mid-punch (Scene 7). `determined` plus a shake works as a fallback.

Without these I'll use the fallbacks and motion (shakes, zooms, effects) to sell the moments.

**Other questions:**
- **Channel name** for the end card (Scene 7.4).
- **Voices:** will Sam voice the Spider too, or should it get its own voice?
- **Background music and sound effects:** Sam can supply tracks, or I'll make simple placeholder sounds that can be swapped later.
