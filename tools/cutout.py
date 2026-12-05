"""Remove the flat white background from character art.

Usage: python3 tools/cutout.py IN.png [IN2.png ...] --out DIR [--metrics src/characters/lead-pose-metrics.json]

Only white areas connected to the image border are removed, so white inside
the character (eye highlights, teeth) is kept. Edge pixels get partial alpha
and are un-blended from white so there is no white halo.
Needs: pillow, numpy, scipy.
"""
import argparse
import json
import os

import numpy as np
from PIL import Image
from scipy import ndimage

WHITE_MIN = 232  # a pixel counts as background if every channel is above this
EDGE_LOW = 180
SLIVER_MIN_AREA = 30  # enclosed whites ringed by dark hair, this big or more, are gaps
GAP_MIN_AREA = 400  # enclosed white areas this big (px) are holes, not highlights   # in the edge band, pixels this dark become fully opaque


def cutout(path: str) -> Image.Image:
    rgb = np.asarray(Image.open(path).convert("RGB")).astype(np.float32)
    mn = rgb.min(axis=2)
    spread = rgb.max(axis=2) - mn
    near_white = (mn > WHITE_MIN) & (spread < 18)

    labels, _ = ndimage.label(near_white)
    border = np.unique(
        np.concatenate([labels[0], labels[-1], labels[:, 0], labels[:, -1]])
    )
    border = border[border != 0]
    bg = np.isin(labels, border)
    # Enclosed white gaps (e.g. between strands of hair) are background too.
    # Small enclosed whites are eye highlights and stay.
    sizes = ndimage.sum(near_white, labels, range(1, labels.max() + 1))
    gaps = np.nonzero(sizes >= GAP_MIN_AREA)[0] + 1
    bg |= np.isin(labels, gaps)
    # Smaller enclosed whites surrounded by dark hair are slivers of
    # background between strands, not highlights (highlights sit on lighter
    # colours such as eyes, skin or the blade).
    for lab, sl in enumerate(ndimage.find_objects(labels), start=1):
        if sl is None or bg[sl][labels[sl] == lab].any():
            continue
        comp = labels == lab
        if comp[sl].sum() < SLIVER_MIN_AREA:
            continue
        ring = ndimage.binary_dilation(comp, iterations=4) & ~comp
        if rgb[ring].mean() < 110:
            bg |= comp

    alpha = np.where(bg, 0.0, 1.0)
    # soft edge: pixels within 2px of the background fade by how white they are
    band = ndimage.binary_dilation(bg, iterations=2) & ~bg
    soft = np.clip((255 - mn) / (255 - EDGE_LOW), 0, 1)
    alpha[band] = soft[band]

    # un-blend from white: c = (c - 255 * (1 - a)) / a
    a = alpha[..., None]
    with np.errstate(divide="ignore", invalid="ignore"):
        fg = np.where(a > 0, (rgb - 255 * (1 - a)) / a, 0)
    fg = np.clip(fg, 0, 255)

    out = np.dstack([fg, alpha * 255]).astype(np.uint8)
    img = Image.fromarray(out, "RGBA")
    bbox = img.getbbox()
    return img.crop(bbox) if bbox else img


def headband_metrics(img: Image.Image) -> dict:
    """Locate the red headband so poses can be aligned head-to-head."""
    a = np.asarray(img.convert("RGBA")).astype(int)
    r, g, b, al = a[..., 0], a[..., 1], a[..., 2], a[..., 3]
    red = (r > 160) & (g < 90) & (b < 90) & (al > 200)
    h, w = a.shape[:2]
    red[int(h * 0.27):] = False  # ignore her red eyes further down
    ys, xs = np.nonzero(red)
    return {
        "w": w,
        "h": h,
        "cx": round(float(xs.min() + xs.max()) / 2 / w, 4),
        "top": round(float(ys.min()) / h, 4),
        "bandW": round(float(xs.max() - xs.min()) / w, 4),
    }


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("inputs", nargs="+")
    p.add_argument("--out", required=True)
    p.add_argument("--metrics", help="JSON file to update with headband metrics (half-body poses)")
    args = p.parse_args()
    metrics = {}
    if args.metrics and os.path.exists(args.metrics):
        metrics = json.load(open(args.metrics))
    os.makedirs(args.out, exist_ok=True)
    for f in args.inputs:
        img = cutout(f)
        dst = os.path.join(args.out, os.path.basename(f))
        img.save(dst, optimize=True)
        print(dst, img.size)
        if args.metrics:
            metrics[os.path.splitext(os.path.basename(f))[0]] = headband_metrics(img)
    if args.metrics:
        with open(args.metrics, "w") as fh:
            json.dump(metrics, fh, indent=1)
