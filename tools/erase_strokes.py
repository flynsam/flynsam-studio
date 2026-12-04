"""Erase short interior strokes (e.g. knit ribbing) inside boxes of a cut-out.

Usage: python3 tools/erase_strokes.py IMAGE.png --box x0,y0,x1,y1 [--box ...]

Inside each box, mid-tone line pixels that form short, separate strokes are
painted over with the surrounding fabric colour. Long outlines are kept.
Used to make sleeve cuffs match across poses. Edits the file in place.
"""
import argparse

import numpy as np
from PIL import Image
from scipy import ndimage

MAX_LEN = 70  # strokes longer than this (px) are outlines, not texture


def erase(path, boxes):
    img = np.asarray(Image.open(path).convert("RGBA")).copy()
    rgb = img[..., :3].astype(int)
    lum = rgb.mean(axis=2)
    for x0, y0, x1, y1 in boxes:
        sub = lum[y0:y1, x0:x1]
        alpha = img[y0:y1, x0:x1, 3]
        stroke = (sub < 205) & (sub > 60) & (alpha > 250)
        stroke = ndimage.binary_dilation(stroke, iterations=2)
        labels, n = ndimage.label(stroke)
        for i, sl in enumerate(ndimage.find_objects(labels), start=1):
            hgt = sl[0].stop - sl[0].start
            wid = sl[1].stop - sl[1].start
            if max(hgt, wid) > MAX_LEN:
                continue
            comp = labels == i
            if (sub[comp] < 110).any():
                continue  # touches a dark outline: keep it
            ring = ndimage.binary_dilation(comp, iterations=4) & ~stroke
            if not ring.any():
                continue
            fill = np.median(rgb[y0:y1, x0:x1][ring], axis=0)
            region = img[y0:y1, x0:x1]
            region[comp, :3] = fill.astype(np.uint8)
    Image.fromarray(img, "RGBA").save(path, optimize=True)


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("image")
    p.add_argument("--box", action="append", required=True)
    a = p.parse_args()
    erase(a.image, [tuple(int(v) for v in b.split(",")) for b in a.box])
