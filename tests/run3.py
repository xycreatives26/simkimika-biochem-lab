import os;os.makedirs(os.path.join(os.path.dirname(os.path.abspath(__file__)),'shots'),exist_ok=True)
from playwright.sync_api import sync_playwright
URL=__import__('pathlib').Path(__file__).resolve().parents[1].joinpath('dist','SimKimika.html').as_uri()
S=str(__import__('pathlib').Path(__file__).resolve().parent/'shots')+'/'
errs=[]
FAST="()=>{window.runAnim=function(k,m,tb,cb){if(k==='heat')tb.heat+=m;LS.busy=false;cb();}}"
def step_click(pg,i):
    st=pg.evaluate(f"(()=>{{const tb=LS.tubes[{i}],s=tb.steps[tb.k];return [s.a,s.a==='s'?tb.s:(s.r||'')]}})()")
    pg.click(f'#shelf [data-act="{st[0]}"]'+(f'[data-key="{st[1]}"]' if st[0] in('s','r') else ''))
def record(pg,i):
    e=pg.evaluate(f"LS.tubes[{i}].res")
    pg.click('#nb'); pg.wait_for_timeout(350)
    pg.select_option(f'select[data-rec="obs"][data-i="{i}"]',label=e['obs'])
    pg.select_option(f'select[data-rec="inf"][data-i="{i}"]',label=e['inf'])
    pg.click('#nbd [data-dclose]'); pg.wait_for_timeout(350)
with sync_playwright() as p:
    b=p.chromium.launch()
    # functional pass on desktop
    pg=b.new_page(viewport={'width':1440,'height':900})
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    pg.goto(URL); pg.evaluate("()=>{localStorage.setItem('biochemlab.v2',JSON.stringify({unlockAll:true,guided:false,lv:{}}))}"); pg.reload()
    for tid in ['benedict','spot','hopkins','seliwanoff']:
        pg.evaluate(f"location.hash='#/play/test:{tid}'"); pg.wait_for_timeout(200); pg.evaluate(FAST)
        n=pg.evaluate("LS.tubes.length")
        for i in range(n):
            pg.click(f'[data-tube="{i}"]')
            while pg.evaluate(f"!LS.tubes[{i}].done"): step_click(pg,i)
            record(pg,i)
        pg.click('#nb'); pg.wait_for_timeout(300); pg.click('#check'); pg.wait_for_timeout(300)
        print(tid,'stars',pg.evaluate("LS.stars"), 'drawer open', pg.evaluate("document.querySelector('#nbd').classList.contains('open')"))
        pg.evaluate("closeModal()")
    pg.evaluate("location.hash='#/play/mys:lipid'"); pg.wait_for_timeout(200); pg.evaluate(FAST)
    for tid in ['acrolein','saponification','lb','bromine']:
        pg.click(f'[data-run="{tid}"]'); i=pg.evaluate("LS.sel")
        while pg.evaluate(f"!LS.tubes[{i}].done"): step_click(pg,i)
        record(pg,i)
    pg.click('#nb'); pg.wait_for_timeout(300); pg.select_option('#guess',value=pg.evaluate("LS.unknown")); pg.click('#submit'); pg.wait_for_timeout(300)
    print('mystery stars',pg.evaluate("LS.stars"))
    pg.close()
    views={'desktop':(1440,900),'laptop':(1280,720),'tab_land':(1180,820),'tab_port':(820,1180),'ph_land':(844,390),'ph_port':(390,844)}
    for name,(w,h) in views.items():
        m=b.new_page(viewport={'width':w,'height':h},device_scale_factor=1 if w>1000 else 2,has_touch=w<1000)
        m.add_init_script("document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='.rotmsg{display:none!important}';document.head.appendChild(s)})")
        m.on('pageerror',lambda e:errs.append(str(e)))
        m.goto(URL); m.evaluate("()=>{localStorage.setItem('biochemlab.v2',JSON.stringify({unlockAll:true,guided:true,lv:{}}))}"); m.reload(); m.wait_for_timeout(300)
        m.screenshot(path=S+f'{name}_1landing.png')
        m.goto(URL+'#/play/test:benedict'); m.reload(); m.wait_for_timeout(300)
        # scroll shelf to bottom, then click water bath etc. to prove bench stays visible
        for _ in range(3): m.click('.bottle.hint'); m.wait_for_timeout(120)
        m.evaluate("()=>{const s=document.querySelector('.shelfpane');s.scrollTop=s.scrollHeight}")
        m.click('.bottle.hint'); m.wait_for_timeout(900)
        m.screenshot(path=S+f'{name}_2lab_heating.png')
        m.wait_for_timeout(2500)
        m.screenshot(path=S+f'{name}_3lab_after.png')
        print(name,'page scrollH',m.evaluate("document.documentElement.scrollHeight"),'vh',h)
        m.click('#nb'); m.wait_for_timeout(400); m.screenshot(path=S+f'{name}_4notebook.png')
        m.goto(URL+'#/play/learn:benedict'); m.reload(); m.wait_for_timeout(1400); m.screenshot(path=S+f'{name}_5learn.png')
        m.goto(URL+'#/play/mys:carb'); m.reload(); m.wait_for_timeout(300); m.click('[data-run="benedict"]'); m.screenshot(path=S+f'{name}_6mys.png')
        m.close()
    print('ERRORS',errs); b.close()
