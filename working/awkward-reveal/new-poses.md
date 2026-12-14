# The Awkward Reveal: new poses for Sam to draw

None of the shared poses fit these beats (checked: pointSmile, surprised, blank, smug, annoyed, focusStrain, singing, dozing, breathing, slapped and the katana set). Each new pose goes into the shared library (`public/assets/characters/lead/reference/half-<name>.png`, white background), so later reels get them too.

Give your image generator two existing poses as reference images with each prompt (for example `half-point-smile.png` and `half-surprised-shrug.png`), so the face, hair and panda stay identical.

**Shared prompt start (Sam poses 1 to 4):**
> Same character as the reference images, identical design: chibi anime girl, waist-up half-body, centred, plain white background. Long wavy dark-brown/black hair past the waist, red headband, black rectangular glasses, red eyes, gold cone pendant earrings, oversized pale-pink hoodie with drawstrings and kangaroo pocket, soft blush, thick warm-brown line art, flat colours, clean outlines. A small red panda sits on her left shoulder (viewer's right), paws over her shoulder, tail hanging behind. Same art style, proportions, colours and framing as the reference.

**Negative / must-not:** no redesign of the face, hair, glasses or hoodie; no full body; no background; no text; no phone in her hands unless the prompt says so; the panda stays on her left shoulder (viewer's right) and keeps its exact design.

| # | Pose name | Shot | Add to the shared prompt |
|---|---|---|---|
| 1 | `half-laugh-point` | 01, "You use THIS app?!" | Bursting out laughing: eyes squeezed shut in happy upside-down curves, mouth wide open laughing, tiny tear of laughter at one eye, leaning slightly forward, her right arm stretched out pointing to the viewer's left at something off-frame. The red panda leans the same way, eyes wide and curious, looking where she points. |
| 2 | `half-frozen-laugh` | 02, after "It's your phone." | Laugh frozen mid-way: the same wide laughing mouth now stiff and stuck, eyes suddenly wide open with tiny pupils, pointing arm still out but limp, one big sweat drop on her temple, face slightly pale with blue lines on the forehead. The red panda freezes too, eyes wide, ears up. |
| 3 | `half-awkward-smile` | 03, "Hehe..." | Painfully awkward: the tiniest forced closed-mouth smile, eyes looking sideways to the viewer's right, avoiding eye contact, shoulders raised up to her ears, hands clasped together at her chest, two sweat drops. The red panda has turned to face her, half-closed judgemental eyes, flat mouth, clearly unimpressed. |
| 4 | `half-sneak-away` | 04, "Anyway..." | Side view, turned to face the viewer's right, mid-step as if casually walking away, waist-up. She hugs a smartphone (pastel pink case) to her chest with both hands, nose up, eyes closed in fake calm, little sweat drop. The red panda on her shoulder is looking back over its shoulder at the viewer with a deadpan face. Same character, same proportions, only the angle changes. |

**Panda-only prompt start (poses 5 and 6):**
> The same red panda as the reference images, identical design, alone, no girl, plain white background, centred, flat colours, thick warm-brown line art. Its front paws are stretched out and bent as if still holding onto a shoulder that is no longer there, its tail hanging down. Same art style and colours as the reference.

| # | Pose name | Shot | Add to the panda prompt |
|---|---|---|---|
| 5 | `panda-deadpan` | 05, the stare and head shake | Facing the viewer, staring straight into the camera, half-closed deadpan eyes, tiny flat mouth, deeply disappointed. |
| 6 | `panda-uh-oh` | 05, before the drop | Looking straight down below itself, eyes wide, tiny "o" mouth, one small sweat drop, just realising there is nothing under it. |

Save them as `half-laugh-point.png`, `half-frozen-laugh.png`, `half-awkward-smile.png`, `half-sneak-away.png`, `panda-deadpan.png` and `panda-uh-oh.png`, and drop them in the thread or in `public/assets/characters/lead/reference/`. I'll cut them out and rig them.

Motion notes (no mouth or eye animation): the laugh is a body shake, the freeze is a hard hold with a slight zoom, the head shake is the whole panda sprite rocking left and right, the walk is a body bob on each step, the zip is a smear plus speed lines and a dust puff.
