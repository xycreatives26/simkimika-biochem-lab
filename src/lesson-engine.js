/* ===== Generic animated lesson engine =====
   A lesson = actors (molecules/ions) + steps. Each step sets the camera view, the tube's look,
   where each actor sits (actors not listed are hidden), arrows, an equation and callouts. */
const CAM={tube:[-255,10,870,580],mol:[305,20,870,580],both:[-20,0,1140,760]};
function actorSVG(a){
  const[label,shape,color,tc]=a,txt=tc||INK,f='font-family="ui-monospace,monospace" font-weight="700"';
  if(shape==='ion')return`<circle class="ab" r="27" fill="${color}" stroke="${INK}" stroke-width="3.5"/><text class="al" y="6" text-anchor="middle" font-size="16" fill="${txt}" ${f}>${label}</text>`;
  if(shape==='ring')return`<polygon class="ab" points="0,-40 35,-20 35,20 0,40 -35,20 -35,-20" fill="${color}" stroke="${INK}" stroke-width="3.5"/><text class="al" y="5" text-anchor="middle" font-size="13" ${label.length>6?'textLength="60" ':''}lengthAdjust="spacingAndGlyphs" fill="${txt}" ${f}>${label}</text>`;
  const w=Math.max(64,label.length*10.5+28);
  return`<rect class="ab" x="${-w/2}" y="-20" width="${w}" height="40" rx="20" fill="${color}" stroke="${INK}" stroke-width="3"/><text class="al" y="6" text-anchor="middle" font-size="15" fill="${txt}" ${f}>${label}</text>`;
}
function lessonSVG(L){
  const ink=INK;
  return`<svg id="stage" class="gstage" viewBox="-255 10 870 580" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
  <defs><pattern id="lgrid2" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#2f5bd3" stroke-opacity=".08"/></pattern>
   <marker id="arh" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e08a1e"/></marker></defs>
  <rect x="-600" y="-300" width="2400" height="1400" fill="url(#lgrid2)"/>
  <rect x="-200" y="560" width="620" height="22" rx="6" fill="#c9915a" stroke="${ink}" stroke-width="4"/>
  <g id="lbath" class="fade"><rect x="60" y="400" width="240" height="160" rx="14" fill="#d7dee6" stroke="${ink}" stroke-width="4"/><rect x="72" y="414" width="216" height="134" rx="6" fill="#9fd0f2" opacity=".85"/>
   ${[100,180,250].map((x,i)=>`<circle cx="${x}" cy="520" r="6" fill="#fff" stroke="${ink}" stroke-width="3"><animate attributeName="cy" values="540;430;540" dur="${1.2+i*.3}s" repeatCount="indefinite"/></circle>`).join('')}</g>
  <g id="lflame" class="fade"><path d="M180 560q-40-40-10-90q10 30 25 20q-5-40 25-70q-5 50 25 80q25 30-5 60z" fill="#f59e0b" stroke="${ink}" stroke-width="3"/><path d="M190 556q-18-22 0-48q12 22 22 0q14 30 0 48z" fill="#fde68a"/></g>
  <g id="ltubew"><g id="ltube"></g></g>
  <g id="lmag" class="fade"><circle cx="180" cy="380" r="44" fill="none" stroke="${ink}" stroke-width="4" stroke-dasharray="8 6"/><path d="M215 352L400 40M215 408L400 590" stroke="${ink}" stroke-width="2.5" stroke-dasharray="8 8" fill="none"/>
   <rect x="400" y="30" width="680" height="560" rx="22" fill="#fffdf6" stroke="${ink}" stroke-width="4"/><text x="430" y="70" font-size="20" font-family="ui-monospace,monospace" fill="#5b6680">${esc(L.zoom||'× 10,000,000 · inside the tube')}</text></g>
  <g id="lacts">${Object.keys(L.actors).map(id=>`<g class="act" data-id="${id}" style="opacity:0;transform:translate(740px,300px)">${actorSVG(L.actors[id])}</g>`).join('')}</g>
  <g id="larrows"></g><g id="leq" class="fade"><rect x="430" y="86" width="620" height="40" rx="10" fill="${ink}"/><text id="leqt" x="740" y="113" text-anchor="middle" fill="#fff" font-size="16" font-family="ui-monospace,monospace"></text></g>
  <g id="lcall"></g>
  </svg>`;
}
function renderLesson(id,key){
  LS=null;const L=LESSONS[id],w=lvWorld(key);let si=0,cam=CAM[L.steps[0].view||'tube'].slice(),raf=0,tube={};
  const nx=nextLevel(key);
  app.innerHTML=`<div class="top" style="--w:${w.color}"><button class="tbtn" data-nav="map">◀ Map</button><div class="ttl"><span class="wdot"></span>${esc(L.title)}<small>Lesson · ${esc(w.name)}</small></div><button class="tbtn" data-nav="${nx?'play/'+nx:'map'}">Next level ▶</button></div>
  <div class="learn" style="--w:${w.color};--wl:${w.light}">
   <div class="panel lstage"><div class="counters" id="lcount"></div><div class="stagebox">${lessonSVG(L)}<button class="gbtn sm ghost replay" id="lreplay">↺ Replay</button></div>
     <div class="legend">${(L.legend||[]).map(([c,t])=>`<span><i style="background:${c}"></i>${esc(t)}</span>`).join('')}</div></div>
   <aside class="lside"><div class="panel lcard"><div class="lc-top"><span id="lnum"></span><span class="tag" id="ltag"></span></div><h2 id="lt"></h2><div id="lb" class="lb"></div>
     <div class="lnav"><button class="gbtn ghost" id="lback">← Back</button><button class="gbtn" id="lnext"></button></div><div class="kbd">← → to step · R to replay</div></div>
     <div class="panel"><h3>You'll learn</h3><ul class="learnlist" id="ll"></ul></div></aside>
   <div class="panel ltl" id="ltl"></div></div>`;
  setTopH();
  const svg=$('#stage'),acts={};$$('.act',svg).forEach(g=>acts[g.dataset.id]=g);
  const setCam=v=>svg.setAttribute('viewBox',v.map(n=>n.toFixed(1)).join(' '));
  function camTo(to){cancelAnimationFrame(raf);const from=cam.slice(),t0=performance.now(),D=900;
    const f=now=>{let p=Math.min(1,(now-t0)/D);p=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;cam=from.map((a,i)=>a+(to[i]-a)*p);setCam(cam);if(p<1)raf=requestAnimationFrame(f);};raf=requestAnimationFrame(f);}
  const vis=(sel,on)=>{$(sel,svg).style.opacity=on?1:0;};
  function drawTube(t){
    const g=$('#ltube',svg),v=Object.assign({level:.45},t);
    g.innerHTML=L.vessel==='paper'?`<g transform="translate(60,250)">${paperSVG(v).replace('<svg ','<svg width="240" height="240" ')}</g>`:tubeSVG(v).replace('<svg ','<svg x="110" y="60" width="140" height="467" ');
    $('#ltubew',svg).style.transform=t.tilt?'rotate(38deg)':'none';
  }
  function show(i,replay){
    si=i;const S=L.steps[i];
    if(replay)Object.values(acts).forEach(g=>{g.style.transition='none';g.style.opacity=0;});
    requestAnimationFrame(()=>{
      Object.values(acts).forEach(g=>g.style.transition='');
      Object.entries(acts).forEach(([aid,g])=>{
        const p=S.a&&S.a[aid];
        if(!p){g.style.opacity=0;return;}
        g.style.opacity=1;g.style.transform=`translate(${p[0]}px,${p[1]}px)`;
        const o=p[2]||{},base=L.actors[aid];
        const al=g.querySelector('.al'),lt=o.l||base[0];al.textContent=lt;if(base[1]==='ring'){if(lt.length>6)al.setAttribute('textLength','60');else al.removeAttribute('textLength');}if(base[1]==='mol'){const w=Math.max(64,lt.length*10.5+28),rc=g.querySelector('.ab');rc.setAttribute('width',w);rc.setAttribute('x',-w/2);}g.querySelector('.ab').setAttribute('fill',o.c||base[2]);
        g.querySelector('.al').setAttribute('fill',o.tc||base[3]||INK);g.classList.toggle('hl',!!o.hl);
      });
    });
    tube=Object.assign({},tube,S.tube||{});drawTube(tube);
    vis('#lbath',tube.heat);vis('#lflame',tube.burn);vis('#lmag',S.view!=='tube');
    vis('#leq',!!S.eq);$('#leqt',svg).textContent=S.eq||'';
    $('#larrows',svg).innerHTML=(S.arrows||[]).map(([x1,y1,x2,y2])=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#e08a1e" stroke-width="3.5" stroke-dasharray="8 7" fill="none" marker-end="url(#arh)" class="flowl"/>`).join('')+
      (S.x||[]).map(([x,y])=>`<g class="popg"><circle cx="${x}" cy="${y}" r="17" fill="#c0392b" stroke="#fff" stroke-width="3"/><path d="M${x-6} ${y-6}l12 12M${x+6} ${y-6}l-12 12" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></g>`).join('');
    $('#lcall',svg).innerHTML=(S.call||[]).map(c=>callout(i+1,c[0],c[1],c[2],c[3],c[4]).replace(`data-s="${i+1}"`,'class="popg"')).join('');
    camTo(CAM[S.view||'tube']);
    $('#lcount').innerHTML=L.cl.map((lb,k)=>`<div class="ctr"><span>${esc(lb)}</span><b>${esc(S.c[k])}</b></div>`).join('');
    $('#lnum').textContent=`STEP ${i+1} / ${L.steps.length}`;
    const tg=$('#ltag');tg.textContent=S.tag;tg.className='tag t-'+S.tag.toLowerCase();
    $('#lt').textContent=S.t;$('#lb').innerHTML=S.b.map(p=>p.startsWith('<div')?p:`<p>${p}</p>`).join('')+(S.eq?`<div class="eqb">${esc(S.eq)}</div>`:'');
    $('#lback').disabled=i===0;
    $('#lnext').innerHTML=i<L.steps.length-1?`Next: ${esc(L.steps[i+1].t)} →`:(nx?'Next level ▶':'Back to map ▶');
    $('#ll').innerHTML=L.learn.map(([txt,s])=>`<li class="${i+1>=s?'on':''}"><span>${i+1>=s?'✓':''}</span>${esc(txt)}</li>`).join('');
    $('#ltl').innerHTML=`<div class="tlrow">${L.steps.map((s,j)=>`<button class="tld ${j===i?'cur':j<i?'past':''}" data-j="${j}"><i>${j+1}</i><span>${esc(s.t)}</span></button>`).join('<b class="tlbar"></b>')}</div>`;
  }
  function next(){if(si<L.steps.length-1)show(si+1);else{award(key,3);go(nx?'play/'+nx:'map');}}
  app.onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.id==='lnext')next();else if(b.id==='lback'&&si>0)show(si-1);else if(b.id==='lreplay')show(si,true);else if(b.dataset.j)show(+b.dataset.j);};
  app.onchange=null;app.oninput=null;
  window.learnKey=e=>{if(!$('#stage'))return;if(e.key==='ArrowRight')next();else if(e.key==='ArrowLeft'&&si>0)show(si-1);else if(e.key==='r'||e.key==='R')show(si,true);};
  setCam(cam);show(0);
}
