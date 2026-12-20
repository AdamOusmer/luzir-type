from io import BytesIO
from pathlib import Path
import uharfbuzz as hb
from fontTools.ttLib import TTFont

for path in sorted(Path(__file__).parent.glob('public/fonts/Luzir*-Regular.*')):
    font=TTFont(path,checkChecksums=2)
    word='LUZIR' if 'Display' in path.name else 'STUDIO'
    chars=font.getBestCmap()
    font.flavor=None
    out=BytesIO()
    font.save(out)
    face=hb.Font(hb.Face(out.getvalue()))
    def shape(s,logo=False):
        b=hb.Buffer()
        b.add_str(s)
        b.guess_segment_properties()
        hb.shape(face,b,{'ss20':logo})
        assert all(g.codepoint for g in b.glyph_infos)
        return b
    assert len(shape(word).glyph_infos)==len(word)
    assert len(shape(word,True).glyph_infos)==1
    shape('ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 ÁÉÎÕÜ ç São Paulo · Montréal — À bientôt!')
    for g in word:
        glyph=font['glyf'][chars[ord(g)]]
        assert glyph.numberOfContours==(2 if g in 'DOR' else 1)
    print(path.name,len(chars),'characters, wordmark width',shape(word,True).glyph_positions[0].x_advance)
    if word == 'STUDIO':
        glyf=font['glyf']
        for char in 'TID':
            g=glyf[chars[ord(char)]]
            assert (g.yMin,g.yMax)==(0,687)
        for char in 'TI':
            g=glyf[chars[ord(char)]]
            xs=[x for x,y in g.coordinates if y==0]
            assert max(xs)-min(xs)==71
        logo=glyf[font.getGlyphName(shape(word,True).glyph_infos[0].codepoint)]
        for center in (33,113):
            xs=[x for x,y in logo.coordinates if y==0 and abs(x-center*687/14)<40]
            assert max(xs)-min(xs)==71
