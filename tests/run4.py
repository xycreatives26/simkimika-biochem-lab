import os;os.makedirs(os.path.join(os.path.dirname(os.path.abspath(__file__)),'shots'),exist_ok=True)
from playwright.sync_api import sync_playwright
URL=__import__('pathlib').Path(__file__).resolve().parents[1].joinpath('dist','SimKimika.html').as_uri()
S=str(__import__('pathlib').Path(__file__).resolve().parent/'shots')+'/'
errs=[]
def run(pg,tag,full=True):
    pg.goto(URL); pg.evaluate("()=>localStorage.setItem('biochemlab.v2',JSON.stringify({unlockAll:true,guided:true,lv:{}}))"); pg.goto(URL+'#/play/skill:safety'); pg.reload(); pg.wait_for_timeout(300)
    for i in [0,1,6]: pg.click(f'.ppe button[data-i="{i}"]'); pg.wait_for_timeout(150)
    pg.wait_for_timeout(400); pg.screenshot(path=S+f'{tag}_a_ppe_partial.png')
    pg.click('.ppe button[data-i="6"]')
    for i in [2,3,4]: pg.click(f'.ppe button[data-i="{i}"]')
    pg.wait_for_timeout(500); pg.screenshot(path=S+f'{tag}_b_ppe_full.png')
    if not full: return
    pg.click('#enter'); pg.wait_for_timeout(900); pg.screenshot(path=S+f'{tag}_c_enter.png'); pg.wait_for_timeout(1200)
    for qi in range(6):
        pg.screenshot(path=S+f'{tag}_q{qi+1}_pre.png')
        for o in pg.query_selector_all('.opt'):
            o.click(); pg.wait_for_timeout(100)
            if pg.query_selector('.opt.y'): break
        pg.wait_for_timeout(2600); pg.screenshot(path=S+f'{tag}_q{qi+1}_ok.png'); pg.click('#nx'); pg.wait_for_timeout(300)
    # measure
    pg.evaluate("location.hash='#/play/skill:measure'"); pg.wait_for_timeout(300)
    pg.click('.opt[data-o="1"]'); pg.wait_for_timeout(900); pg.screenshot(path=S+f'{tag}_m1_wrong.png')
    pg.click('.opt[data-o="0"]'); pg.wait_for_timeout(900); pg.screenshot(path=S+f'{tag}_m1_ok.png'); pg.click('#nx')
    for k in range(3):
        a=pg.evaluate("(()=>{return [...document.querySelectorAll('.opt')].map(o=>o.textContent)})()")
        for o in pg.query_selector_all('.opt'):
            o.click(); pg.wait_for_timeout(100)
            if k==0: pg.screenshot(path=S+f'{tag}_m2_pick.png')
            if pg.query_selector('.opt.y'): break
        pg.click('#nx'); pg.wait_for_timeout(200)
    for t in [37]:
        for _ in range(3): pg.click('[data-d="10"]'); pg.wait_for_timeout(350)
        pg.click('[data-d="5"]'); pg.wait_for_timeout(450); pg.screenshot(path=S+f'{tag}_m3_pour.png')
        pg.wait_for_timeout(700)
        pg.click('[data-d="1"]'); pg.wait_for_timeout(500); pg.screenshot(path=S+f'{tag}_m4_drop.png')
    # handle
    pg.evaluate("location.hash='#/play/skill:handle'"); pg.wait_for_timeout(300)
    for i in range(5):
        pg.click(f'[data-k="{i}"]'); pg.wait_for_timeout(1500); pg.screenshot(path=S+f'{tag}_h{i+1}.png')
    pg.click('#nx'); pg.wait_for_timeout(300)
    for i in range(5):
        pg.click(f'[data-k="{i}"]'); pg.wait_for_timeout(1700); pg.screenshot(path=S+f'{tag}_l{i+1}.png')
    pg.click('#nx'); pg.wait_for_timeout(300)
    for _ in range(4): pg.click('#sq'); pg.wait_for_timeout(120)
    pg.screenshot(path=S+f'{tag}_d.png')
    pg.evaluate("location.hash='#/play/skill:glass'"); pg.wait_for_timeout(300)
    for g in pg.query_selector_all('.gi'):
        g.click(); pg.wait_for_timeout(80)
        if pg.query_selector('.gi.ok'): break
    pg.wait_for_timeout(400); pg.screenshot(path=S+f'{tag}_g.png')
with sync_playwright() as p:
    b=p.chromium.launch()
    for tag,(w,h) in {'desk':(1440,900)}.items():
        pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=1 if w>1000 else 2)
        pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        run(pg,tag,full=(tag=='desk')); 
        if tag!='desk':
            pg.evaluate("location.hash='#/play/skill:handle'"); pg.wait_for_timeout(300)
            for i in range(4): pg.click(f'[data-k="{i}"]'); pg.wait_for_timeout(300)
            pg.wait_for_timeout(1500); pg.screenshot(path=S+f'{tag}_h4.png')
        pg.close()
    print('ERRORS',errs); b.close()
