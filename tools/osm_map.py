"""Static map of Peddar Road from OpenStreetMap tiles (Dec 2026, owner: a real map, never a drawn one).

Fetches the few zoom-17 tiles around Doctor House once (cached in src-assets/map-tiles/, git-ignored), stitches them,
crops a 6:5 window centred on the clinic and restyles it as a soft, warm greyscale with gentle contrast, so it sits
calmly in the site. The pin and the label are HTML/CSS on top of the image (templates/_macros.html map_card), placed
at the image centre, which is exactly the clinic. Output: static/img/map-peddar-{720,1440}.{avif,webp,jpg}.
Credit "© OpenStreetMap contributors" is shown on the card (ODbL / tile usage policy). Tiles are fetched only when
missing, with an identifying User-Agent, a pause between requests, and never in bulk.

Usage: .venv/Scripts/python -I tools/osm_map.py [wide]
"""
import io
import math
import sys
import time
import urllib.request
from pathlib import Path

from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / "src-assets/map-tiles"
OUT = ROOT / "static/img"
# Doctor House, Gopalrao Deshmukh Marg (Peddar Road), 400026: the OSM building way 251084746 (its centre)
LAT, LNG = 18.97211, 72.80920
Z = 17
WIDE = "wide" in sys.argv[1:]  # v8: the full-width map band above the footer
W, H = (1440, 460) if WIDE else (720, 600)  # crop in native tile pixels
if WIDE:
    CACHE = ROOT.parent / "arha-v8-review/map-tiles"
UA = "arha-demo-static-map/1.0 (one-off build of a static map image)"


def tile_xy(lat, lng, z):
    n = 2 ** z
    x = (lng + 180) / 360 * n
    y = (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n
    return x, y


def tile(x, y):
    f = CACHE / f"{Z}-{x}-{y}.png"
    if not f.exists():
        CACHE.mkdir(parents=True, exist_ok=True)
        req = urllib.request.Request(f"https://tile.openstreetmap.org/{Z}/{x}/{y}.png", headers={"User-Agent": UA})
        f.write_bytes(urllib.request.urlopen(req, timeout=30).read())
        time.sleep(0.6)
    return Image.open(f).convert("RGB")


def lerp(a, b, t):
    return tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3))


def main():
    fx, fy = tile_xy(LAT, LNG, Z)
    cx, cy = fx * 256, fy * 256                       # clinic in global pixels
    x0, y0 = int(cx - W / 2), int(cy - H / 2)
    tx0, ty0, tx1, ty1 = x0 // 256, y0 // 256, (x0 + W) // 256, (y0 + H) // 256
    big = Image.new("RGB", ((tx1 - tx0 + 1) * 256, (ty1 - ty0 + 1) * 256))
    for tx in range(tx0, tx1 + 1):
        for ty in range(ty0, ty1 + 1):
            big.paste(tile(tx, ty), ((tx - tx0) * 256, (ty - ty0) * 256))
    crop = big.crop((x0 - tx0 * 256, y0 - ty0 * 256, x0 - tx0 * 256 + W, y0 - ty0 * 256 + H))
    # soft warm greyscale: dark ink for text, warm stone for land, near-white for roads; gentle contrast
    g = crop.convert("L")
    ink, stone, paper = (70, 76, 84), (222, 217, 208), (250, 248, 244)
    lut = []
    for v in range(256):
        t = v / 255
        lut.append(lerp(ink, stone, t / 0.86) if t < 0.86 else lerp(stone, paper, (t - 0.86) / 0.14))
    styled = Image.merge("RGB", [g.point([c[i] for c in lut]) for i in range(3)])
    for scale in (1, 2):
        im = styled if scale == 1 else styled.resize((W * 2, H * 2), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2, 40, 2))
        name = OUT / f"map-peddar-{'wide-' if WIDE else ''}{W * scale}"
        im.save(f"{name}.jpg", quality=84, optimize=True, progressive=True)
        im.save(f"{name}.webp", quality=80)
        im.save(f"{name}.avif", quality=60)
    print(f"map: {W}x{H} at z{Z}, clinic at the centre; wrote static/img/map-peddar-{"wide-" if WIDE else ""}{{{W},{W * 2}}}.*")


if __name__ == "__main__":
    main()
