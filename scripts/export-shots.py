"""Portfolio JPEG recipe (same as scripts/export-2x.py): RGB, LANCZOS cap, q90, optimize, progressive, 4:4:4."""
import os, sys
from PIL import Image
def save(src, out, maxw=2400, maxh=None):
    im = Image.open(src).convert("RGB"); w, h = im.size
    if w > maxw: im = im.resize((maxw, round(h*maxw/w)), Image.LANCZOS)
    if maxh and im.height > maxh: im = im.resize((round(im.width*maxh/im.height), maxh), Image.LANCZOS)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    im.save(out, "JPEG", quality=90, optimize=True, progressive=True, subsampling=0)
    print(os.path.basename(out), im.size, os.path.getsize(out)//1024, "KB")
if __name__ == "__main__":
    outdir = sys.argv[1]
    for pair in sys.argv[2:]:
        src, name = pair.split("=")
        save(src, os.path.join(outdir, name + ".jpg"))
