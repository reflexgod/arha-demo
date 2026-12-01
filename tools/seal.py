"""Header seal (Dec 2026): a gold ring with the real address set around it and Arha's 'A' mark inside.

Writes static/brand/logo-seal-ring.svg. The ring text is converted to outlines from the site's own D-DIN Bold, so the
seal renders the same everywhere as a plain <img> (no font loading, no layout shift). No founding year: site.yaml
`established` is empty, and the seal never invents one.

    .venv/Scripts/python -I tools/seal.py
"""
import math, re
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

ROOT = Path(__file__).resolve().parent.parent
GOLD = "#8C6D3A"            # 4.6:1 on the cream header (#FAFAF4), the brief's floor is #A8874F at 3.2:1
TEXT = "107 DOCTOR HOUSE · 14 PEDDAR ROAD · MUMBAI · "
C, R_OUT, R_IN, R_BASE = 100.0, 96.0, 64.5, 72.0   # viewBox 200 x 200
SIZE = 19.0                 # font units -> 9.1px at a 96px seal, 8.6px at 90px
STROKE_OUT, STROKE_IN = 3.4, 2.0

font = TTFont(ROOT / "static/fonts/d-din-bold.woff2")
upm = font["head"].unitsPerEm
cmap, gs, hmtx = font.getBestCmap(), font.getGlyphSet(), font["hmtx"]
s = SIZE / upm

def adv(ch):
    return hmtx[cmap[ord(ch)]][0] * s

natural = sum(adv(ch) for ch in TEXT)
circ = 2 * math.pi * R_BASE
spacing = (circ - natural) / len(TEXT)      # spread the loop evenly around the whole ring
assert spacing > 0.4, f"text too long for the ring: natural {natural:.1f} vs {circ:.1f}"

first = "107 DOCTOR HOUSE"           # centred over the mark at the top
paths, pos = [], -(sum(adv(ch) for ch in first) + spacing * (len(first) - 1)) / 2
for ch in TEXT:
    a = adv(ch); mid = pos + a / 2; pos += a + spacing
    if ch == " ":
        continue
    theta = mid / circ * 2 * math.pi        # 0 = top, clockwise
    pen = SVGPathPen(gs)
    # glyph -> centred on its advance, baseline at radius R_BASE, y flipped, then rotated about the centre
    ct, st = math.cos(theta), math.sin(theta)
    # local: x' = (x*s - a/2), y' = -(y*s) - R_BASE ; then rotate by theta and translate to the centre
    m = (s * ct, s * st, s * st, -s * ct,
         C + (-a / 2) * ct - (-R_BASE) * st, C + (-a / 2) * st + (-R_BASE) * ct)
    gs[cmap[ord(ch)]].draw(TransformPen(pen, m))
    d = pen.getCommands()
    d = re.sub(r"-?\d+\.\d+", lambda q: f"{float(q.group()):.2f}".rstrip("0").rstrip("."), d)
    paths.append(d)

# the A mark from the logo icon, scaled into the inner circle
icon = (ROOT / "static/brand/logo-icon-gold.svg").read_text(encoding="utf-8")
vb = [float(v) for v in re.search(r'viewBox="([^"]+)"', icon).group(1).split()]
inner = re.search(r"<g[^>]*>(.*)</g>", icon, re.S).group(1)
inner = re.sub(r'\s*fill="[^"]*"', "", inner)
mark_w = 82.0
k = mark_w / vb[2]
tx, ty = C - mark_w / 2, C - vb[3] * k / 2 + 2.0

svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="107 Doctor House, 14 Peddar Road, Mumbai">'
       f'<g fill="none" stroke="{GOLD}"><circle cx="{C:g}" cy="{C:g}" r="{R_OUT:g}" stroke-width="{STROKE_OUT:g}"/>'
       f'<circle cx="{C:g}" cy="{C:g}" r="{R_IN:g}" stroke-width="{STROKE_IN:g}"/></g>'
       f'<path fill="{GOLD}" d="{"".join(paths)}"/>'
       f'<g fill="{GOLD}" transform="translate({tx:.2f} {ty:.2f}) scale({k:.5f})">{inner}</g></svg>\n')
out = ROOT / "static/brand/logo-seal-ring.svg"
out.write_text(svg, encoding="utf-8")
print(f"wrote {out.relative_to(ROOT)} ({len(svg)} bytes), spacing {spacing:.2f}u, font {SIZE}u")
