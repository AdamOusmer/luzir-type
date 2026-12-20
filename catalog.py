from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
import json, zipfile, unicodedata
root=Path(__file__).parent
out=root/'src/type'
for family,letter,license in [('Display','R','Bodoni'),('Studio','O','Outfit')]:
    path=root/'public/fonts'/f'Luzir{family}-Regular.ttf'
    f=TTFont(path)
    glyphs=f.getGlyphSet()
    pen=SVGPathPen(glyphs)
    glyphs[letter].draw(pen)
    g=f['glyf'][letter]
    groups={}
    for code in sorted(f.getBestCmap()):
        c=chr(code)
        cat=unicodedata.category(c)
        group='A–Z' if c.isascii() and c.isalpha() else 'Extended' if cat.startswith('L') else 'Figures' if cat.startswith('N') else 'Punctuation' if cat.startswith('P') else 'Symbols'
        groups.setdefault(group,[]).append([c,unicodedata.name(c,'Control').title()])
    info=dict(groups=groups,path=pen.getCommands(),box=f'{g.xMin-80} {-g.yMax-80} {g.xMax-g.xMin+160} {g.yMax-g.yMin+160}',points=[list(pt) for pt in g.coordinates])
    (out/f'{family}.json').write_text(json.dumps(info,ensure_ascii=False))
    with zipfile.ZipFile(root/'public/fonts'/f'Luzir{family}.zip','w',zipfile.ZIP_DEFLATED) as z:
        for file in [path,path.with_suffix('.woff2'),root/'public/fonts'/f'{license}-OFL.txt']: z.write(file,file.name)
