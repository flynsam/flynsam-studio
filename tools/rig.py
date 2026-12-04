"""Split each cut-out pose into a head layer and a body layer for simple rigging.

Usage: python3 tools/rig.py
Reads src/characters/lead-rig.json (hand-placed landmarks) and the cut-outs in
public/assets/characters/lead/reference/cutout/, writes
public/assets/characters/lead/reference/rig/<pose>-head.png and -body.png, and
adds the sampled skin colour to the rig JSON.

The head layer fades out just under the chin. The body layer is fully opaque a
little above that line, so the overlap hides the seam when the head tilts.
The panda box always stays on the body layer.
"""
import json
import os

import numpy as np
from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), "..")
RIG = os.path.join(ROOT, "src/characters/lead-rig.json")
SRC = os.path.join(ROOT, "public/assets/characters/lead/reference/cutout")
OUT = os.path.join(ROOT, "public/assets/characters/lead/reference/rig")
FEATHER = 22
PANDA_FEATHER = 45


def ramp(v, a, b):
    return np.clip((v - a) / (b - a), 0, 1)


def main():
    rig = json.load(open(RIG))
    os.makedirs(OUT, exist_ok=True)
    for pose, cfg in rig.items():
        if pose.startswith("_"):
            continue
        img = Image.open(os.path.join(SRC, pose + ".png")).convert("RGBA")
        a = np.asarray(img).astype(np.float32)
        h, w = a.shape[:2]
        yy, xx = np.mgrid[0:h, 0:w]
        seam = cfg["seamY"]
        px, py = cfg["panda"]

        in_panda = ramp(xx, px - PANDA_FEATHER, px + PANDA_FEATHER) * ramp(yy, py - PANDA_FEATHER, py + PANDA_FEATHER)
        head = (1 - ramp(yy, seam - FEATHER, seam + FEATHER)) * (1 - in_panda)
        # body: everything except the solid part of the head
        # keep the body solid wherever the head is even slightly see-through
        body = 1 - ((yy < seam - FEATHER - 4) & (in_panda <= 0.0)).astype(np.float32)

        for name, m in (("head", head), ("body", body)):
            layer = a.copy()
            layer[..., 3] *= m
            Image.fromarray(layer.astype(np.uint8), "RGBA").save(
                os.path.join(OUT, f"{pose}-{name}.png"), optimize=True
            )

        mx, my = cfg["mouth"]["x"], cfg["mouth"]["y"]
        # skin colour: median of opaque light pixels in a band beside the mouth
        patch = a[my - 40 : my - 20, mx - 50 : mx + 50]
        flat = patch.reshape(-1, 4)
        flat = flat[(flat[:, 3] > 250) & (flat[:, :3].min(axis=1) > 170)]
        r, g, b = np.median(flat[:, :3], axis=0).astype(int)
        cfg["skin"] = f"#{r:02X}{g:02X}{b:02X}"
        print(pose, cfg["skin"])

    with open(RIG, "w") as fh:
        json.dump(rig, fh, indent=1)


if __name__ == "__main__":
    main()
