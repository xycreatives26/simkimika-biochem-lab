import os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import json
f=TTFont(os.path.join(os.path.dirname(os.path.abspath(__file__)),'fredoka-latin-600-normal.woff2')  # get from npm @fontsource/fredoka (OFL))
gs=f.getGlyphSet();cmap=f.getBestCmap();upm=f['head'].unitsPerEm
cap=f['OS/2'].sCapHeight
CAP=29.0;BASE=128.0;CX=80.0   # cap height in tile units, baseline, center
s=CAP/cap
names=[cmap[ord(c)] for c in 'SK'];track=-0.02*upm
total=sum(gs[n].width for n in names)+track
x=CX/s-total/2;d=''
for n in names:
    pen=SVGPathPen(gs);tp=TransformPen(pen,(s,0,0,-s,x*s,BASE))
    gs[n].draw(tp);d+=pen.getCommands();x+=gs[n].width+track
NAVY='#1d2433';TEAL='#5ec4b6';PINK='#d6336c';YEL='#ffd84d'
def art(text_d=d):
    return f'''<path d="M71 32 C91 26 91 20 79 18 C67 16 67 10 87 4" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>
<path d="M87 32 C67 26 67 20 79 18 C91 16 91 10 71 4" fill="none" stroke="{YEL}" stroke-width="4.5" stroke-linecap="round"/>
<path d="M67 42 V62 L25 121 Q19 138 37 138 H123 Q141 138 135 121 L93 62 V42" fill="#fff" stroke="{NAVY}" stroke-width="5" stroke-linejoin="round"/>
<path d="M53 80 L25 121 Q19 138 37 138 H123 Q141 138 135 121 L107 80 Z" fill="{PINK}" stroke="{NAVY}" stroke-width="5" stroke-linejoin="round"/>
<rect x="61" y="36" width="38" height="9" rx="4.5" fill="#fff" stroke="{NAVY}" stroke-width="5"/>
<path d="{text_d}" fill="{YEL}" stroke="{NAVY}" stroke-width="1.6" stroke-linejoin="round" paint-order="stroke"/>'''
def full():  # square tile w/ shadow
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -3 168 172"><rect x="0" y="6" width="160" height="160" rx="36" fill="{NAVY}"/><rect x="0" y="0" width="160" height="160" rx="36" fill="{TEAL}" stroke="{NAVY}" stroke-width="5"/><g transform="translate(0,9)">{art()}</g></svg>'''
def roundi():
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 168 168"><circle cx="80" cy="80" r="77" fill="{TEAL}" stroke="{NAVY}" stroke-width="5"/><g transform="translate(80,84) scale(.78) translate(-80,-71)">{art()}</g></svg>'''
def fg():   # adaptive foreground, 108 canvas, safe 66 center
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108"><g transform="translate(54,55) scale(.46) translate(-80,-71)">{art()}</g></svg>'''
open('full.svg','w').write(full())
open('round.svg','w').write(roundi())
open('fg.svg','w').write(fg())
json.dump({'TEAL':TEAL},open('meta.json','w'))
print('glyph path chars',len(d))
