r"""Export 2x raw captures (assets/shots/<product>/raw2x/*.png, 3200x2000) to the portfolio's JPEG
recipe: RGB, LANCZOS to 2400 px wide, quality 90, optimize, progressive, no chroma subsampling.
Writes assets/shots/<product>/<name>.jpg and removes raw2x/ afterwards.

    python scripts\export-2x.py patchbay glassbox
"""
import os
import shutil
import sys

from PIL import Image

root = r"c:\ASQS_Updates\portfolio\assets\shots"


def save(im, out, maxw=2400):
    im = im.convert("RGB")
    w, h = im.size
    if w > maxw:
        im = im.resize((maxw, round(h * maxw / w)), Image.LANCZOS)
    im.save(out, "JPEG", quality=90, optimize=True, progressive=True, subsampling=0)
    return im.size, os.path.getsize(out) // 1024


for prod in sys.argv[1:]:
    raw = os.path.join(root, prod, "raw2x")
    if not os.path.isdir(raw):
        print(prod, "no raw2x folder"); continue
    for n in sorted(os.listdir(raw)):
        if not n.endswith(".png") or n.startswith("_"):
            continue
        im = Image.open(os.path.join(raw, n))
        size, kb = save(im, os.path.join(root, prod, n[:-4] + ".jpg"))
        print(prod, n, im.size, "->", size, kb, "KB")
    shutil.rmtree(raw)
    print(prod, "raw2x removed")
