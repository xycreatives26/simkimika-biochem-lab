import os;os.makedirs(os.path.join(os.path.dirname(os.path.abspath(__file__)),'shots'),exist_ok=True)
from playwright.sync_api import sync_playwright
URL=__import__('pathlib').Path(__file__).resolve().parents[1].joinpath('dist','SimKimika.html').as_uri()
FAST="()=>{window.runAnim=function(k,m,tb,cb){if(k==='heat')tb.heat+=m;LS.busy=false;cb();}}"
with sync_playwright() as p:
  b=p.chromium.launch();pg=b.new_page(viewport={'width':1400,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto(URL);pg.evaluate("()=>{localStorage.setItem('biochemlab.v2',JSON.stringify({guided:false,lv:{'skill:safety':{stars:3},'skill:glass':{stars:3},'skill:measure':{stars:3},'skill:handle':{stars:3},'test:molisch':{stars:3}}}))}");pg.reload();pg.wait_for_timeout(200)
  st=lambda:pg.evaluate("['test:benedict','learn:benedict','test:barfoed'].map(k=>k+':'+lvOpen(k))")
  print('before benedict:',st())
  pg.evaluate("location.hash='#/play/test:benedict'");pg.wait_for_timeout(200);pg.evaluate(FAST)
  print('learn link in info before:', pg.query_selector('#infod [data-nav="play/learn:benedict"]') is not None)
  for i in range(pg.evaluate('LS.tubes.length')):
    pg.click(f'[data-tube="{i}"]')
    while pg.evaluate(f"!LS.tubes[{i}].done"):
      s=pg.evaluate(f"(()=>{{const tb=LS.tubes[{i}],s=tb.steps[tb.k];return [s.a,s.a==='s'?tb.s:(s.r||'')]}})()")
      pg.click(f'#shelf [data-act="{s[0]}"]'+(f'[data-key="{s[1]}"]' if s[0] in('s','r') else ''))
    pg.evaluate(f"(()=>{{const tb=LS.tubes[{i}];tb.rec.obs=tb.res.obs;tb.rec.inf=tb.res.inf;}})()")
  pg.evaluate("renderTable()");pg.click('#nb');pg.wait_for_timeout(350);pg.click('#check');pg.wait_for_timeout(400)
  print('after benedict:',st())
  print('modal next button:',pg.inner_text('.modal .mbtns .gbtn:last-child'))
  print('notebook link:',pg.query_selector('#rxp [data-nav="play/learn:benedict"]') is not None)
  pg.screenshot(path=str(__import__('pathlib').Path(__file__).resolve().parent/'shots')+'/after_benedict_modal.png')
  pg.click('.modal [data-nav="play/learn:benedict"]');pg.wait_for_timeout(800)
  print('top button:',pg.inner_text('.top .tbtn:last-child'))
  for i in range(5): pg.click('#lnext');pg.wait_for_timeout(200)
  print('final button:',pg.inner_text('#lnext'))
  pg.click('#lnext');pg.wait_for_timeout(300);print('went to:',pg.url.split('#')[1])
  print('ERRORS',errs)
