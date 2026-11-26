#!/usr/bin/env python3
"""The characters of the poems that the page's typeface cannot draw → ../../fonts/poems-kai-extra.woff2 and .css.

The page sets Chinese in LXGW WenKai TC from Google Fonts, which serves an older build of the typeface: some seventy
characters of the poems are not in it, and a browser draws those in whatever other font the device has (unlike their
neighbours), or as an empty box. This collects every such character from the data files, the scripts and index.html
and makes one small font of them, taking each outline from the typeface's own current release: LXGW WenKai TC where
it has the character, else LXGW WenKai (the same hand; it has far more characters). A character neither has is put
together from parts of two that they do have (COMPOSED). The stylesheet written next to the font names exactly these
characters (unicode-range), so a browser fetches the font only for a page that shows one of them.

    python -I tools/font/build.py [--src DIR]      DIR (default <repo>/.claude/scratch/fonts) holds
        wenkai-tc.css              the stylesheet Google serves:  curl -A "<a current browser's User-Agent>" -o wenkai-tc.css
                                   "https://fonts.googleapis.com/css2?family=LXGW+WenKai+TC"
        LXGWWenKaiTC-Regular.ttf   from github.com/lxgw/LxgwWenkaiTC/releases
        LXGWWenKai-Regular.ttf     from github.com/lxgw/LxgwWenKai/releases
        google-slices/             the font files that stylesheet names (fetched here on the first run, about 8 MB)
Needs fontTools and brotli. Run it again after adding poems; it says which characters, if any, it could not make.
The outlines are LXGW's, under the SIL Open Font License (../../fonts/OFL.txt); the font made here is a modified
version and so carries a name of its own.
"""
import argparse, pathlib, re, sys, urllib.request
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont

HERE = pathlib.Path(__file__).resolve().parent
POEMS = HERE.parent.parent
FAMILY = 'Poems Kai Extra'

# A character in neither font: parts of characters they do have, each (font, donor, which contours by their box
# (x0, y0, x1, y1), and the stretch of x that is moved: from x0..x1 in the donor to x0..x1 here).
COMPOSED = {
    '𪕋': [('gb', '䶉', lambda b: b[2] <= 520, None),                       # ⿰鼠卯: the 鼠 of 䶉 (⿰鼠留) as it stands,
          ('gb', '鉚', lambda b: b[0] >= 390, (395, 940, 505, 935))],      # the 卯 of 鉚 in the room that 留 had
}

han = lambda ch: 0x2E80 <= ord(ch) <= 0x9FFF or 0xF900 <= ord(ch) <= 0xFAFF or ord(ch) >= 0x20000


def served(css, cache):
    """→ does the font as Google serves it draw this character? It comes in about a hundred slices. A browser takes a
    character from the slice whose unicode-range names it, and that list is Google's own for every Chinese font, wider
    than this font: so the character must also be in that slice's file (fetched once into cache)."""
    cache.mkdir(parents=True, exist_ok=True); drawn = set()
    for face in re.findall(r'@font-face\s*{([^}]*)}', css):
        url = re.search(r'url\((https://[^)]+)\)', face); ranges = re.search(r'unicode-range:\s*([^;}]+)', face)
        if not url or not ranges: continue
        f = cache / url.group(1).rsplit('/', 1)[1]
        if not f.exists():
            with urllib.request.urlopen(urllib.request.Request(url.group(1), headers={'User-Agent': 'Mozilla/5.0'}), timeout=60) as r: f.write_bytes(r.read())
        has = TTFont(f, lazy=True).getBestCmap()
        for part in ranges.group(1).split(','):
            lo, _, hi = part.strip().replace('U+', '').partition('-')
            drawn.update(cp for cp in range(int(lo, 16), int(hi or lo, 16) + 1) if cp in has)
    return lambda ch: ord(ch) in drawn


def contours(font, name):
    """a glyph as a list of contours, each a list of pen operations"""
    gs = font.getGlyphSet(); pen = DecomposingRecordingPen(gs); gs[name].draw(pen); out, cur = [], []
    for op in pen.value:
        cur.append(op)
        if op[0] in ('closePath', 'endPath'): out.append(cur); cur = []
    return out


def box(ops):
    bp = BoundsPen(None)
    for op, args in ops: getattr(bp, op)(*args)
    return bp.bounds


def glyph(parts):
    """parts = [(contours, None | (a, b, c, d))] → (the TrueType glyph, its box)"""
    pen = TTGlyphPen(None); bounds = BoundsPen(None)
    for cs, move in parts:
        for target in (pen, bounds):
            to = target
            if move: a, b, c, d = move; s = (d - c) / (b - a); to = TransformPen(target, (s, 0, 0, 1, c - a * s, 0))
            for ops in cs:
                for op, args in ops: getattr(to, op)(*args)
    return pen.glyph(), bounds.bounds


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--src', default=str(POEMS.parent.parent / '.claude/scratch/fonts'))
    ap.add_argument('--out', default=str(POEMS / 'fonts'))
    a = ap.parse_args(); src = pathlib.Path(a.src); out = pathlib.Path(a.out); out.mkdir(parents=True, exist_ok=True)

    def find(name):
        hits = sorted(src.rglob(name))
        return hits[0] if hits else sys.exit(f'{name} is not under {src} (see the top of this file)')
    has = served(find('wenkai-tc.css').read_text(encoding='utf-8'), src / 'google-slices')
    fonts = {'tc': TTFont(find('LXGWWenKaiTC-Regular.ttf'), lazy=True), 'gb': TTFont(find('LXGWWenKai-Regular.ttf'), lazy=True)}
    cmap = {k: f.getBestCmap() for k, f in fonts.items()}

    used = set()
    for f in sorted((POEMS / 'data').glob('*.js')) + sorted((POEMS / 'js').rglob('*.js')) + [POEMS / 'index.html']:
        used.update(ch for ch in f.read_text(encoding='utf-8') if han(ch))
    want = sorted(ch for ch in used if not has(ch))

    glyphs, hmtx, vmtx, chars, frm, none = {}, {}, {}, {}, {'tc': [], 'gb': [], 'made': []}, []
    for ch in want:
        name = 'u%04X' % ord(ch)
        which = next((k for k in ('tc', 'gb') if ord(ch) in cmap[k]), None)
        if which:
            f = fonts[which]; g = cmap[which][ord(ch)]
            gl, b = glyph([(contours(f, g), None)]); adv = f['hmtx'][g][0]; vm = f['vmtx'][g]
        elif ch in COMPOSED:
            parts = []
            for k, donor, keep, move in COMPOSED[ch]:
                f = fonts[k]; g = cmap[k][ord(donor)]
                parts.append(([c for c in contours(f, g) if keep(box(c))], move))
            gl, b = glyph(parts); adv = f['hmtx'][g][0]; db = box([op for c in contours(f, g) for op in c])
            vm = (f['vmtx'][g][0], round(f['vmtx'][g][1] + db[3] - b[3]))     # the same place for the top of the em
            which = 'made'
        else: none.append(ch); continue
        glyphs[name] = gl; hmtx[name] = (adv, round(b[0])); vmtx[name] = vm; chars[ord(ch)] = name; frm[which].append(ch)

    tc = fonts['tc']; notdef = TTGlyphPen(None).glyph()
    fb = FontBuilder(unitsPerEm=tc['head'].unitsPerEm, isTTF=True)
    fb.setupGlyphOrder(['.notdef'] + list(glyphs)); fb.setupCharacterMap(chars)
    fb.setupGlyf({'.notdef': notdef, **glyphs})
    fb.setupHorizontalMetrics({'.notdef': (1000, 0), **hmtx})
    fb.setupHorizontalHeader(ascent=tc['hhea'].ascent, descent=tc['hhea'].descent, lineGap=tc['hhea'].lineGap)
    fb.setupVerticalMetrics({'.notdef': (1000, 0), **vmtx})
    fb.setupVerticalHeader(ascent=tc['vhea'].ascent, descent=tc['vhea'].descent, lineGap=tc['vhea'].lineGap)
    o = tc['OS/2']
    fb.setupOS2(sTypoAscender=o.sTypoAscender, sTypoDescender=o.sTypoDescender, sTypoLineGap=o.sTypoLineGap, usWinAscent=o.usWinAscent,
                usWinDescent=o.usWinDescent, sxHeight=o.sxHeight, sCapHeight=o.sCapHeight, usWeightClass=o.usWeightClass, fsSelection=o.fsSelection)
    fb.setupNameTable(dict(familyName=FAMILY, styleName='Regular', version=f'Version 1.0; {len(glyphs)} characters',
                           copyright='Outlines from LXGW WenKai and LXGW WenKai TC, Copyright 2021-2026 LXGW (https://github.com/lxgw/LxgwWenKai); '
                                     'Copyright 2020 The Klee Project Authors (https://github.com/fontworks-fonts/Klee). A modified version: a selection '
                                     'of their characters, and characters put together from parts of them.',
                           licenseDescription='This Font Software is licensed under the SIL Open Font License, Version 1.1.',
                           licenseInfoURL='https://openfontlicense.org'))
    fb.setupPost()
    fb.font.flavor = 'woff2'; fb.save(str(out / 'poems-kai-extra.woff2'))
    rng = ','.join('U+%X' % cp for cp in sorted(chars))
    (out / 'poems-kai-extra.css').write_text(
        '/* Made by tools/font/build.py: the characters of the poems that LXGW WenKai TC, as Google Fonts serves it, does not have. */\n'
        f'@font-face{{font-family:"{FAMILY}";font-style:normal;font-weight:400;font-display:swap;'
        f'src:url(poems-kai-extra.woff2) format("woff2");unicode-range:{rng}}}\n', encoding='utf-8')
    size = (out / 'poems-kai-extra.woff2').stat().st_size
    print(f'{len(used)} different characters on the page, {len(want)} not in the served font')
    print(f'poems-kai-extra.woff2: {len(glyphs)} characters, {size:,} bytes: {len(frm["tc"])} from LXGW WenKai TC, '
          f'{len(frm["gb"])} from LXGW WenKai ({"".join(frm["gb"])}), {len(frm["made"])} put together ({"".join(frm["made"])})')
    if none: print('NO GLYPH for: ' + ''.join(none) + '   (add a recipe to COMPOSED, or find a font that has them)')


if __name__ == '__main__':
    main()
