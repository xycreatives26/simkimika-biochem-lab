import os;os.makedirs(os.path.join(os.path.dirname(os.path.abspath(__file__)),'shots'),exist_ok=True)
from playwright.sync_api import sync_playwright
URL=__import__('pathlib').Path(__file__).resolve().parents[1].joinpath('dist','SimKimika.html').as_uri()
S=str(__import__('pathlib').Path(__file__).resolve().parent/'shots')+'/'
with sync_playwright() as p:
  b=p.chromium.launch();errs=[]
  for tag,(w,h) in {'d':(1280,800),'m':(390,844)}.items():
    pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=1 if w>1000 else 2);pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(URL);pg.wait_for_timeout(300)
    pg.evaluate("window.scrollTo(0,document.body.scrollHeight)");pg.wait_for_timeout(200);pg.screenshot(path=S+f'ab_{tag}_landing.png')
    pg.click('.lfoot a[data-nav="about/about"]');pg.wait_for_timeout(500);pg.screenshot(path=S+f'ab_{tag}_top.png')
    print(tag,'sections:',pg.evaluate("[...document.querySelectorAll('.asec h2')].map(h=>h.textContent)"))
    pg.click('.atabs [data-sec="privacy"]');pg.wait_for_timeout(900);pg.screenshot(path=S+f'ab_{tag}_privacy.png')
    pg.evaluate("window.scrollTo(0,document.body.scrollHeight)");pg.wait_for_timeout(300);pg.screenshot(path=S+f'ab_{tag}_end.png')
    pg.click('.top [data-nav=""]');pg.wait_for_timeout(300);pg.click('.lfoot a[data-nav="about/disclaimer"]');pg.wait_for_timeout(500)
    print(tag,'disclaimer in view:',pg.evaluate("(()=>{const r=document.querySelector('#sec-disclaimer').getBoundingClientRect();return r.top<innerHeight&&r.bottom>0})()"))
  print('ERRORS',errs)
