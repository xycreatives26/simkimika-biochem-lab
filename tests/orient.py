import os;os.makedirs(os.path.join(os.path.dirname(os.path.abspath(__file__)),'shots'),exist_ok=True)
from playwright.sync_api import sync_playwright
URL=__import__('pathlib').Path(__file__).resolve().parents[1].joinpath('dist','SimKimika.html').as_uri()
with sync_playwright() as p:
  b=p.chromium.launch()
  for name,kw in [('desktop',dict(viewport={'width':1280,'height':800})),
                  ('phone portrait',dict(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,screen={'width':390,'height':844})),
                  ('phone landscape',dict(viewport={'width':844,'height':390},is_mobile=True,has_touch=True,screen={'width':844,'height':390})),
                  ('tablet portrait',dict(viewport={'width':820,'height':1180},is_mobile=True,has_touch=True,screen={'width':820,'height':1180}))]:
    c=b.new_context(**kw);pg=c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(URL);pg.wait_for_timeout(300)
    vis=pg.evaluate("(e=>e?getComputedStyle(e).display:'none')(document.querySelector('.rotmsg'))")
    print(f'{name:16} rotate prompt shown: {vis=="flex"}  errors: {errs}')
    if name=='phone portrait':pg.screenshot(path=str(__import__('pathlib').Path(__file__).resolve().parent/'shots')+'/rot.png')
    c.close()
