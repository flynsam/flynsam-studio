# Work Focus: proposed new poses for Sam (waiting on Sam's art)

Each pose goes into the shared library so later reels can use it (`public/assets/characters/lead/reference/half-<name>.png`, white background, then `bash tools/build_lead.sh`).

Give your image generator one or two of your existing poses (for example `half-determined.png` and `half-blank-stare.png`) as reference images with each prompt, so the face, hair and panda stay identical.

**Shared prompt start (use for all three):**
> Same character as the reference images, identical design: chibi anime girl, waist-up half-body, front-facing, centred, plain white background. Long wavy dark-brown/black hair past the waist, red headband, black rectangular glasses, red eyes, gold cone pendant earrings, oversized pale-pink hoodie with drawstrings, soft blush, thick warm-brown line art, flat colours, clean outlines. A small red panda sits on her left shoulder (viewer's right), paws over her shoulder, tail hanging behind. Same art style, proportions, colours and framing as the reference.

**Negative / must-not:** no redesign of the face, hair, glasses or hoodie; no full body; no background; no text; panda stays on the left shoulder (viewer's right) and keeps its exact design.

| Pose name | Where it goes | Add to the shared prompt |
|---|---|---|
| `half-focus-strain` | Shot 04, "focus, focus, focus" | Trying very hard to concentrate: both index fingers pressed to her temples, eyes squeezed half shut, brows furrowed, lips pressed tight, a tiny sweat drop. The red panda copies her, paws on its own temples, eyes squeezed. |
| `half-singing` | Shot 02, "work, work... na na na" | Happily singing and vibing instead of working: eyes closed in a happy curve, mouth open mid-song, head tilted, one hand up holding a pen like a microphone. The red panda dances on her shoulder with both paws in the air, eyes closed, tiny music notes near it. |
| `half-dozing` | Shot 05, drifting off to sleep | Falling asleep sitting up: eyes closed, head drooping to one side, mouth slightly open, a small drool line. The red panda leans in and pokes her cheek with one paw, looking annoyed, trying to wake her up. |

Once the PNGs are in, I'll swap them into shots 02, 04 and 05 and re-render. Nothing else in the reel changes.
