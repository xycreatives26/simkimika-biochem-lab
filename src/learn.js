/* ===== Learn mode: step-through lesson with camera moves (Benedict's prototype) ===== */
const LESSONS={
 benedict:{
  test:'benedict',title:"How Benedict's test works",
  learn:[['What makes the reagent blue',1],['What a reducing sugar has that others lack',3],['The redox reaction behind the color',4],['Why the precipitate is brick-red',5],['Why sucrose gives a negative result',6]],
  steps:[
   {tag:'SETUP',t:'A clear blue reagent',cam:[-255,10,870,580],c:[6,0,'clear blue'],
    b:["Benedict's reagent is a clear blue solution of <b>copper(II) sulfate</b>, <b>sodium citrate</b> and <b>sodium carbonate</b>.","The blue comes from copper(II) ions, <code>Cu²⁺</code>. Watch that blue: the whole test is about whether it survives."]},
   {tag:'CONCEPT',t:'Zooming into the tube',cam:[305,20,870,580],c:[6,0,'clear blue'],
    b:["At the molecular scale, each <code>Cu²⁺</code> ion is wrapped by <b>citrate</b>, which stops it from settling out as copper hydroxide.","Sodium carbonate makes the solution <b>alkaline</b> (<code>OH⁻</code>). <code>Cu²⁺</code> is an oxidizing agent: it will take electrons from anything that offers them."]},
   {tag:'CONCEPT',t:'A sugar with a free aldehyde',cam:[305,20,870,580],c:[6,0,'clear blue'],
    b:["Glucose in solution flips between a ring and an <b>open chain</b>. The open chain ends in an aldehyde group, <code>–CHO</code>.","That free group can give away electrons. That is what makes glucose a <b>reducing sugar</b>."]},
   {tag:'REACTION',t:'Heat drives the electron transfer',cam:[-20,0,1140,760],c:[0,3,'changing…'],anim:true,
    b:["In the boiling water bath, the aldehyde is <b>oxidized</b> to a carboxylate, and each <code>Cu²⁺</code> gains one electron to become <code>Cu⁺</code> (<b>reduced</b>).","Pairs of <code>Cu⁺</code> join with oxide to form copper(I) oxide:","<div class='eqb'>R–CHO + 2 Cu²⁺ + 5 OH⁻ → R–COO⁻ + Cu₂O↓ + 3 H₂O</div>"]},
   {tag:'RESULT',t:'Brick-red at the bottom',cam:[-255,10,870,580],c:[0,3,'brick-red precipitate'],
    b:["<code>Cu₂O</code> is insoluble, so it falls out as a <b>brick-red precipitate</b>, and the blue fades as <code>Cu²⁺</code> is used up.","Little sugar gives green or yellow; plenty gives orange to brick-red. That's why Benedict's test is called <b>semi-quantitative</b>."]},
   {tag:'INSIGHT',t:'Why sucrose stays blue',cam:[305,20,870,580],c:[6,0,'stays blue'],
    b:["In sucrose, the glycosidic bond joins <b>C1 of glucose</b> to <b>C2 of fructose</b>. Both anomeric carbons are locked, so neither ring can open.","No free aldehyde means no electrons for <code>Cu²⁺</code>. The tube stays blue: a <b>negative</b> result, just like the sucrose tube at your bench."]}
  ]}
};
function learnSVG(){
  const ink='#1e2740',ions=[[510,150],[690,130],[900,150],[620,280],[990,300],[800,270]];
  const ox=[[745,520],[875,520],[1000,520]];
  return`<svg id="stage" class="st1" viewBox="-255 10 870 580" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
  <defs><pattern id="lgrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#2f5bd3" stroke-opacity=".08"/></pattern></defs>
  <rect x="-600" y="-300" width="2400" height="1400" fill="url(#lgrid)"/>
  <g stroke="${ink}" stroke-width="4" stroke-linejoin="round">
   <rect x="-200" y="560" width="620" height="22" rx="6" fill="#c9915a"/>
   <g data-s="4"><rect x="60" y="400" width="240" height="160" rx="14" fill="#d7dee6"/><rect x="72" y="414" width="216" height="134" rx="6" fill="#9fd0f2" opacity=".85"/></g>
   <path d="M145 80V485a35 35 0 0 0 70 0V80z" fill="#fbfdff"/>
   <path class="liq" d="M147 280H213V485a33 33 0 0 1-66 0z" stroke="none"/>
   <path data-s="5" d="M149 490q31-14 62 0v-2a31 31 0 0 1-62 0z" fill="#a3341c" stroke="none"/>
   <path d="M145 80V485a35 35 0 0 0 70 0V80" fill="none"/><path d="M135 80h90" stroke-linecap="round"/>
   <g data-s="4" stroke-width="3" fill="#fff">${[100,180,250].map((x,i)=>`<circle cx="${x}" cy="520" r="6"><animate attributeName="cy" values="540;430;540" dur="${1.2+i*.3}s" repeatCount="indefinite"/></circle>`).join('')}</g>
  </g>
  <g data-s="2,3,4,6"><circle cx="180" cy="380" r="44" fill="none" stroke="${ink}" stroke-width="4" stroke-dasharray="8 6"/><path d="M215 352L400 40M215 408L400 590" stroke="${ink}" stroke-width="2.5" stroke-dasharray="8 8" fill="none"/></g>
  <g data-s="2,3,4,6"><rect x="400" y="30" width="680" height="560" rx="22" fill="#fffdf6" stroke="${ink}" stroke-width="4"/>
   <text x="430" y="70" font-size="20" font-family="ui-monospace,monospace" fill="#5b6680">× 10,000,000 · inside the tube</text></g>
  <g data-s="2,3,4,6" font-family="ui-monospace,monospace" font-size="15" fill="#5b6680">
   ${[[600,195],[850,205],[1040,450],[1045,225],[720,430],[900,430]].map(([x,y])=>`<g><circle cx="${x}" cy="${y}" r="17" fill="#e7eefc" stroke="#9db3e6" stroke-width="2"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="13" fill="#2f5bd3">OH⁻</text></g>`).join('')}
  </g>
  <g data-s="2,3,6">${ions.map(([x,y])=>`<path d="M${x-36} ${y+10}q-8-30 20-42M${x+36} ${y-10}q8 30-20 42" fill="none" stroke="#9aa3b5" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>
  ${ions.map(([x,y],i)=>`<g class="ion" style="--tx:${ox[Math.floor(i/2)][0]+(i%2?25:-25)-x}px;--ty:${ox[Math.floor(i/2)][1]-y}px;transition-delay:${.3+i*.25}s" data-s="2,3,4,6">
     <circle cx="${x}" cy="${y}" r="27" stroke="${ink}" stroke-width="3.5" style="transition-delay:${.3+i*.25}s"/>
     <text class="t1" x="${x}" y="${y+6}" text-anchor="middle" font-size="17" font-weight="700" fill="#fff" font-family="ui-monospace,monospace">Cu²⁺</text>
     <text class="t2" x="${x}" y="${y+6}" text-anchor="middle" font-size="17" font-weight="700" fill="#fff" font-family="ui-monospace,monospace" style="transition-delay:${.6+i*.25}s">Cu⁺</text></g>`).join('')}
  <g data-s="4" class="late">${ox.map(([x,y])=>`<g><rect x="${x-44}" y="${y+32}" width="88" height="28" rx="14" fill="#a3341c" stroke="${ink}" stroke-width="2.5"/><text x="${x}" y="${y+52}" text-anchor="middle" fill="#fff" font-size="16" font-weight="700" font-family="ui-monospace,monospace">Cu₂O↓</text></g>`).join('')}</g>
  <g data-s="3,4" font-family="ui-monospace,monospace" font-size="21" fill="${ink}">
   <rect x="440" y="330" width="230" height="226" rx="14" fill="#fff" stroke="${ink}" stroke-width="3"/>
   <rect class="cho" x="452" y="342" width="206" height="34" rx="8" fill="#fde7c8" stroke="#e08a1e" stroke-width="2.5"/>
   <text x="470" y="366" class="t-ald">  H–C=O</text><text x="470" y="366" class="t-acid">   COO⁻</text>
   <text x="470" y="400"> H–C–OH</text><text x="470" y="434">HO–C–H</text><text x="470" y="468"> H–C–OH</text><text x="470" y="502"> H–C–OH</text><text x="470" y="536">   CH₂OH</text>
   <text x="555" y="325" font-size="15" text-anchor="middle" fill="#5b6680" class="t-ald">glucose (open chain)</text>
   <text x="555" y="325" font-size="15" text-anchor="middle" fill="#5b6680" class="t-acid">gluconate (oxidized)</text>
  </g>
  <g data-s="4">${[[640,358,620,282],[640,358,690,132],[640,358,800,272]].map(([a,b,c,d],i)=>`<g><path d="M${a} ${b}L${c} ${d}" stroke="#e08a1e" stroke-width="3" stroke-dasharray="6 8" fill="none"/><g><circle r="11" fill="#ffd166" stroke="${ink}" stroke-width="2"/><text y="5" text-anchor="middle" font-size="13" font-weight="700" font-family="ui-monospace,monospace">e⁻</text><animateMotion path="M${a} ${b}L${c} ${d}" dur="1.6s" begin="${i*.5}s" repeatCount="indefinite"/></g></g>`).join('')}</g>
  <g data-s="4"><rect x="440" y="86" width="600" height="40" rx="10" fill="#1e2740"/><text x="740" y="113" text-anchor="middle" fill="#fff" font-size="18" font-family="ui-monospace,monospace">R–CHO + 2Cu²⁺ + 5OH⁻ → R–COO⁻ + Cu₂O↓ + 3H₂O</text></g>
  <g data-s="6" stroke="${ink}" stroke-width="3.5">
   <polygon points="540,415 579,437 579,483 540,505 501,483 501,437" fill="#dce6fb"/><polygon points="700,425 740,450 725,497 675,497 660,450" fill="#fbecd0"/>
   <path d="M579 460L620 470L660 452" fill="none"/><circle cx="620" cy="470" r="9" fill="#e25c5c"/>
   <text x="540" y="466" text-anchor="middle" font-size="16" stroke="none" fill="${ink}" font-family="ui-monospace,monospace">Glc</text><text x="700" y="472" text-anchor="middle" font-size="16" stroke="none" fill="${ink}" font-family="ui-monospace,monospace">Fru</text>
   <g stroke-width="2.5" font-family="ui-monospace,monospace" font-size="14"><rect x="545" y="520" width="80" height="28" rx="14" fill="#fff"/><text x="585" y="539" text-anchor="middle" stroke="none" fill="${ink}">🔒 C1</text><rect x="640" y="520" width="80" height="28" rx="14" fill="#fff"/><text x="680" y="539" text-anchor="middle" stroke="none" fill="${ink}">🔒 C2</text></g>
   <path d="M640 400L700 330" stroke="#e08a1e" stroke-width="3" stroke-dasharray="6 8" fill="none"/><text x="682" y="378" font-size="34" stroke="none" fill="#c0392b" font-weight="700">✗</text>
  </g>
  ${callout(1,330,230,'Cu²⁺ ions = blue',212,320)}
  ${callout(2,740,470,'citrate (grey) keeps Cu²⁺ dissolved',760,292)}
  ${callout(3,800,375,'free aldehyde: can donate e⁻',662,360)}
  ${callout(4,180,650,'♨ boiling water bath, 3 min',180,582)}
  ${callout(5,360,470,'Cu₂O: brick-red precipitate',214,498)}
  ${callout(6,880,500,'no free –CHO → no e⁻ for Cu²⁺',742,452)}
  <g data-s="5" font-family="ui-monospace,monospace" font-size="15" fill="${ink}"><text x="270" y="120">more reducing sugar →</text>${['#2f6fd6','#5aa36a','#d9c43a','#e0892b','#a3341c'].map((c,i)=>`<rect x="${270+i*48}" y="132" width="40" height="40" rx="8" fill="${c}" stroke="${ink}" stroke-width="3"/>`).join('')}<text x="270" y="196" font-size="13" fill="#5b6680">blue · green · yellow · orange · brick-red</text></g>
  </svg>`;
}
function callout(step,x,y,txt,px,py){
  const w=txt.length*9.4+30;
  return`<g data-s="${step}" font-family="ui-monospace,monospace"><path d="M${x} ${y}L${px} ${py}" stroke="#1e2740" stroke-width="2.5"/><rect x="${x-w/2}" y="${y-36}" width="${w}" height="36" rx="18" fill="#fff" stroke="#1e2740" stroke-width="3"/><text x="${x}" y="${y-12}" text-anchor="middle" font-size="16" font-weight="700" fill="#1e2740">${txt}</text></g>`;
}
function renderLearn(id,key){
  LS=null;const L=LESSONS[id],w=lvWorld(key);let si=0,cam=L.steps[0].cam.slice(),raf=0,cint=0;
  app.innerHTML=`<div class="top" style="--w:${w.color}"><button class="tbtn" data-nav="map">◀ Map</button><div class="ttl"><span class="wdot"></span>${esc(L.title)}<small>Lesson · ${esc(w.name)}</small></div><button class="tbtn" data-nav="${nextLevel(key)?'play/'+nextLevel(key):'map'}">Next level ▶</button></div>
  <div class="learn" style="--w:${w.color};--wl:${w.light}">
   <div class="panel lstage"><div class="counters" id="lcount"></div><div class="stagebox">${learnSVG()}<button class="gbtn sm ghost replay" id="lreplay">↺ Replay</button></div>
     <div class="legend"><span><i style="background:#2f6fd6"></i>Cu²⁺ copper(II)</span><span><i style="background:#a3341c"></i>Cu⁺ / Cu₂O</span><span><i style="background:#e7eefc"></i>OH⁻</span><span><i style="background:#9aa3b5"></i>citrate</span><span><i style="background:#ffd166"></i>e⁻ electron</span></div></div>
   <aside class="lside"><div class="panel lcard"><div class="lc-top"><span id="lnum"></span><span class="tag" id="ltag"></span></div><h2 id="lt"></h2><div id="lb" class="lb"></div>
     <div class="lnav"><button class="gbtn ghost" id="lback">← Back</button><button class="gbtn" id="lnext"></button></div><div class="kbd">← → to step · R to replay</div></div>
     <div class="panel"><h3>You'll learn</h3><ul class="learnlist" id="ll"></ul></div></aside>
   <div class="panel ltl" id="ltl"></div></div>`;
  setTopH();
  const svg=$('#stage');
  const setCam=v=>svg.setAttribute('viewBox',v.map(n=>n.toFixed(1)).join(' '));
  function camTo(to){cancelAnimationFrame(raf);const from=cam.slice(),t0=performance.now(),D=900;
    const f=now=>{let p=Math.min(1,(now-t0)/D);p=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;cam=from.map((a,i)=>a+(to[i]-a)*p);setCam(cam);if(p<1)raf=requestAnimationFrame(f);};raf=requestAnimationFrame(f);}
  function counters(c,animate){
    clearInterval(cint);
    const box=$('#lcount'),put=(a,b,s)=>{box.innerHTML=`<div class="ctr"><span>Cu²⁺ in solution</span><b>${a}</b></div><div class="ctr"><span>Cu₂O formed</span><b>${b}</b></div><div class="ctr"><span>Tube looks</span><b>${s}</b></div>`;};
    if(!animate){put(c[0],c[1],c[2]);return;}
    let k=0;put(6,0,'heating…');cint=setInterval(()=>{k++;put(Math.max(0,6-k),Math.floor(k/2),k>=6?c[2]:'heating…');if(k>=6){clearInterval(cint);put(0,3,'turning orange-red');}},380);
  }
  function show(i,replay){
    si=i;const S=L.steps[i];
    svg.setAttribute('class','');void svg.getBoundingClientRect();
    if(replay){$$('[data-s]',svg).forEach(g=>g.style.opacity=0);}
    requestAnimationFrame(()=>{svg.setAttribute('class','st'+(i+1));
      $$('[data-s]',svg).forEach(g=>{g.style.opacity=g.dataset.s.split(',').includes(String(i+1))?1:0;});});
    camTo(S.cam);counters(S.c,!!S.anim);
    $('#lnum').textContent=`STEP ${i+1} / ${L.steps.length}`;
    const tg=$('#ltag');tg.textContent=S.tag;tg.className='tag t-'+S.tag.toLowerCase();
    $('#lt').textContent=S.t;$('#lb').innerHTML=S.b.map(p=>p.startsWith('<div')?p:`<p>${p}</p>`).join('');
    $('#lback').disabled=i===0;
    $('#lnext').innerHTML=i<L.steps.length-1?`Next: ${esc(L.steps[i+1].t)} →`:(nextLevel(key)?'Next level ▶':'Back to map ▶');
    $('#ll').innerHTML=L.learn.map(([txt,s])=>`<li class="${i+1>=s?'on':''}"><span>${i+1>=s?'✓':''}</span>${esc(txt)}</li>`).join('');
    $('#ltl').innerHTML=`<div class="tlrow">${L.steps.map((s,j)=>`<button class="tld ${j===i?'cur':j<i?'past':''}" data-j="${j}"><i>${j+1}</i><span>${esc(s.t)}</span></button>`).join('<b class="tlbar"></b>')}</div>`;
  }
  function next(){if(si<L.steps.length-1)show(si+1);else{award(key,3);const nx=nextLevel(key);go(nx?'play/'+nx:'map');}}
  app.onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.id==='lnext')next();else if(b.id==='lback'&&si>0)show(si-1);else if(b.id==='lreplay')show(si,true);else if(b.dataset.j)show(+b.dataset.j);};
  app.onchange=null;app.oninput=null;
  window.learnKey=e=>{if(!$('#stage'))return;if(e.key==='ArrowRight')next();else if(e.key==='ArrowLeft'&&si>0)show(si-1);else if(e.key==='r'||e.key==='R')show(si,true);};
  setCam(cam);show(0);
}
