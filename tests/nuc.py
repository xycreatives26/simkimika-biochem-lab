import os;os.makedirs(os.path.join(os.path.dirname(os.path.abspath(__file__)),'shots'),exist_ok=True)
from playwright.sync_api import sync_playwright
URL=__import__('pathlib').Path(__file__).resolve().parents[1].joinpath('dist','SimKimika.html').as_uri()
S=str(__import__('pathlib').Path(__file__).resolve().parent/'shots')+'/'
FAST="()=>{window.runAnim=function(k,m,tb,cb){if(k==='heat')tb.heat+=m;LS.busy=false;cb();}}"
with sync_playwright() as p:
  b=p.chromium.launch();pg=b.new_page(viewport={'width':1400,'height':860});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto(URL);pg.evaluate("()=>localStorage.setItem('biochemlab.v2',JSON.stringify({unlockAll:true,guided:true,lv:{}}))");pg.reload();pg.wait_for_timeout(200)
  # every candidate: can the 4 tests tell them apart?
  print(pg.evaluate("""(()=>{const m=MYSTERY.nucleic;const sig=m.cands.map(c=>m.tests.map(t=>resultFor(t,c).obs).join('|'));return {unique:new Set(sig).size===sig.length,table:m.cands.map((c,i)=>c+': '+m.tests.map(t=>resultFor(t,c).inf[0]).join(' '))}})()"""))
  pg.evaluate("location.hash='#/play/test:murexide'");pg.wait_for_timeout(300);pg.evaluate(FAST)
  for _ in range(3): pg.click('.bottle.hint')
  pg.click('#shelf [data-act="cool"]'); pg.screenshot(path=S+'nuc_bench.png')
  for t in ['dpa','molyb','ag','murexide']:
    pg.evaluate(f"location.hash='#/play/learn:{t}'");pg.wait_for_timeout(700)
    for i in range(5):
      pg.wait_for_timeout(1250)
      if i==3: pg.screenshot(path=S+f'nl_{t}.png')
      if i<4: pg.click('#lnext')
  pg.evaluate("location.hash='#/map'");pg.wait_for_timeout(400)
  pg.evaluate("document.querySelector('.world:last-child').scrollIntoView()");pg.wait_for_timeout(200);pg.screenshot(path=S+'nuc_map.png')
  pg.evaluate("location.hash='#/'");pg.wait_for_timeout(300);print('landing chips:',pg.inner_text('.chips'))
  print('ERRORS',errs)
