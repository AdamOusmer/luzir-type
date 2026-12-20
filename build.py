from pathlib import Path
import os,re
import skia
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables import otTables as ot
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.svgLib.path import parse_path
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.transformPen import TransformPen
from fontTools.otlLib.builder import buildLigatureSubstSubtable,buildLookup

os.chdir(Path(__file__).parent)
display=re.findall(r'<path d="([^"]+)"',Path('sources/luzir.svg').read_text())
line=Path('sources/studio.svg').read_text().split('stroke-width="1.44687"')[1]
sans=['M'+s for s in line.split('d="')[1].split('"')[0].split('M')[1:]]
sans[1:3]=[''.join(sans[1:3])]
assert len(display)==5 and len(sans)==6

def expanded(svg):
    raw=RecordingPen()
    parse_path(svg,raw)
    path=skia.Path()
    for op,pts in raw.value:
        if op=='endPath': continue
        getattr(path,dict(curveTo='cubicTo',closePath='close').get(op,op))(*[v*100 for xy in pts for v in xy])
    paint=skia.Paint(Style=skia.Paint.kStroke_Style,StrokeWidth=100 * 71 / (687 / 14))
    outline=skia.Path()
    paint.getFillPath(path,outline)
    rec=RecordingPen()
    for verb,pts in skia.AsWinding(skia.Simplify(outline)):
        if verb==skia.Path.kClose_Verb: rec.closePath()
        else:
            fn={0:rec.moveTo,1:rec.lineTo,2:rec.qCurveTo,4:rec.curveTo}[int(verb)]
            fn(*[(p.x()/100,p.y()/100) for p in (pts[1:] if int(verb) else pts)])
    return rec

def word_feature(f,word,glyph):
    table=f['GSUB'].table
    lookup=buildLookup([buildLigatureSubstSubtable({tuple(word):glyph})])
    feat=ot.FeatureRecord()
    feat.FeatureTag='ss20'
    feat.Feature=ot.Feature()
    feat.Feature.FeatureParams=None
    feat.Feature.LookupListIndex=[len(table.LookupList.Lookup)]
    feat.Feature.LookupCount=1
    table.LookupList.Lookup.append(lookup)
    table.LookupList.LookupCount+=1
    records=table.FeatureList.FeatureRecord
    at=next((i for i,r in enumerate(records) if r.FeatureTag>'ss20'),len(records))
    records.insert(at,feat)
    table.FeatureList.FeatureCount+=1
    for script in table.ScriptList.ScriptRecord:
        for lang in [script.Script.DefaultLangSys]+[x.LangSys for x in script.Script.LangSysRecord]:
            if lang:
                lang.FeatureIndex=sorted([i+(i>=at) for i in lang.FeatureIndex]+[at])
                lang.FeatureCount=len(lang.FeatureIndex)
                if at<=lang.ReqFeatureIndex<65535: lang.ReqFeatureIndex+=1

def build(serif):
    source,word,family,axes=('BodoniModa','LUZIR','Luzir Display',dict(wght=550,opsz=17)) if serif else ('Outfit','STUDIO','Luzir Studio',dict(wght=285))
    f=instantiateVariableFont(TTFont('sources/'+source+'.ttf'),axes)
    scale=15 if serif else 687/14
    top=100 if serif else 15
    full=TTGlyphPen(None)
    for char,path in zip(word,display if serif else sans,strict=True):
        if serif:
            rec=RecordingPen()
            parse_path(path,rec)
        else: rec=expanded(path)
        def draw(pen,offset):
            rec.replay(TransformPen(Cu2QuPen(pen,0.5),(scale,0,0,-scale,offset,top*scale)))
        draw(full,0)
        pen=TTGlyphPen(None)
        draw(pen,0)
        g=pen.glyph()
        g.recalcBounds(f['glyf'])
        old=f['glyf'][char]
        advance,left=f['hmtx'][char]
        right=advance-old.xMax
        g.coordinates.translate((left-g.xMin,0))
        g.recalcBounds(f['glyf'])
        f['glyf'][char]=g
        f['hmtx'][char]=(g.xMax+right,left)
    logo=full.glyph()
    logo.recalcBounds(f['glyf'])
    f['glyf']['wordmark']=logo
    f['hmtx']['wordmark']=(logo.xMax,logo.xMin)
    f.setGlyphOrder(list(f['glyf'].glyphOrder)); word_feature(f,word,'wordmark')
    del f['STAT']
    names=f['name']
    names.names=[n for n in names.names if n.nameID not in (1,2,3,4,5,6,16,17,21,22,25)]
    base=family.replace(' ','')
    for nid,s in {1:family,2:'Regular',3:base+'-Regular-0.100',4:family+' Regular',5:'Version 0.100',6:base+'-Regular',10:'Custom '+word+' capitals by Luzir Studio. Based on '+source+'.'}.items():
        names.setName(s,nid,3,1,1033)
    f['OS/2'].usWeightClass=400
    f['head'].fontRevision=.1
    f['OS/2'].recalcAvgCharWidth(f)
    for ext in ['ttf','woff2']:
        f.flavor=None if ext=='ttf' else ext
        f.save('public/fonts/'+base+'-Regular.'+ext)
    print(family,len(f.getBestCmap()))

if __name__ == '__main__':
    import sys
    if '--studio-only' not in sys.argv:
        build(True)
    build(False)
