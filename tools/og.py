"""Open Graph / Twitter cards (Dec 2026): one 1200x630 JPEG per page, drawn in the site's own style from the page's title
and its hero photo: ivory panel on the left (the real logo, the title in tracked D-DIN caps, a short gold rule, the
address line), the photo full height on the right.

build.py calls card(...) for every page. A card is redrawn only when its title or photo changes (content/og.json keeps
a fingerprint per page). Drawing needs Pillow and the local D-DIN TTF (src-assets/derived); the Cloudflare build has
neither, so it only links the committed files in static/og/. Commit static/og/ and content/og.json after a local build.
"""
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "static" / "og"
MANIFEST = ROOT / "content" / "og.json"
ASSETS = ROOT / "tools" / "og"
DDIN = ROOT / "src-assets" / "derived" / "d-din-bold.ttf"
VERSION = "og-v1"
W, H = 1200, 630
IVORY, INK, GOLD = (250, 250, 244), (26, 26, 26), (176, 129, 84)

_manifest = json.loads(MANIFEST.read_text(encoding="utf-8")) if MANIFEST.exists() else {}
_dirty = []


def key_for(path):
    k = path.strip("/").replace("/", "--").replace(".html", "")
    return k or "home"


def _tracked(draw, xy, text, font, fill, track):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=font, fill=fill)
        x += draw.textlength(ch, font=font) + track
    return x


def _wrap(draw, text, font, track, width):
    words, lines, cur = text.split(), [], ""
    meas = lambda s: sum(draw.textlength(c, font=font) + track for c in s) - track
    for w in words:
        t = (cur + " " + w).strip()
        if meas(t) <= width or not cur:
            cur = t
        else:
            lines.append(cur); cur = w
    if cur:
        lines.append(cur)
    return lines


def _draw(title, photo, address, dest):
    from PIL import Image, ImageDraw, ImageFont, ImageOps
    im = Image.new("RGB", (W, H), IVORY)
    ph = Image.open(photo).convert("RGB")
    pw = 600
    im.paste(ImageOps.fit(ph, (pw, H), Image.LANCZOS, centering=(0.5, 0.45)), (W - pw, 0))
    d = ImageDraw.Draw(im)
    logo = Image.open(ASSETS / "logo-lockup-dark.png").convert("RGBA")
    lh = 46
    logo = logo.resize((round(logo.width * lh / logo.height), lh), Image.LANCZOS)
    im.paste(logo, (64, 64), logo)
    size = 46
    while True:
        f = ImageFont.truetype(str(DDIN), size)
        lines = _wrap(d, title.upper(), f, 2.4, 470)
        if len(lines) <= 4 or size <= 30:
            break
        size -= 2
    lead = round(size * 1.16)
    y = H - 150 - lead * len(lines)
    for ln in lines:
        _tracked(d, (64, y), ln, f, INK, 2.4)
        y += lead
    d.line([(64, H - 118), (120, H - 118)], fill=GOLD, width=2)
    small = ImageFont.truetype(str(ASSETS / "jost-400-normal.ttf"), 21)
    _tracked(d, (64, H - 96), address, small, INK, 0.6)
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, "JPEG", quality=84, optimize=True, progressive=True)


def card(path, title, photo, address):
    """Return the /static/og/... URL for this page, drawing the card first if it is new or out of date and drawing is
    possible here. Returns None when there is no card and none can be drawn (the page keeps its photo as og:image)."""
    k = key_for(path)
    dest = OUT / f"{k}.jpg"
    fp = hashlib.sha1(f"{VERSION}|{title}|{Path(photo).name}|{address}".encode()).hexdigest()[:12]
    if _manifest.get(k) != fp or not dest.exists():
        try:
            import PIL  # noqa: F401
            if not DDIN.exists():
                raise ImportError
            _draw(title, photo, address, dest)
            _manifest[k] = fp; _dirty.append(k)
        except ImportError:
            pass
    return f"/static/og/{k}.jpg" if dest.exists() else None


def save():
    if _dirty:
        MANIFEST.write_text(json.dumps(dict(sorted(_manifest.items())), indent=0), encoding="utf-8", newline="\n")
    return list(_dirty)
