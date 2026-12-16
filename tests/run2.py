import os;os.makedirs(os.path.join(os.path.dirname(os.path.abspath(__file__)),'shots'),exist_ok=True)
from playwright.sync_api import sync_playwright
URL=__import__('pathlib').Path(__file__).resolve().parents[1].joinpath('dist','SimKimika.html').as_uri()
S=str(__import__('pathlib').Path(__file__).resolve().parent/'shots')+'/'
errs=[]
FAST="()=>{window.runAnim=function(k,m,tb,cb){if(k==='heat')tb.heat+=m;LS.busy=false;cb();}}"
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1400,'height':900})
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    pg.goto(URL); pg.wait_for_timeout(400); pg.screenshot(path=S+'01_landing.png')
    pg.click('#start',force=True); pg.wait_for_timeout(300); pg.screenshot(path=S+'02_map_locked.png',full_page=True)
    def answer_quiz():
        while pg.query_selector('.opt'):
            for o in pg.query_selector_all('.opt:not([disabled])'):
                o.click()
                if pg.query_selector('.opt.y'): break
            pg.click('#nx')
    pg.click('[data-nav="play/skill:safety"]'); pg.wait_for_timeout(200)
    for i in range(5): pg.click(f'.ppe button[data-i="{i}"]')
    pg.click('#enter'); pg.wait_for_timeout(2000); answer_quiz(); assert 'complete' in pg.inner_text('#skp')
    pg.screenshot(path=S+'03_skill_done.png')
    pg.click('#skp [data-nav="play/skill:glass"]'); pg.wait_for_timeout(200)
    while pg.query_selector('#fin') is None:
        for g in pg.query_selector_all('.gi:not(.ok)'):
            g.click()
            if pg.query_selector(f'.gi.ok[data-g="{g.get_attribute("data-g")}"]'): break
    pg.click('#fin')
    pg.click('#skp [data-nav="play/skill:measure"]'); pg.wait_for_timeout(200)
    answer_quiz()
    for t in [37,64,89]:
        for _ in range(t//10): pg.click('[data-d="10"]')
        for _ in range(t%10): pg.click('[data-d="1"]')
        pg.click('#chk')
    pg.click('#skp [data-nav="play/skill:handle"]'); pg.wait_for_timeout(200)
    for arr in ['HEAT_ORDER','LAYER_ORDER']:
        for i in range(len(pg.evaluate(arr))): pg.click(f'[data-k="{i}"]')
        pg.click('#nx')
    for n in [5,8]:
        for _ in range(n): pg.click('#sq')
        pg.click('#dn')
    assert 'Lab pass' in pg.inner_text('#skp'), pg.inner_text('#skp')
    pg.click('#skp [data-nav="map"]'); pg.wait_for_timeout(300)
    pg.screenshot(path=S+'04_map_open.png',full_page=True)
    # learn lesson
    pg.click('[data-nav="play/test:molisch"]'); pg.wait_for_timeout(300)
    pg.evaluate("()=>{P.unlockAll=true;save();}")
    pg.evaluate("location.hash='#/play/learn:benedict'"); pg.wait_for_timeout(1200)
    for i in range(6):
        pg.wait_for_timeout(3200 if i==3 else 1300)
        pg.screenshot(path=S+f'05_learn_{i+1}.png')
        if i<5: pg.click('#lnext')
    pg.click('#lnext'); pg.wait_for_timeout(400)
    assert 'barfoed' in pg.url
    # accountability on molisch
    pg.evaluate("location.hash='#/play/test:molisch'"); pg.wait_for_timeout(300)
    pg.evaluate(FAST)
    pg.click('#guided')  # guided off
    pg.click('#shelf [data-act="s"][data-key="fructose"]')  # wrong sample -> ruin
    pg.screenshot(path=S+'06_contaminated.png')
    pg.click('#discard')
    pg.click('#shelf [data-act="s"][data-key="glucose"]'); pg.click('#shelf [data-act="r"][data-key="molisch"]'); pg.click('#shelf [data-act="shake"]')
    pg.click('#shelf [data-act="r"][data-key="h2so4"]')  # no tilt -> hazard
    pg.screenshot(path=S+'07_acid_hazard.png')
    pg.click('#discard')
    pg.click('#shelf [data-act="heat"]')  # heat empty -> hazard 2
    pg.click('#discard')
    pg.click('#shelf [data-act="r"][data-key="h2so4"]')  # 3rd hazard (out of order hazardous)
    pg.wait_for_timeout(300); pg.screenshot(path=S+'08_stopped.png')
    assert pg.query_selector('.modal') and 'stopped' in pg.inner_text('.modal')
    pg.click('.modal [data-retry]'); pg.wait_for_timeout(300)
    # run all tests perfectly with guided off
    res={}
    for tid in pg.evaluate("TESTS.map(t=>t.id)"):
        pg.evaluate(f"location.hash='#/play/test:{tid}'"); pg.wait_for_timeout(120); pg.evaluate(FAST)
        if pg.is_checked('#guided'): pg.click('#guided')
        n=pg.evaluate("LS.tubes.length")
        for i in range(n):
            pg.click(f'[data-tube="{i}"]'); g=0
            while pg.evaluate(f"!LS.tubes[{i}].done"):
                st=pg.evaluate(f"(()=>{{const tb=LS.tubes[{i}],s=tb.steps[tb.k];return [s.a,s.a==='s'?tb.s:(s.r||'')]}})()")
                sel=f'#shelf [data-act="{st[0]}"]'+(f'[data-key="{st[1]}"]' if st[0] in('s','r') else '')
                pg.click(sel); g+=1; assert g<20
            e=pg.evaluate(f"LS.tubes[{i}].res")
            pg.select_option(f'select[data-rec="obs"][data-i="{i}"]',label=e['obs'])
            pg.select_option(f'select[data-rec="inf"][data-i="{i}"]',label=e['inf'])
        pg.click('#nb'); pg.wait_for_timeout(350); pg.click('#check'); pg.wait_for_timeout(150)
        res[tid]=pg.evaluate("LS.stars")
        if tid=='benedict':
            pg.screenshot(path=S+'09_level_end.png'); pg.click('.modal [data-close]'); pg.wait_for_timeout(200)
            pg.evaluate("document.querySelector('#rxp').scrollIntoView()"); pg.screenshot(path=S+'10_reactions.png')
        pg.evaluate("closeModal()")
    print('stars',res)
    # mysteries
    for cat in ['carb','lipid','protein','nucleic']:
        for trial in range(2):
            pg.evaluate(f"location.hash='#/play/mys:{cat}'"); pg.evaluate("route()"); pg.wait_for_timeout(150); pg.evaluate(FAST)
            tests=pg.evaluate(f"MYSTERY['{cat}'].tests"); port=pg.evaluate(f"MYSTERY['{cat}'].portions")
            for tid in tests[:port]:
                pg.click(f'[data-run="{tid}"]'); i=pg.evaluate("LS.sel")
                while pg.evaluate(f"!LS.tubes[{i}].done"):
                    st=pg.evaluate(f"(()=>{{const tb=LS.tubes[{i}],s=tb.steps[tb.k];return [s.a,s.a==='s'?tb.s:(s.r||'')]}})()")
                    pg.click(f'#shelf [data-act="{st[0]}"]'+(f'[data-key="{st[1]}"]' if st[0] in('s','r') else ''))
                e=pg.evaluate(f"LS.tubes[{i}].res")
                pg.select_option(f'select[data-rec="obs"][data-i="{i}"]',label=e['obs'])
                pg.select_option(f'select[data-rec="inf"][data-i="{i}"]',label=e['inf'])
            unk=pg.evaluate("LS.unknown")
            guess=unk if trial==0 else pg.evaluate("LS.m.cands.find(c=>c!==LS.unknown)")
            pg.click('#nb'); pg.wait_for_timeout(350); pg.select_option('#guess',value=guess); pg.click('#submit'); pg.wait_for_timeout(200)
            print(cat,trial,unk,'stars',pg.evaluate("LS.stars"))
            if cat=='carb' and trial==0:
                pg.screenshot(path=S+'11_mys_end.png'); pg.evaluate("closeModal()")
                pg.evaluate("document.querySelector('#dtp').scrollIntoView()"); pg.screenshot(path=S+'12_mys_key.png')
            pg.evaluate("closeModal()")
    # mystery bench mid-way screenshot
    pg.evaluate("location.hash='#/play/mys:protein'"); pg.evaluate('route()'); pg.wait_for_timeout(200)
    pg.click('[data-run="biuret"]'); pg.click('[data-act="s"]'); pg.screenshot(path=S+'13_mys_bench.png')
    pg.evaluate("location.hash='#/map'"); pg.wait_for_timeout(300); pg.screenshot(path=S+'14_map_progress.png',full_page=True)
    m=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    m.on('pageerror',lambda e:errs.append(str(e)))
    m.goto(URL); m.evaluate("()=>localStorage.setItem('biochemlab.v2',JSON.stringify({unlockAll:true,guided:true,lv:{}}))"); m.reload(); m.wait_for_timeout(300)
    m.screenshot(path=S+'15_m_landing.png')
    m.goto(URL+'#/map'); m.wait_for_timeout(300); m.screenshot(path=S+'16_m_map.png')
    m.goto(URL+'#/play/learn:benedict'); m.wait_for_timeout(1500); m.screenshot(path=S+'17_m_learn.png')
    print('ERRORS',errs); b.close()
