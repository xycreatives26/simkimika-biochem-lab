# SimKimika build: python3 build.py  ->  dist/SimKimika.html (and app/www/index.html)
import os;os.chdir(os.path.dirname(os.path.abspath(__file__)))
import pathlib,base64
src=pathlib.Path('src')
font=base64.b64encode(open('assets/fonts/SpaceGrotesk-latin-wght.woff2','rb').read()).decode()
ff="@font-face{font-family:'SG';font-style:normal;font-weight:300 700;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}"%font
css=(src/'style.css').read_text().replace('/*FONTFACE*/',ff)
js='\n'.join((src/f).read_text() for f in ['orient.js','sound.js','data.js','skills.js','data2.js','data3.js','learn.js','lesson-engine.js','lessons.js','lessons-nucleic.js','about.js','app.js'])
html=f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#1e2740">
<title>SimKimika: BioChem Virtual Lab</title>
<link rel="manifest" href="manifest.webmanifest">
/*ICONLINKS*/
<!-- Space Grotesk font: SIL Open Font License 1.1 -->
<style>{css}</style></head>
<body><div id="app"></div><div id="toast" class="toast"></div><div id="report"></div>
<script>
"use strict";
{js}
</script></body></html>'''
out=pathlib.Path('dist');out.mkdir(exist_ok=True)
(out/'SimKimika.html').write_text(html)
print(len(html))

import base64,urllib.parse
_p='dist/SimKimika.html';_h=open(_p).read()
_svg=open('src/icon.svg').read()
_png=base64.b64encode(open('assets/icon/apple-touch-180.png','rb').read()).decode()
_links=('<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,'+urllib.parse.quote(_svg)+'">'
 '<link rel="apple-touch-icon" href="data:image/png;base64,'+_png+'">')
_h=_h.replace('/*ICONLINKS*/',_links,1)
_h=_h.replace('<div class="alogo">🧪</div>','<div class="alogo">'+_svg.replace('<svg ','<svg width="100%" height="100%" aria-hidden="true" ',1)+'</div>',1)
open(_p,'w').write(_h)

import shutil
if os.path.isdir('app/www'):shutil.copy(_p,'app/www/index.html')
print('built',_p)
shutil.copy(_p,'index.html')  # GitHub Pages opens this at the site root
