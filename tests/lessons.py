import os;os.makedirs(os.path.join(os.path.dirname(os.path.abspath(__file__)),'shots'),exist_ok=True)
from playwright.sync_api import sync_playwright
URL=__import__('pathlib').Path(__file__).resolve().parents[1].joinpath('dist','SimKimika.html').as_uri()
S=str(__import__('pathlib').Path(__file__).resolve().parent/'shots')+'/'
with sync_playwright() as p:
  b=p.chromium.launch();pg=b.new_page(viewport={'width':1400,'height':860});errs=[]
  pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
  pg.goto(URL)
  ids=pg.evaluate("TESTS.map(t=>t.id)")
  lv={'skill:'+s:{'stars':3} for s in ['safety','glass','measure','handle']}
  lv['test:molisch']={'stars':3}
  pg.evaluate("lv=>localStorage.setItem('biochemlab.v2',JSON.stringify({guided:true,lv}))",lv);pg.reload();pg.wait_for_timeout(200)
  print('lesson molisch open:',pg.evaluate("lvOpen('learn:molisch')"),' lesson benedict open:',pg.evaluate("lvOpen('learn:benedict')"))
  for t in ids: lv['test:'+t]={'stars':3}
  pg.evaluate("lv=>localStorage.setItem('biochemlab.v2',JSON.stringify({guided:true,lv}))",lv);pg.reload();pg.wait_for_timeout(200)
  pg.evaluate("location.hash='#/map'");pg.wait_for_timeout(400)
  print('badges on map:',len(pg.query_selector_all('.lchip')))
  pg.screenshot(path=S+'map.png',full_page=True)
  for t in ids:
    pg.evaluate(f"location.hash='#/play/learn:{t}'");pg.wait_for_timeout(600)
    n=pg.evaluate("document.querySelectorAll('.tld').length")
    for i in range(n):
      pg.wait_for_timeout(1250)
      if i==(2 if n<=4 else 3): pg.screenshot(path=S+f'{t}.png')
      if i<n-1: pg.click('#lnext')
    last=pg.inner_text('#lnext');pg.click('#lnext');pg.wait_for_timeout(300)
    print(f'{t:15} steps={n} final="{last}" -> {pg.url.split("#")[1]}')
  print('ERRORS',errs)
