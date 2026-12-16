import os
import sys,base64
from playwright.sync_api import sync_playwright
from PIL import Image
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../app/android/app/src/main/res/')
D={'mdpi':1,'hdpi':1.5,'xhdpi':2,'xxhdpi':3,'xxxhdpi':4}
def shot(pg,svg,w,h,bg='transparent',out=None,frac=None):
    s=open(svg).read()
    if frac: inner=f'<div style="width:{int(min(w,h)*frac)}px;height:{int(min(w,h)*frac)}px">{s.replace("<svg ","<svg width=\"100%\" height=\"100%\" ")}</div>'
    else: inner=s.replace('<svg ',f'<svg width="{w}" height="{h}" ')
    pg.set_viewport_size({'width':w,'height':h})
    pg.set_content(f'<html><body style="margin:0;width:{w}px;height:{h}px;display:flex;align-items:center;justify-content:center;background:{bg}">{inner}</body></html>')
    pg.screenshot(path=out,omit_background=(bg=='transparent'))
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page()
    for k,m in D.items():
        shot(pg,'full.svg',int(48*m),int(48*m),out=R+f'mipmap-{k}/ic_launcher.png')
        shot(pg,'round.svg',int(48*m),int(48*m),out=R+f'mipmap-{k}/ic_launcher_round.png')
        shot(pg,'fg.svg',int(108*m),int(108*m),out=R+f'mipmap-{k}/ic_launcher_foreground.png')
    import glob
    for f in glob.glob(R+'drawable*/splash.png'):
        w,h=Image.open(f).size;shot(pg,'full.svg',w,h,bg='#5ec4b6',out=f,frac=.34)
    shot(pg,'full.svg',512,512,out='icon-512.png')
    shot(pg,'full.svg',64,64,out='fav64.png')
    shot(pg,'full.svg',180,180,out='touch180.png')
    b.close()
