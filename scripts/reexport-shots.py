import os
from PIL import Image
root = r"c:\ASQS_Updates\portfolio\assets\shots"
def save(im, out, maxw):
    im = im.convert("RGB"); w, h = im.size
    if w > maxw: im = im.resize((maxw, round(h * maxw / w)), Image.LANCZOS)
    im.save(out, "JPEG", quality=90, optimize=True, progressive=True, subsampling=0)
    return im.size, os.path.getsize(out) // 1024
# Hawkeye: 2x raw (3200x2000) -> 2400 wide
raw = os.path.join(root, "hawkeye", "raw2x")
for n in sorted(os.listdir(raw)):
    if not n.endswith(".png"): continue
    im = Image.open(os.path.join(raw, n)); size, kb = save(im, os.path.join(root, "hawkeye", n[:-4] + ".jpg"), 2400)
    print("hawkeye", n, im.size, "->", size, kb, "KB")
# HALO: full 1773 px originals
src = r"c:\ASQS_Updates\halo\.agents\screenshots"
for n in sorted(os.listdir(src)):
    if not n.endswith(".png") or n == "00-floater-left.png": continue
    im = Image.open(os.path.join(src, n)); size, kb = save(im, os.path.join(root, "halo", n[:-4] + ".jpg"), 2400)
    print("halo", n, im.size, "->", size, kb, "KB")
# Umbra + Pulse: originals, quality 90, no chroma subsampling
for prod, src, names in [
  ("umbra", r"c:\ASQS_Updates\umbra\.agents\screenshots", ["overview.png","overview-ftv.png","overview-filtered.png","overview-collapsed-nav.png","explorer.png","app-drawer.png","app-drawer-prior-year.png","command-palette.png","snapshots.png","feeds.png","feeds-upload.png","dev-background-only.png"]),
  ("pulse", r"c:\ASQS_Updates\kestrel\.playwright-mcp", [   # source repo folder still carries the build-time codename"admin-users-1024.png","admin-weeks-1024.png","admin-weeks-1440.png","dashboard-trends.jpeg","e2e-admin-my-audits.jpeg","tester-drawer-2.jpeg","tester-drawer.jpeg","testers-tab-2.jpeg","testers-tab.jpeg"])]:
    for n in names:
        im = Image.open(os.path.join(src, n)); size, kb = save(im, os.path.join(root, prod, os.path.splitext(n)[0] + ".jpg"), 2400)
        print(prod, n, im.size, "->", size, kb, "KB")
