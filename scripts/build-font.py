"""Draws the Splitgrid typeface from line skeletons.

Writes src/lib/fonts/Splitgrid-*.woff2 and .ttf, and scripts/glyphs.json for the decal builder.

Every glyph is a set of polylines on a 4 x 7 grid, stroked with a square pen. Only the
top-left and bottom-right corners are cut, which gives the face its lean. Lowercase maps to
the capitals. Stylistic set 1 (ss01) swaps in split forms, whose lower half steps right.
"""
import json
from pathlib import Path

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from shapely import affinity
from shapely.geometry import LineString, box
from shapely.geometry.polygon import orient
from shapely.ops import unary_union

UNIT, BEARING, UPM = 100, 46, 1000
OUT = Path(__file__).resolve().parent.parent / "src/lib/fonts"
RING = [(1, 7), (4, 7), (4, 1), (3, 0), (0, 0), (0, 6), (1, 7)]

GLYPHS = {
    "A": [[(0, 0), (0, 6), (1, 7), (4, 7), (4, 0)], [(0, 3), (4, 3)]],
    "B": [[(3, 4), (3, 7), (0, 7), (0, 0), (3, 0), (4, 1), (4, 4), (0, 4)]],
    "C": [[(4, 7), (1, 7), (0, 6), (0, 0), (4, 0)]],
    "D": [[(0, 0), (0, 7), (4, 7), (4, 1), (3, 0), (0, 0)]],
    "E": [[(4, 7), (1, 7), (0, 6), (0, 0), (4, 0)], [(0, 4), (3, 4)]],
    "F": [[(4, 7), (1, 7), (0, 6), (0, 0)], [(0, 4), (3, 4)]],
    "G": [[(4, 7), (1, 7), (0, 6), (0, 0), (3, 0), (4, 1), (4, 4), (2, 4)]],
    "H": [[(0, 0), (0, 7)], [(4, 0), (4, 7)], [(0, 4), (4, 4)]],
    "I": [[(0, 0), (0, 7)]],
    "J": [[(4, 7), (4, 1), (3, 0), (0, 0), (0, 2)]],
    "K": [[(0, 0), (0, 7)], [(0, 4), (1, 4), (4, 7)], [(1, 4), (4, 1), (4, 0)]],
    "L": [[(0, 7), (0, 0), (4, 0)]],
    "M": [[(0, 0), (0, 7), (1, 7), (3, 4), (5, 7), (6, 7), (6, 0)]],
    "N": [[(0, 0), (0, 7), (1, 7), (3, 0), (4, 0), (4, 7)]],
    "O": [RING],
    "P": [[(0, 0), (0, 7), (4, 7), (4, 4), (3, 3), (0, 3)]],
    "Q": [[(1, 7), (4, 7), (4, 0), (0, 0), (0, 6), (1, 7)], [(2, 2), (4, 0)]],
    "R": [[(0, 0), (0, 7), (4, 7), (4, 4), (3, 3), (0, 3)], [(2, 3), (4, 1), (4, 0)]],
    "S": [[(4, 7), (1, 7), (0, 6), (0, 4), (4, 4), (4, 1), (3, 0), (0, 0)]],
    "T": [[(0, 7), (4, 7)], [(2, 7), (2, 0)]],
    "U": [[(0, 7), (0, 0), (3, 0), (4, 1), (4, 7)]],
    "V": [[(0, 7), (0, 3), (2, 0), (4, 3), (4, 7)]],
    "W": [[(0, 7), (0, 0), (1, 0), (3, 3), (5, 0), (6, 0), (6, 7)]],
    "X": [[(0, 7), (0, 6), (4, 1), (4, 0)], [(4, 7), (4, 6), (0, 1), (0, 0)]],
    "Y": [[(0, 7), (0, 5), (1, 4), (4, 4)], [(4, 7), (4, 1), (3, 0), (0, 0)]],
    "Z": [[(0, 7), (4, 7), (4, 6), (0, 1), (0, 0), (4, 0)]],
    "0": [RING, [(2, 3), (2, 4)]],
    "1": [[(0, 5.5), (1.5, 7), (2, 7), (2, 0)]],
    "2": [[(0, 7), (4, 7), (4, 4), (1, 4), (0, 3), (0, 0), (4, 0)]],
    "3": [[(0, 7), (4, 7), (4, 1), (3, 0), (0, 0)], [(1, 4), (4, 4)]],
    "4": [[(0, 7), (0, 2), (4, 2)], [(3, 5), (3, 0)]],
    "5": [[(4, 7), (0, 7), (0, 4), (4, 4), (4, 1), (3, 0), (0, 0)]],
    "6": [[(4, 7), (1, 7), (0, 6), (0, 0), (3, 0), (4, 1), (4, 4), (0, 4)]],
    "7": [[(0, 7), (4, 7), (4, 5), (2, 3), (2, 0)]],
    "8": [RING, [(0, 4), (4, 4)]],
    "9": [[(0, 0), (3, 0), (4, 1), (4, 7), (1, 7), (0, 6), (0, 3), (4, 3)]],
    ".": [[(0, 0), (0, 0.01)]],
    ",": [[(0, 0), (0, -1)]],
    ":": [[(0, 1.5), (0, 1.51)], [(0, 4.5), (0, 4.51)]],
    "-": [[(0, 3.5), (2, 3.5)]],
    "_": [[(0, 0), (4, 0)]],
    "+": [[(0, 3.5), (4, 3.5)], [(2, 1.5), (2, 5.5)]],
    "/": [[(0, 0), (0, 1), (3, 6), (3, 7)]],
    "\\": [[(3, 0), (3, 1), (0, 6), (0, 7)]],
    "(": [[(1.5, 7), (1, 7), (0, 6), (0, 1), (1, 0), (1.5, 0)]],
    ")": [[(0, 7), (0.5, 7), (1.5, 6), (1.5, 1), (0.5, 0), (0, 0)]],
    "[": [[(1.5, 7), (0, 7), (0, 0), (1.5, 0)]],
    "]": [[(0, 7), (1.5, 7), (1.5, 0), (0, 0)]],
    "!": [[(0, 7), (0, 2.5)], [(0, 0), (0, 0.01)]],
    "?": [[(0, 7), (4, 7), (4, 4), (2, 4), (2, 2.5)], [(2, 0), (2, 0.01)]],
    "#": [[(1, 1), (1, 6)], [(4, 1), (4, 6)], [(0, 2), (5, 2)], [(0, 5), (5, 5)]],
    "%": [[(0, 7), (0, 6)], [(4, 0), (4, 1)], [(0, 0), (0, 1), (4, 6), (4, 7)]],
    "=": [[(0, 2.3), (4, 2.3)], [(0, 4.7), (4, 4.7)]],
    "<": [[(3, 6.5), (0, 3.5), (3, 0.5)]],
    ">": [[(0, 6.5), (3, 3.5), (0, 0.5)]],
    "'": [[(0, 7), (0, 5.5)]],
    '"': [[(0, 7), (0, 5.5)], [(2, 7), (2, 5.5)]],
    "|": [[(0, -1), (0, 8)]],
    "&": [[(4, 0), (1, 5), (1, 7), (3, 7), (3, 5), (0, 3), (0, 0), (2, 0), (4, 3)]],
    "*": [[(0, 3.5), (3, 6.5)], [(0, 6.5), (3, 3.5)]],
    "×": [[(0, 1.5), (4, 5.5)], [(0, 5.5), (4, 1.5)]],
    "°": [[(0, 5), (2, 5), (2, 7), (0, 7), (0, 5)]],
    "→": [[(0, 3.5), (5, 3.5)], [(2.5, 6), (5, 3.5), (2.5, 1)]],
    "←": [[(0, 3.5), (5, 3.5)], [(2.5, 6), (0, 3.5), (2.5, 1)]],
    "↑": [[(2.5, 0), (2.5, 6)], [(0, 3.5), (2.5, 6), (5, 3.5)]],
    "↓": [[(2.5, 1), (2.5, 7)], [(0, 3.5), (2.5, 1), (5, 3.5)]],
}


def shape(lines, pen):
    parts = [
        LineString(p).buffer(pen / 2, cap_style="square", join_style="mitre", mitre_limit=2.5)
        for p in lines
    ]
    return unary_union(parts)


def split(geom):
    """Cut a thin gap at 40% of the height and step everything below it right."""
    upper = geom.intersection(box(-9, 3.12, 19, 19))
    lower = affinity.translate(geom.intersection(box(-9, -9, 19, 2.88)), xoff=0.7)
    return unary_union([upper, lower])


def contours(geom, left):
    rings = []
    for poly in getattr(geom, "geoms", [geom]):
        poly = orient(poly, sign=-1.0)  # TrueType wants clockwise outer contours
        for ring in [poly.exterior, *poly.interiors]:
            rings.append([(round(x * UNIT + left), round((y + 0.5) * UNIT)) for x, y in ring.coords[:-1]])
    return rings


def outline(rings):
    pen = TTGlyphPen(None)
    for points in rings:
        pen.moveTo(points[0])
        for point in points[1:]:
            pen.lineTo(point)
        pen.closePath()
    return pen.glyph()


def build(style, weight, pen):
    glyphs, metrics, cmap, swaps, drawn = {}, {}, {}, [], {}
    glyphs[".notdef"], metrics[".notdef"] = TTGlyphPen(None).glyph(), (500, 0)
    glyphs["space"], metrics["space"], cmap[32] = TTGlyphPen(None).glyph(), (330, 0), "space"
    for char, lines in GLYPHS.items():
        name = f"uni{ord(char):04X}"
        width = max(x for line in lines for x, _ in line)
        left = BEARING + pen / 2 * UNIT
        advance = round((width + pen) * UNIT + 2 * BEARING)
        for glyph_name, geom in ((name, shape(lines, pen)), (f"{name}.ss01", split(shape(lines, pen)))):
            rings = contours(geom, left)
            drawn[char + ("~" if glyph_name.endswith("ss01") else "")] = [advance, rings]
            glyphs[glyph_name] = outline(rings)
            metrics[glyph_name] = (advance, round(geom.bounds[0] * UNIT + left))
        cmap[ord(char)] = name
        if char.isalpha():
            cmap[ord(char.lower())] = name
        if char.isalnum():
            swaps.append(f"sub {name} by {name}.ss01;")
    builder = FontBuilder(UPM, isTTF=True)
    builder.setupGlyphOrder(list(glyphs))
    builder.setupCharacterMap(cmap)
    builder.setupGlyf(glyphs)
    builder.setupHorizontalMetrics(metrics)
    builder.setupHorizontalHeader(ascent=900, descent=-150)
    builder.setupNameTable({"familyName": "Splitgrid", "styleName": style})
    builder.setupOS2(sTypoAscender=900, sTypoDescender=-150, usWinAscent=950, usWinDescent=150,
                     usWeightClass=weight, sCapHeight=800, sxHeight=800)
    builder.setupPost()
    builder.addOpenTypeFeatures("feature ss01 {\n" + "\n".join(swaps) + "\n} ss01;")
    OUT.mkdir(exist_ok=True)
    ttf = OUT / f"Splitgrid-{style}.ttf"
    builder.save(ttf)
    font = TTFont(ttf)
    font.flavor = "woff2"
    font.save(ttf.with_suffix(".woff2"))
    print(ttf.name, len(glyphs), "glyphs")
    return drawn


# The decal builder sets type as paths, so it reads the outlines from here. "A~" is the split A.
shapes = {"regular": build("Regular", 400, 0.8), "heavy": build("Heavy", 800, 1.3)}
(Path(__file__).resolve().parent / "glyphs.json").write_text(json.dumps(shapes, separators=(",", ":")))
