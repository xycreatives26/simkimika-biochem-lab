/* ===== BioChem Virtual Lab: app ===== */
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const app=$('#app');

/* ---------- teacher password (only a SHA-256 hash is stored, never the password) ---------- */
function sha256(ascii){function r(v,a){return(v>>>a)|(v<<(32-a))}var mp=Math.pow,mw=mp(2,32),i,j,res='',words=[],abl=ascii.length*8,hash=sha256.h=sha256.h||[],k=sha256.k=sha256.k||[],pl=k.length,ic={};for(var c=2;pl<64;c++){if(!ic[c]){for(i=0;i<313;i+=c)ic[i]=c;hash[pl]=(mp(c,.5)*mw)|0;k[pl++]=(mp(c,1/3)*mw)|0}}ascii+='\x80';while(ascii.length%64-56)ascii+='\x00';for(i=0;i<ascii.length;i++){j=ascii.charCodeAt(i);if(j>>8)return'';words[i>>2]|=j<<((3-i)%4)*8}words[words.length]=((abl/mw)|0);words[words.length]=(abl);for(j=0;j<words.length;){var w=words.slice(j,j+=16),oh=hash;hash=hash.slice(0,8);for(i=0;i<64;i++){var w15=w[i-15],w2=w[i-2],a=hash[0],e=hash[4],t1=hash[7]+(r(e,6)^r(e,11)^r(e,25))+((e&hash[5])^((~e)&hash[6]))+k[i]+(w[i]=(i<16)?w[i]:(w[i-16]+(r(w15,7)^r(w15,18)^(w15>>>3))+w[i-7]+(r(w2,17)^r(w2,19)^(w2>>>10)))|0),t2=(r(a,2)^r(a,13)^r(a,22))+((a&hash[1])^(a&hash[2])^(hash[1]&hash[2]));hash=[(t1+t2)|0].concat(hash);hash[4]=(hash[4]+t1)|0}for(i=0;i<8;i++)hash[i]=(hash[i]+oh[i])|0}for(i=0;i<8;i++){for(j=3;j+1;j--){var b=(hash[i]>>(j*8))&255;res+=((b<16)?0:'')+b.toString(16)}}return res}
const TEACHER_HASH='e5a80b55ad8694d88b870b581ea9f3091c384b88af2937a0c7d6b12f0edef191';
const teacherOK=pw=>sha256('simkimika:'+String(pw))===TEACHER_HASH;

/* ---------- progress ---------- */
const KEY='biochemlab.v2';
let P={name:'',lv:{},guided:true,unlockAll:false};
try{const s=localStorage.getItem(KEY);if(s)P=Object.assign(P,JSON.parse(s));}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(P));}catch(e){}}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),3000);}
function go(p){const h='#/'+p;if(location.hash===h)route();else location.hash=h;}
function setTopH(){const t=$('.top');if(t)document.documentElement.style.setProperty('--toph',t.offsetHeight+'px');}
window.addEventListener('resize',setTopH);
document.addEventListener('click',e=>{const n=e.target.closest('[data-nav]');if(n){e.preventDefault();closeModal();go(n.dataset.nav);}});

/* ---------- levels ---------- */
const SKILL_ICON={safety:'🥽',glass:'⚗️',measure:'📏',handle:'🧤'};
const lvParts=k=>k.split(':');
const lvWorld=k=>k.startsWith('learn:')?lvWorld('test:'+k.slice(6)):WORLDS.find(w=>w.levels.includes(k));
function lvName(k){const[t,id]=lvParts(k);return t==='skill'?SKILLS.find(s=>s.id===id).name:t==='test'?TMAP[id].name:t==='learn'?LEARN[id].name:MYSTERY[id].name;}
function lvIcon(k){const[t,id]=lvParts(k);return t==='skill'?SKILL_ICON[id]:t==='test'?TEST_ICON[id]:t==='learn'?'📖':'❓';}
const lvDone=k=>!!(P.lv[k]&&P.lv[k].stars>=1);
const worldDone=w=>w.levels.filter(k=>!k.startsWith('learn:')).every(lvDone);
const worldOpen=w=>P.unlockAll||w.id==='basics'||worldDone(WORLDS[0]);
function lvOpen(k){if(P.unlockAll)return true;if(k.startsWith('learn:'))return lvDone('test:'+k.slice(6));const w=lvWorld(k);if(!w||!worldOpen(w))return false;let i=w.levels.indexOf(k);do{i--;}while(i>=0&&w.levels[i].startsWith('learn:')&&!k.startsWith('learn:'));return i<0||lvDone(w.levels[i]);}
function nextLevel(k){if(k.startsWith('learn:'))return nextLevel('test:'+k.slice(6));const w=lvWorld(k),i=w.levels.indexOf(k);if(i<w.levels.length-1)return w.levels[i+1];const n=WORLDS[WORLDS.indexOf(w)+1];return n?n.levels[0]:null;}
function award(k,stars){const o=P.lv[k]||{stars:0};P.lv[k]={stars:Math.max(o.stars||0,stars),last:stars,date:new Date().toISOString()};save();}
const stars3=(n,cls)=>`<span class="stars ${cls||''}">${[0,1,2].map(i=>`<i class="${i<n?'on':''}">★</i>`).join('')}</span>`;
const isLearn=k=>k.startsWith('learn:');
function totals(){let got=0,max=0;WORLDS.forEach(w=>w.levels.forEach(k=>{if(isLearn(k))return;max+=3;got+=(P.lv[k]&&P.lv[k].stars)||0;}));return{got,max};}

/* ---------- modal ---------- */
function closeModal(){const m=$('.modal');if(m)m.remove();}
function modal(html){
  closeModal();const d=document.createElement('div');d.className='modal';
  d.innerHTML=`<div class="mcard">${html}</div>`;document.body.appendChild(d);
  d.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeModal();if(e.target.closest('[data-retry]')){closeModal();route();}});
  return d;
}
function levelEnd(k,stars,lines,passed){
  const nx=nextLevel(k);
  modal(`<div class="mstars">${stars3(stars,'big')}</div>
   <h2>${passed?(stars===3?'Perfect lab work!':'Level complete!'):'Not passed yet'}</h2>
   <ul class="mlines">${lines.map(l=>`<li>${l}</li>`).join('')}</ul>
   <div class="mbtns"><button class="gbtn ghost" data-close>View results</button><button class="gbtn ghost" data-retry>↺ Retry</button>
   ${passed&&k.startsWith('test:')&&LEARN[k.slice(5)]?`<button class="gbtn ghost" data-nav="play/learn:${k.slice(5)}">📖 How it works</button>`:''}
   ${passed&&nx?`<button class="gbtn" data-nav="play/${nx}">Next level ▶</button>`:`<button class="gbtn" data-nav="map">Level map</button>`}</div>`);
}

/* ---------- drawing ---------- */
function rgb(h){h=h.replace('#','');return[0,2,4].map(i=>parseInt(h.substr(i,2),16));}
function mix(a,b,w){const A=rgb(a),B=rgb(b);return'#'+A.map((x,i)=>Math.round(x+(B[i]-x)*w).toString(16).padStart(2,'0')).join('');}
let uid=0;
function tubeSVG(v){
  const id='c'+(++uid),top=8,bot=190;
  const L=Math.max(0,Math.min(.9,v.level||0)),ly=bot-L*(bot-top),h=bot-ly;
  let s=`<svg viewBox="0 0 60 200" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="${id}"><path d="M16 ${top}H44V176A14 14 0 0 1 16 176Z"/></clipPath>`+
    `<linearGradient id="g${id}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".3" stop-color="#fff" stop-opacity=".6"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><g clip-path="url(#${id})"><rect x="10" y="0" width="40" height="200" fill="#fbfdff"/>`;
  if(L>0){
    const f=v.fill||'#e9f1f7';
    s+=`<rect x="10" y="${ly}" width="40" height="${h+10}" fill="${f}"/>`;
    if(v.cloud)s+=`<rect x="10" y="${ly}" width="40" height="${h+10}" fill="#fff" opacity=".4"/>`;
    if(v.top){const th=h*v.top.f;s+=`<rect x="10" y="${ly}" width="40" height="${th}" fill="${v.top.c}"/>`;
      if(v.ring)s+=`<rect x="10" y="${ly+th-3}" width="40" height="7" fill="${v.ring}"/>`;}
    if(v.specks)for(let i=0;i<14;i++){const x=19+((i*37)%23),y=ly+6+((i*53)%Math.max(8,h-14));s+=`<circle cx="${x}" cy="${y}" r="1.4" fill="${v.specks}"/>`;}
    if(v.ppt){const ph=(v.pptS||1)*Math.min(18,h*.45);s+=`<path d="M10 ${bot-ph}Q30 ${bot-ph-5} 50 ${bot-ph}V200H10Z" fill="${v.ppt}"/>`;}
    s+=`<path d="M10 ${ly}Q30 ${ly+3} 50 ${ly}" stroke="#000" stroke-opacity=".18" stroke-width="1" fill="none"/>`;
    if(v.foam)for(let i=0;i<9;i++)s+=`<circle cx="${17+i*3.3}" cy="${ly-1+(i%3)*2}" r="${3+(i%2)}" fill="#fff" stroke="#cfd6dd" stroke-width=".6"/>`;
  }
  s+=`<rect x="16" y="${top}" width="28" height="190" fill="url(#g${id})"/></g>`;
  s+=`<path d="M16 ${top}V176A14 14 0 0 0 44 176V${top}" fill="none" stroke="#1e2740" stroke-width="2.6"/><path d="M12 ${top}H48" stroke="#1e2740" stroke-width="3" stroke-linecap="round"/></svg>`;
  return s;
}
function paperSVG(v,cls){
  let s=`<svg class="${cls||''}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">`;
  if(v.lit)s+=`<circle cx="60" cy="60" r="58" fill="#fde68a" opacity=".5"/>`;
  s+=`<circle cx="60" cy="60" r="52" fill="#fffdf6" stroke="#1e2740" stroke-width="2.6"/>`;
  for(let i=0;i<10;i++)s+=`<path d="M${20+i*8} ${30+(i%3)*6}l10 ${4+(i%4)}" stroke="#ece8dc" stroke-width="1"/>`;
  if(v.paper==='wet')s+=`<circle cx="60" cy="60" r="19" fill="#c9d2da" opacity=".85"/>`;
  if(v.paper==='trans')s+=`<circle cx="60" cy="60" r="19" fill="${v.lit?'#fff8cf':'#e5dfc2'}"/><circle cx="60" cy="60" r="19" fill="none" stroke="#d2c58e" stroke-width="1.5"/>`;
  if(v.paper==='smear')s+=`<path d="M38 52q14-14 30-4t16 18q-8 16-26 12t-20-26z" fill="#9b8f7a" opacity=".8"/>`;
  return s+'</svg>';
}

/* ---------- lab engine ---------- */
let LS=null;
const PASSIVE=['cool','wait','light','waft'];
const HARMLESS=['tilt','cool','wait','light','waft','shake'];
const HAZ_REAGENT=['h2so4','hno3','bromine','millon','pbac','naoh40','chloroform'];
function vol(st){if(st.a!=='s'&&st.a!=='r')return 0;const m=String(st.amt).match(/([\d.]+)\s*(mL|drop)/i);if(!m)return .25;return/ml/i.test(m[2])?+m[1]:+m[1]*.05;}
function revealAt(steps){let last=0;steps.forEach((st,i)=>{if(!PASSIVE.includes(st.a))last=i+1;});return last;}
function tlAt(tl,m){let v=tl[0][1];tl.forEach(([t,vv])=>{if(m>=t)v=vv;});return v;}
function fmt(m){const s=Math.round(m*60);return`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;}
function stepText(st,tb){
  switch(st.a){
    case's':return`Add ${st.amt} of ${SAMPLES[tb.s].n}${st.note?' '+st.note:''}`;
    case'r':return`Add ${st.amt} of ${REAGENTS[st.r].n}${st.note?' ('+st.note+')':''}`;
    case'heat':return`Heat in a boiling water bath for ${st.min} min${st.note?' ('+st.note+')':''}`;
    case'shake':return'Mix gently by shaking the tube';
    case'tilt':return'Tilt the test tube to about 45°';
    case'cool':return'Cool the tube in the rack';
    case'wait':return st.note||`Let stand for ${st.min} min`;
    case'burn':return'Heat strongly over a burner inside the fume hood';
    case'waft':return'Waft the vapor gently toward your nose and note the odor';
    case'light':return'Hold the filter paper up against the light and observe';
  }return'';
}
function stepDone(st){
  switch(st.a){
    case's':return`Added ${st.amt} of sample.`;
    case'r':{const R=REAGENTS[st.r];return`Added ${st.amt} of ${R.n}.`;}
    case'heat':return`Heated for ${st.min} min.`;case'shake':return'Mixed.';
    case'tilt':return'Tube tilted, so the liquid can run down the wall.';case'cool':return'Tube cooled.';
    case'wait':return'Time is up.';case'burn':return'Heated strongly in the fume hood.';
    case'waft':return'You wafted the vapor carefully.';case'light':return'Paper held against the light.';
  }return'';
}
function pillOf(st){
  switch(st.a){case's':return`+ ${st.amt} sample`;case'r':return`+ ${st.amt} ${REAGENTS[st.r].n}`;case'heat':return`♨ ${st.min} min`;
    case'shake':return'mixed';case'tilt':return'tilted 45°';case'cool':return'cooled';case'wait':return'⏳ waited';case'burn':return'🔥 heated';case'waft':return'👃 wafted';case'light':return'💡 against light';}
  return'';
}
function mkTube(tt,def,res,label,opts){
  const steps=def.steps||tt.steps;
  return{id:def.id||def.s,s:def.s,label,tt,steps,res,opts,cap:Math.max(5,steps.reduce((a,st)=>a+vol(st),0)*1.3),
    k:0,vol:0,color:'#e9f1f7',cloud:false,heat:0,tilted:false,done:false,ruined:null,rec:{obs:'',inf:''}};
}
function resetTube(tb){Object.assign(tb,{k:0,vol:0,color:'#e9f1f7',cloud:false,heat:0,tilted:false,done:false,ruined:null,rec:{obs:'',inf:''}});}
const uniq=a=>[...new Set(a)];
const cur=()=>LS.tubes[LS.sel];
const noun=tb=>tb&&tb.tt.vessel==='paper'?'spot':'tube';
function visOf(tb){
  const res=tb.res,paper=tb.tt.vessel==='paper',base={level:tb.vol/tb.cap};
  if(tb.ruined)return paper?{paper:'smear'}:{level:Math.max(base.level,.12),fill:'#8a7f6e',cloud:true,specks:'#4b4238'};
  if(paper){if(tb.k===0)return{};if(tb.k===1)return{paper:'wet'};return Object.assign({},res.v,{lit:tb.done});}
  const st=res.stages&&res.stages[tb.k];
  if(st&&!tb.done)return Object.assign(base,{fill:tb.color},st);
  if(tb.k>0&&tb.k>=revealAt(tb.steps)){const o=Object.assign(base,res.tl?tlAt(res.tl,tb.heat):res.v);if(!tb.done)delete o.odor;return o;}
  return Object.assign(base,{fill:tb.color,cloud:tb.cloud});
}
function say(type,msg){
  const p=$('#partner');if(!p)return;
  p.className='partner '+type;p.innerHTML=`<span class="av">🧑‍🔬</span><div><b>Lab partner</b>${esc(msg)}</div>`;
}

function labShell(o){
  app.innerHTML=`
  <div class="top" style="--w:${o.color}"><button class="tbtn" data-nav="map">◀ Map</button>
    <div class="ttl"><span class="wdot"></span>${esc(o.title)}<small>${esc(o.sub)}</small></div>
    <label class="tog"><input type="checkbox" id="guided" ${P.guided?'checked':''}> Guided <span class="cap2">max 2★</span></label>
    <button class="tbtn" id="restart">↺ <span class="rlbl">Restart</span></button></div>
  <div class="lab2" style="--w:${o.color};--wl:${o.light}">
    <section class="bench">
      <div class="hud"><div class="counters" id="counters"></div>
        <button class="nbbtn" id="nb" title="Open lab notebook (data table)">📓<span>Notebook</span><b id="nbbadge"></b></button>
        <button class="nbbtn info" id="info" title="Objective, principle and safety">ℹ️<span>Info</span></button></div>
      <div class="benchmain">
        <div class="station" id="station"></div>
        <div class="stepcol panel"><div id="selhead" class="selhead"></div><ol class="steps" id="steps"></ol>${o.stepNote||''}</div>
      </div>
      <div class="partner" id="partner"></div>
      <div class="rackstrip" id="rack"></div>
    </section>
    <aside class="shelfpane panel">${o.shelfTop||''}<div id="shelf"></div>${o.shelfBottom||''}</aside>
  </div>
  <div class="dback" id="dback"></div>
  <aside class="drawer" id="nbd" style="--w:${o.color};--wl:${o.light}"><div class="dhead"><b>📓 Lab notebook</b><button class="gbtn sm ghost" data-dclose>✕ Close</button></div><div class="dbody"><div id="dtp"></div><div id="rxp"></div></div></aside>
  <aside class="drawer" id="infod" style="--w:${o.color};--wl:${o.light}"><div class="dhead"><b>ℹ️ ${esc(o.title)}</b><button class="gbtn sm ghost" data-dclose>✕ Close</button></div><div class="dbody">${o.info||''}</div></aside>`;
  setTopH();app.onclick=labClick;app.onchange=labChange;app.oninput=null;
}
function openDrawer(id){sfx('page');closeDrawers();$('#'+id).classList.add('open');$('#dback').classList.add('open');}
function closeDrawers(){$$('.drawer.open,.dback.open').forEach(d=>d.classList.remove('open'));}
const RULES='<div class="rules"><b>Lab rules:</b> wrong samples or reagents, or steps out of order, <b>ruin the tube</b>. Dangerous mistakes give a <b>safety strike</b>, and 3 strikes stop the experiment.</div>';

/* ----- test level ----- */
function renderTest(t,key){
  const w=lvWorld(key),C=CATS[t.cat];
  LS=Object.assign(newLS(key,'test'),{t});
  const opts=uniq(t.tubes.map(d=>t.res[typeof d==='string'?d:d.id].obs).concat(t.dist||[])).sort();
  LS.tubes=t.tubes.map(d=>{const def=typeof d==='string'?{s:d}:d;const id=def.id||def.s;return mkTube(t,def,t.res[id],def.label||SAMPLES[def.s].n,opts);});
  labShell({title:t.name,sub:`${C.n} · ${t.purpose}`,color:w.color,light:w.light,
    stepNote:t.timed?`<p class="why">⏱ Record what you see at <b>${t.timed.std} min</b>. You may keep heating to compare.</p>`:'',
    shelfBottom:`<div class="safe"><b>⚠ Safety:</b> ${esc(t.safety)}</div>`,
    info:`<h3>Objective</h3><p>${esc(t.purpose)}</p>
    ${LEARN[t.id]&&lvDone(key)?`<button class="gbtn sm ghost wfull" data-nav="play/learn:${t.id}">📖 See how this test works</button>`:''}
    <h3>Principle</h3><p>${esc(t.principle)}</p>
    <div class="safe"><b>⚠ Safety:</b> ${esc(t.safety)}</div>${RULES}`});
  renderShelf();refresh();
  say('info',`Welcome to the ${t.name}! Pick a ${t.vessel==='paper'?'spot':'tube'} in the rack below, then use the shelf on the right. Your data table is in the 📓 Notebook.`+(P.guided?' Guided mode highlights the next item (max 2★).':' Guided mode is off: aim for 3★!'));
}
function newLS(key,mode){return{key,mode,tubes:[],sel:0,minor:0,ruins:0,hazards:0,redos:0,checked:false,busy:false,failed:false,pill:null};}

/* ----- mystery level ----- */
function renderMystery(id,key){
  const m=MYSTERY[id],w=lvWorld(key);
  LS=Object.assign(newLS(key,'mys'),{m,unknown:m.cands[Math.floor(Math.random()*m.cands.length)],portions:m.portions,guess:''});
  labShell({title:m.name,sub:`Case file · ${CATS[id].n}`,color:w.color,light:w.light,
    shelfTop:`<div class="casebox"><h3>Case brief</h3><p>${esc(m.intro)}</p>
    <div class="cands"><b>It could be:</b> ${m.cands.map(c=>`<span>${esc(SAMPLES[c].n)}</span>`).join('')}</div>
    <h3>Sample left</h3><div id="portions" class="portions"></div>
    <h3>Run a test</h3><div id="picker" class="picker">${m.tests.map(tid=>`<button class="pick" data-run="${tid}"><b>${TEST_ICON[tid]} ${esc(TMAP[tid].name)}</b><span>${esc(TMAP[tid].purpose)}</span></button>`).join('')}</div></div>`,
    info:`<h3>Case brief</h3><p>${esc(m.intro)}</p><div class="rules"><b>Careful:</b> each test uses one portion of the sample. A ruined tube wastes its portion.</div>${RULES}`});
  renderShelf();refresh();
  say('info','Pick a test from the list on the right to set up a tube. Think about which tests split the candidates into groups.');
}
function addTube(tid){
  if(LS.checked||LS.failed||LS.busy)return;
  if(LS.portions<=0){say('bad','No sample left! Decide with the evidence you have.');return;}
  const t=TMAP[tid],res=resultFor(tid,LS.unknown);
  const opts=uniq(LS.m.cands.map(c=>resultFor(tid,c).obs).concat(t.dist||[])).sort();
  LS.portions--;
  sfx('add');LS.tubes.push(mkTube(t,{s:'unknown'},res,t.name,opts));LS.sel=LS.tubes.length-1;
  renderShelf();refresh();
  say('info',`Tube ${LS.sel+1} is set up for ${t.name}.`+(P.guided?` Next: ${stepText(cur().steps[0],cur())}.`:''));
}

/* ----- shared rendering ----- */
function renderShelf(){
  const sh=$('#shelf');
  if(!LS.tubes.length){sh.innerHTML='<h3>Shelf</h3><p class="muted">Set up a tube to bring out the reagents it needs.</p>';return;}
  const samples=uniq(LS.tubes.map(x=>x.s)),reag=[],used=new Set();
  LS.tubes.forEach(x=>x.steps.forEach(st=>{used.add(st.a);if(st.a==='r'&&!reag.includes(st.r))reag.push(st.r);}));
  const paperOnly=LS.tubes.every(x=>x.tt.vessel==='paper');
  const eq=(paperOnly?['wait','light','heat']:['heat','shake','tilt','cool','wait']).concat(['burn','waft','light'].filter(a=>used.has(a)&&!(paperOnly&&a==='light')));
  const b=(a,k,c,n,sub,hz)=>`<button class="bottle" data-act="${a}" data-key="${k}"><span class="sw" style="background:${c}"></span><span class="nm">${esc(n)}${sub?`<span class="sb">${esc(sub)}</span>`:''}${hz?`<span class="hz">⚠ ${esc(hz)}</span>`:''}</span></button>`;
  let h=`<h3>Samples</h3><div class="grp">${samples.map(s=>b('s',s,SAMPLES[s].c,SAMPLES[s].n,'sample')).join('')}</div>`;
  if(reag.length)h+=`<h3>Reagents</h3><div class="grp">${reag.map(r=>{const R=REAGENTS[r];return b('r',r,R.c,R.n,R.sub,R.hz);}).join('')}</div>`;
  h+=`<h3>Equipment</h3><div class="grp">${uniq(eq).map(a=>`<button class="bottle" data-act="${a}" data-key=""><span class="ic">${EQUIP[a].i}</span><span class="nm">${esc(EQUIP[a].n)}</span></button>`).join('')}</div>`;
  sh.innerHTML=h;
}
function refresh(anim){renderCounters();renderRack();renderStation(anim);renderSteps();renderHints();renderTable();}
function renderCounters(){
  const dots=[0,1,2].map(i=>`<i class="${i<LS.hazards?'on':''}"></i>`).join('');
  const d=LS.tubes.filter(x=>x.done).length;
  const c=(lbl,val,cls)=>`<div class="ctr ${cls||''}"><span>${lbl}</span><b>${val}</b></div>`;
  $('#counters').innerHTML=(LS.mode==='mys'?c('Sample left',LS.portions)+c('Tests run',LS.tubes.length):c('Tubes done',`${d}/${LS.tubes.length}`))+
    c('Ruined',LS.ruins,LS.ruins?'bad':'')+c('Safety strikes',`<span class="hz3">${dots}</span>`,LS.hazards?'bad':'')+c('Slips',LS.minor);
  const rec=LS.tubes.filter(x=>x.done&&!x.ruined&&x.rec.obs&&x.rec.inf).length,pend=LS.tubes.some(x=>x.done&&!x.ruined&&!(x.rec.obs&&x.rec.inf));
  $('#nbbadge').textContent=`${rec}/${LS.tubes.length}`;$('#nb').classList.toggle('attn',pend&&!LS.checked);
  const p=$('#portions');if(p)p.innerHTML=Array.from({length:LS.m.portions},(_,i)=>`<i class="${i<LS.portions?'on':''}"></i>`).join('')+` <span>${LS.portions} of ${LS.m.portions}</span>`;
}
function renderRack(){
  const r=$('#rack');
  if(!LS.tubes.length){r.innerHTML='<p class="muted" style="padding:10px">No tubes yet. Pick a test from the list on the right.</p>';return;}
  r.innerHTML=LS.tubes.map((tb,i)=>{
    const v=visOf(tb),paper=tb.tt.vessel==='paper';
    const st=tb.ruined?'<span class="ts bad">✗ ruined</span>':tb.done?`<span class="ts d">${tb.rec.obs&&tb.rec.inf?'✓ recorded':'✓ done'}</span>`:tb.k?`<span class="ts">${tb.k}/${tb.steps.length}</span>`:'<span class="ts">new</span>';
    return`<button class="tube ${i===LS.sel?'sel':''}" data-tube="${i}">${paper?paperSVG(v,'pp'):tubeSVG(v)}<span class="tl">${i+1}. ${esc(tb.label)}</span>${st}</button>`;
  }).join('');
}
function renderStation(anim){
  const tb=cur();
  if(!tb){$('#station').innerHTML='<p class="muted" style="align-self:center">Your bench is empty.</p>';return;}
  const v=visOf(tb),paper=tb.tt.vessel==='paper';
  let h=paper?`<div class="paperbig">${paperSVG(v)}</div>`:`<div class="bigtube ${tb.tilted&&!tb.done&&!tb.ruined?'tilt':''} ${anim==='shake'?'shake':''} ${anim==='heat'?'inbath':''} ${anim==='ruin'?'shake':''}">${tubeSVG(v)}</div>`;
  h+=`<div class="bath ${anim==='heat'?'on':''}">${anim==='heat'?[22,64,108,150].map((x,i)=>`<i class="bub" style="left:${x}px;animation-delay:${i*.25}s"></i>`).join(''):''}</div>`;
  h+=`<div class="flame ${anim==='burn'?'on':''}">🔥</div>`;
  if(tb.done&&v.odor)h+=`<div class="callout c-odor">👃 ${esc(v.odor)}</div>`;
  else if(tb.ruined)h+=`<div class="callout c-bad">✗ RUINED${tb.ruined.hazard?' · ⚠ safety strike':''}</div>`;
  else if(anim==='wait')h+=`<div class="callout">⏳ waiting…</div>`;
  else if(LS.pill&&LS.pill.i===LS.sel)h+=`<div class="callout pop">${esc(LS.pill.t)}</div>`;
  $('#station').innerHTML=h;
}
function renderSteps(){
  const tb=cur(),el=$('#steps'),hd=$('#selhead');
  if(!tb){el.innerHTML='';hd.innerHTML='<b class="selname">No tube yet</b><p class="muted">Pick a test from the list on the right to set up a tube.</p>';return;}
  const N=noun(tb),hasHeat=tb.steps.some(s=>s.a==='heat');
  hd.innerHTML=`<div class="selrow"><button class="gbtn sm ghost" data-mv="-1" title="Previous">◀</button><b class="selname">${N==='spot'?'Spot':'Tube'} ${LS.sel+1}: ${esc(tb.label)}</b><button class="gbtn sm ghost" data-mv="1" title="Next">▶</button></div>
    <div class="selstat">${tb.ruined?`<div class="ruinbox">${esc(tb.ruined.why)}</div><button class="gbtn sm bad" id="discard">🗑 Discard &amp; redo${LS.mode==='mys'?' (uses 1 portion)':''}</button>`:tb.done?'<b class="okc">✓ Complete. Observe, then record it in the 📓 Notebook.</b>':`<span class="muted">Step ${tb.k+1} of ${tb.steps.length}</span>`}
    ${hasHeat?`<span class="clockw">⏱ <span class="clock" id="clock">${fmt(tb.heat)}</span></span>`:''}
    ${tb.tt.timed&&tb.done?`<button class="gbtn sm ghost" data-act="heat" data-key="">♨️ +1 min</button>`:''}</div>`;
  el.innerHTML=tb.steps.map((st,i)=>`<li class="${i<tb.k?'done':(i===tb.k&&!tb.done&&!tb.ruined?(P.guided?'cur':'nx'):'')}">${esc(stepText(st,tb))}</li>`).join('');
  const c=$('#steps li.cur,#steps li.nx');if(c){const t=c.offsetTop,b=t+c.offsetHeight;if(t<el.scrollTop||b>el.scrollTop+el.clientHeight)el.scrollTop=Math.max(0,t-6);}
}
function renderHints(){
  $$('#shelf .bottle').forEach(b=>b.classList.remove('hint'));
  const tb=cur();if(!tb||!P.guided||tb.done||tb.ruined||LS.busy)return;
  const st=tb.steps[tb.k];
  const sel=st.a==='s'?`[data-act="s"][data-key="${tb.s}"]`:st.a==='r'?`[data-act="r"][data-key="${st.r}"]`:`[data-act="${st.a}"]`;
  const b=$('#shelf '+sel);if(b)b.classList.add('hint');
}
function renderTable(){
  const mys=LS.mode==='mys';
  let h=`<h3>${mys?'Evidence log':'Data table'}</h3><p class="muted" style="margin:0 0 8px">Record what you <b>see</b> (observation) and what it <b>means</b> (inference).</p>`;
  if(LS.tubes.length){
    h+=`<div style="overflow-x:auto"><table class="dt"><thead><tr><th>#</th><th>${mys?'Test':'Sample'}</th><th>Observation</th><th>Inference</th>${LS.checked?'<th></th>':''}</tr></thead><tbody>`;
    LS.tubes.forEach((tb,i)=>{
      const dis=(!tb.done||tb.ruined||LS.checked)?'disabled':'';
      const ok=tb.rec.obs===tb.res.obs&&tb.rec.inf===tb.res.inf;
      const infOpts=tb.tt.infer||['Positive','Negative'];
      const ph=tb.ruined?'Ruined: redo the tube':!tb.done?'Finish the procedure first':'— choose —';
      h+=`<tr class="${tb.ruined?'rrow':''}"><td>${i+1}</td><td><b>${esc(tb.label)}</b></td>
        <td><select data-rec="obs" data-i="${i}" ${dis}><option value="">${ph}</option>${tb.opts.map(o=>`<option ${tb.rec.obs===o?'selected':''}>${esc(o)}</option>`).join('')}</select></td>
        <td><select data-rec="inf" data-i="${i}" ${dis}><option value="">—</option>${infOpts.map(o=>`<option ${tb.rec.inf===o?'selected':''}>${esc(o)}</option>`).join('')}</select></td>
        ${LS.checked?(tb.ruined?'<td class="mk n">—</td>':`<td class="mk ${ok?'y':'n'}">${ok?'✓':'✗'}</td>`):''}</tr>`;
      if(LS.checked&&!tb.ruined)h+=`<tr><td></td><td colspan="4"><div class="why ${ok?'':'n'}">${ok?'':`<b>Expected:</b> ${esc(tb.res.obs)} → ${esc(tb.res.inf)}. `}${esc(tb.res.why)}</div></td></tr>`;
    });
    h+='</tbody></table></div>';
  }
  const rec=x=>x.done&&!x.ruined&&x.rec.obs&&x.rec.inf;
  if(!mys){
    const nrec=LS.tubes.filter(rec).length,all=nrec===LS.tubes.length;
    if(!LS.checked)h+=`<div class="actrow"><button class="gbtn" id="check" ${all?'':'disabled'}>Check my results</button><span class="muted">${nrec} of ${LS.tubes.length} recorded</span></div>`;
    else{const c=LS.tubes.filter(x=>x.rec.obs===x.res.obs&&x.rec.inf===x.res.inf).length;
      h+=`<div class="sum"><div class="sc">${c}/${LS.tubes.length}</div><div style="flex:1;min-width:200px">${stars3(LS.stars)}<br><span class="muted">Ruined ${LS.ruins} · Safety strikes ${LS.hazards} · Slips ${LS.minor}</span></div>
      <button class="gbtn ghost" id="restart2">↺ Retry</button><button class="gbtn ghost" id="print">🖨 Report</button>${nextLevel(LS.key)&&LS.stars?`<button class="gbtn" data-nav="play/${nextLevel(LS.key)}">Next level ▶</button>`:'<button class="gbtn" data-nav="map">Map</button>'}</div>`;}
  }else{
    const nrec=LS.tubes.filter(rec).length;
    if(!LS.checked)h+=`<div class="idbox"><b>🔍 Identify the unknown</b><select id="guess"><option value="">— choose a substance —</option>${LS.m.cands.map(c=>`<option value="${c}" ${LS.guess===c?'selected':''}>${esc(SAMPLES[c].n)}</option>`).join('')}</select><button class="gbtn" id="submit" ${nrec&&LS.guess?'':'disabled'}>Submit identification</button><span class="muted">${nrec?'':'Record at least one test first.'}</span></div>`;
    else h+=LS.revealHTML;
  }
  $('#dtp').innerHTML=h;
}
function renderRx(ids){
  const lk=ids.filter(id=>LEARN[id]&&lvDone('test:'+id)).map(id=>`<button class="gbtn sm" data-nav="play/learn:${id}">📖 Watch how ${esc(TMAP[id].name)} works</button>`).join(' ');
  $('#rxp').innerHTML=`<div class="panel rx"><h3>⚗ What happened chemically</h3>${lk?`<div style="margin-bottom:10px">${lk}</div>`:''}${ids.map(id=>`${ids.length>1?`<h4>${TEST_ICON[id]} ${esc(TMAP[id].name)}</h4>`:''}<div class="rxgrid">${RX[id].map(r=>`<div class="rxc"><div class="rxh">${esc(r.h)}</div><div class="eq">${esc(r.eq)}</div>${r.from?`<div class="chg"><span class="chip2" style="background:${r.from}"></span><span>→</span><span class="chip2" style="background:${r.to}"></span><span class="muted">color change</span></div>`:''}${r.n?`<p>${esc(r.n)}</p>`:''}</div>`).join('')}</div>`).join('')}</div>`;
}

/* ----- actions & consequences ----- */
function act(a,key){
  if(LS.busy||LS.failed)return;
  const tb=cur();
  if(!tb){say('warn','Set up a tube first: pick a test on the left.');return;}
  if(LS.checked){say('info','This level is finished. Use Retry to run it again.');return;}
  if(tb.ruined){say('bad',`This ${noun(tb)} is ruined. Discard it and start again.`);return;}
  if(tb.done){
    const T=tb.tt.timed;
    if(a==='heat'&&T){
      if(tb.heat>=T.max){say('warn',`That's long enough. Heating beyond ${T.max} min won't show anything new.`);return;}
      runAnim('heat',1,tb,()=>{refresh();say('warn',`${T.note} (Total heating: ${tb.heat} min.)`);});return;
    }
    say('info',`This ${noun(tb)} is complete. Record it in the 📓 Notebook, or pick another one.`);return;
  }
  const st=tb.steps[tb.k];
  const ok=a===st.a&&(a==='s'?key===tb.s:a==='r'?key===st.r:true);
  if(!ok){
    if(HARMLESS.includes(a)){LS.minor++;sfx('wrong');LS.pill={i:LS.sel,t:'not now'};refresh();
      say('warn',`That step isn't needed right now (slip ${LS.minor}).`+(P.guided?` Next: ${stepText(st,tb)}.`:' Check the procedure.'));return;}
    let why,hz=false;
    const has=r=>tb.steps.slice(0,tb.k).some(x=>x.a==='r'&&['ethanol','chloroform','naohalc'].includes(x.r))||(tb.s==='cholesterol'||tb.s==='chloroform');
    if(a==='s'&&key!==tb.s)why=`Contaminated! You added ${SAMPLES[key].n} to the ${noun(tb)} for "${tb.label}". Its result can no longer be trusted.`;
    else if(a==='s')why='You added extra sample at the wrong point, so the amounts are now wrong.';
    else if(a==='r'){
      const R=REAGENTS[key];
      if((key==='h2so4'||key==='hno3')&&st.a==='tilt'){why='Concentrated acid poured into an upright tube! It mixed violently, got very hot and spattered. No layer can form now.';hz=true;}
      else if(st.a==='r')why=`Wrong reagent: you added ${R.n} instead of ${REAGENTS[st.r].n}.`;
      else why=`${R.n} was added out of order, so the procedure was not followed.`;
      if(!hz&&HAZ_REAGENT.includes(key)){hz=true;why+=` ${R.n} is hazardous, so careless handling counts as a safety strike.`;}
    }
    else if(a==='heat'){if(tb.vol===0){why='You heated an empty tube. Empty glassware can crack in a hot bath.';hz=true;}else why='Heated too early: not all reagents were in, so the reaction ran under the wrong conditions.';}
    else if(a==='burn'){why='Open flame used at the wrong time!'+(has()?' This tube holds a flammable solvent, which is a fire risk.':' The procedure did not call for it yet.');hz=true;}
    else why='That step was done out of order.';
    ruin(tb,why,hz);return;
  }
  LS.pill={i:LS.sel,t:pillOf(st)};sfx({s:'add',r:'add',heat:'heat',burn:'heat',shake:'shake',tilt:'tilt',cool:'soft',wait:'soft',waft:'whoosh',light:'soft'}[a]||'add');
  if(a==='s'||a==='r'){
    const c=a==='s'?SAMPLES[key].c:REAGENTS[key].c,v=vol(st);
    tb.color=tb.vol?mix(tb.color,c,Math.min(.85,v/(tb.vol+v)*1.4)):c;
    if(a==='s'&&SAMPLES[key].cloud)tb.cloud=true;tb.vol+=v;
  }
  if(a==='tilt')tb.tilted=true;
  if(a==='heat'){runAnim('heat',st.min,tb,()=>advance(tb,st));return;}
  if(a==='burn'||a==='wait'){runAnim(a,0,tb,()=>advance(tb,st));return;}
  advance(tb,st,a==='shake'?'shake':null);
}
function ruin(tb,why,hz){
  tb.ruined={why,hazard:hz};LS.ruins++;if(hz)LS.hazards++;LS.pill=null;sfx(hz?'strike':'ruin');
  refresh('ruin');
  say('bad',why+(hz?` ⚠ Safety strike ${LS.hazards}/3.`:'')+` Discard the ${noun(tb)} and start again.`);
  if(LS.hazards>=3){LS.failed=true;setTimeout(()=>sfx('fail'),700);
    modal(`<div class="mstars">${stars3(0,'big')}</div><h2>Experiment stopped</h2><p>Your instructor stopped the experiment after <b>3 safety strikes</b>. In a real lab these mistakes could cause burns, toxic exposure or fires.</p><p class="muted">Re-read the safety box and the procedure, then try again.</p><div class="mbtns"><button class="gbtn ghost" data-nav="map">Level map</button><button class="gbtn" data-retry>↺ Try again</button></div>`);}
}
function discard(){
  const tb=cur();if(!tb||!tb.ruined)return;
  if(LS.mode==='mys'){if(LS.portions<=0){say('bad','No sample left to repeat this test. Work with the evidence you have.');return;}LS.portions--;}
  LS.redos++;resetTube(tb);refresh();sfx('whoosh');
  say('info',`Fresh ${noun(tb)} ready.`+(P.guided?` Next: ${stepText(tb.steps[0],tb)}.`:''));
}
function advance(tb,st,anim){
  tb.k++;if(tb.k>=tb.steps.length){tb.done=true;tb.tilted=false;setTimeout(()=>sfx('good'),150);}
  refresh(anim);
  if(tb.done)say('good',`${stepDone(st)} ${noun(tb)==='spot'?'Spot':'Tube'} ${LS.sel+1} is complete. What do you observe? Record it in the 📓 Notebook.`+(tb.tt.timed?` (Heated ${tb.heat} min.)`:''));
  else say('info',stepDone(st)+(P.guided?` Next: ${stepText(tb.steps[tb.k],tb)}.`:''));
}
function runAnim(kind,min,tb,cb){
  LS.busy=true;renderHints();renderStation(kind);
  const start=tb.heat,dur=kind==='heat'?Math.min(2600,900+min*300):kind==='burn'?1500:900,t0=performance.now();
  const tick=()=>{const p=Math.min(1,(performance.now()-t0)/dur);
    if(kind==='heat'){const c=$('#clock');if(c)c.textContent=fmt(start+min*p);}
    if(p<1)requestAnimationFrame(tick);else{if(kind==='heat')tb.heat=start+min;LS.busy=false;cb();}};
  requestAnimationFrame(tick);
}
function calcStars(c,n){let s=c===n?((LS.ruins===0&&LS.hazards===0&&LS.minor<=2)?3:2):(c>=Math.ceil(n*.6)?1:0);if(P.guided&&s>2)s=2;return s;}
function checkResults(){
  LS.checked=true;openDrawer('nbd');
  const n=LS.tubes.length,c=LS.tubes.filter(x=>x.rec.obs===x.res.obs&&x.rec.inf===x.res.inf).length;
  LS.stars=calcStars(c,n);if(LS.stars)award(LS.key,LS.stars);sfx(LS.stars?'fanfare':'fail');
  refresh();renderRx([LS.t.id]);
  say(c===n?'good':'info',c===n?'All results correct. The Notebook shows the chemistry behind them.':`You got ${c} of ${n}. Read the explanations and reactions in the Notebook.`);
  levelEnd(LS.key,LS.stars,[`Results correct: <b>${c}/${n}</b>`,`Ruined tubes: <b>${LS.ruins}</b>`,`Safety strikes: <b>${LS.hazards}</b>`,`Slips: <b>${LS.minor}</b>`,
    P.guided?'Guided mode was on (max 2★). Turn it off for 3★.':(c===n&&LS.stars<3?'3★ needs zero ruined tubes and at most 2 slips.':'')].filter(Boolean),LS.stars>0);
}
function submitId(){
  const g=LS.guess;if(!g)return;openDrawer('nbd');
  LS.checked=true;
  const okId=g===LS.unknown,valid=LS.tubes.filter(x=>!x.ruined&&x.done);
  const recOk=valid.filter(x=>x.rec.obs===x.res.obs&&x.rec.inf===x.res.inf).length;
  let s=0;if(okId){s=(recOk===valid.length&&LS.ruins===0&&LS.hazards===0&&valid.length<=LS.m.best+1)?3:(recOk>=valid.length-1?2:1);if(P.guided&&s>2)s=2;}
  LS.stars=s;if(s)award(LS.key,s);sfx(s?'fanfare':'fail');
  const tids=uniq(valid.map(x=>x.tt.id)),C=LS.m.cands;
  const short=o=>o.length>28?o.slice(0,27)+'…':o;
  LS.revealHTML=`<div class="reveal ${okId?'good':'bad'}"><div class="rbig">${okId?'✓ Case solved!':'✗ Case not solved'}</div>
    <p>The unknown was <b>${esc(SAMPLES[LS.unknown].n)}</b>. You identified it as <b>${esc(SAMPLES[g].n)}</b>.</p>${stars3(s)}</div>
    <h3 style="margin-top:14px">Evidence key: what each candidate would show</h3>
    <div style="overflow-x:auto"><table class="dt key"><thead><tr><th>Test</th>${C.map(c=>`<th class="${c===LS.unknown?'hl':''}">${esc(SAMPLES[c].n)}</th>`).join('')}<th>You recorded</th></tr></thead><tbody>
    ${tids.map(tid=>{const tb=valid.find(x=>x.tt.id===tid);const ok=tb.rec.obs===tb.res.obs;return`<tr><td><b>${esc(TMAP[tid].name)}</b></td>${C.map(c=>{const r=resultFor(tid,c);return`<td class="${c===LS.unknown?'hl':''} ${r.inf==='Positive'?'kp':'kn'}">${esc(short(r.obs))}</td>`;}).join('')}<td class="${ok?'kok':'kbad'}">${ok?'✓':'✗'} ${esc(short(tb.rec.obs))}</td></tr>`;}).join('')}
    </tbody></table></div>
    <p class="muted">Read each row: a good test splits the candidates into groups. The highlighted column is the real identity.</p>
    <div class="actrow"><button class="gbtn ghost" id="restart2">↺ New mystery sample</button>${s&&nextLevel(LS.key)?`<button class="gbtn" data-nav="play/${nextLevel(LS.key)}">Next ▶</button>`:'<button class="gbtn" data-nav="map">Map</button>'}</div>`;
  refresh();renderRx(tids);
  levelEnd(LS.key,s,[okId?`Correct identification: <b>${esc(SAMPLES[LS.unknown].n)}</b>`:`It was <b>${esc(SAMPLES[LS.unknown].n)}</b>, not ${esc(SAMPLES[g].n)}`,
    `Tests used: <b>${LS.tubes.length}</b> (an expert needs about ${LS.m.best})`,`Observations recorded correctly: <b>${recOk}/${valid.length}</b>`,`Ruined: <b>${LS.ruins}</b> · Safety strikes: <b>${LS.hazards}</b>`],okId);
}
function printReport(){
  const t=LS.t,c=LS.tubes.filter(x=>x.rec.obs===x.res.obs&&x.rec.inf===x.res.inf).length;
  $('#report').innerHTML=`<h1>Lab Report: ${esc(t.name)}</h1>
  <p><b>Student:</b> ${esc(P.name||'____________________')} &nbsp;&nbsp; <b>Date:</b> ${esc(new Date().toLocaleString())}</p>
  <p><b>Objective:</b> ${esc(t.purpose)}</p><p><b>Principle:</b> ${esc(t.principle)}</p>
  <table><tr><th>#</th><th>Sample</th><th>Observation</th><th>Inference</th><th>Correct?</th></tr>${LS.tubes.map((tb,i)=>`<tr><td>${i+1}</td><td>${esc(tb.label)}</td><td>${esc(tb.rec.obs)}</td><td>${esc(tb.rec.inf)}</td><td>${tb.rec.obs===tb.res.obs&&tb.rec.inf===tb.res.inf?'✓':'✗ Expected: '+esc(tb.res.obs)+' / '+esc(tb.res.inf)}</td></tr>`).join('')}</table>
  <p><b>Score:</b> ${c}/${LS.tubes.length} · <b>Stars:</b> ${'★'.repeat(LS.stars)}${'☆'.repeat(3-LS.stars)} · <b>Ruined tubes:</b> ${LS.ruins} · <b>Safety strikes:</b> ${LS.hazards}</p>
  <h2>Reactions</h2>${RX[t.id].map(r=>`<p><b>${esc(r.h)}:</b> ${esc(r.eq)}</p>`).join('')}
  <p style="color:#666;font-size:11px">Generated by SimKimika: BioChem Virtual Lab (offline simulator)</p>`;
  try{window.print();}catch(e){toast('Printing is not available on this device.');}
}
function labClick(e){
  const tbn=e.target.closest('[data-tube]');if(tbn){if(LS.busy)return;selectTube(+tbn.dataset.tube);return;}
  const mv=e.target.closest('[data-mv]');if(mv){if(LS.busy||!LS.tubes.length)return;selectTube((LS.sel+(+mv.dataset.mv)+LS.tubes.length)%LS.tubes.length);return;}
  const run=e.target.closest('[data-run]');if(run){addTube(run.dataset.run);return;}
  const ab=e.target.closest('[data-act]');if(ab){act(ab.dataset.act,ab.dataset.key);return;}
  if(e.target.closest('[data-dclose]')||e.target.id==='dback'){closeDrawers();return;}
  const id=(e.target.closest('button')||{}).id;
  if(id==='nb'){openDrawer('nbd');return;}if(id==='info'){openDrawer('infod');return;}
  if(id==='check')checkResults();else if(id==='submit')submitId();
  else if(id==='restart'||id==='restart2')route();
  else if(id==='print')printReport();else if(id==='discard')discard();
}
function selectTube(i){
  LS.sel=i;LS.pill=null;refresh();const tb=cur(),N=noun(tb);
  say(tb.ruined?'bad':'info',tb.ruined?`This ${N} is ruined. Discard it and redo it.`:tb.done?`${N==='spot'?'Spot':'Tube'} ${i+1} (${tb.label}) is complete.`:`Working on ${N} ${i+1}: ${tb.label}.`+(P.guided?` Next: ${stepText(tb.steps[tb.k],tb)}.`:''));
}
function labChange(e){
  if(e.target.id==='guided'){P.guided=e.target.checked;save();renderSteps();renderHints();say('info',P.guided?'Guided mode on: the next item glows (max 2★).':'Guided mode off: you are on your own. 3★ is possible!');return;}
  if(e.target.id==='guess'){LS.guess=e.target.value;renderTable();return;}
  const s=e.target.closest('[data-rec]');if(s){LS.tubes[+s.dataset.i].rec[s.dataset.rec]=s.value;renderTable();renderRack();}
}

/* ---------- landing ---------- */
function heroSVG(){
  const ink='#1e2740';
  return`<svg viewBox="0 0 520 380" xmlns="http://www.w3.org/2000/svg" class="hero-svg">
  <g stroke="${ink}" stroke-width="3" stroke-linejoin="round">
   <rect x="16" y="300" width="488" height="24" rx="6" fill="#c9915a"/><rect x="40" y="324" width="22" height="50" fill="#a8743f"/><rect x="458" y="324" width="22" height="50" fill="#a8743f"/>
   <path d="M70 150h30v50l40 92a8 8 0 0 1-7 8H37a8 8 0 0 1-7-8l40-92z" fill="#fffdf6"/>
   <path d="M48 250H122L139 290a7 7 0 0 1-6 9H37a7 7 0 0 1-6-9z" fill="#e5862c" stroke="none"/>
   <path d="M70 150h30v50l40 92a8 8 0 0 1-7 8H37a8 8 0 0 1-7-8l40-92z" fill="none"/><path d="M64 150h42" stroke-linecap="round"/>
   ${[0,1,2,3].map(i=>{const x=172+i*40,c=['#7a3e9d','#1b1e48','#1f8a7a','#e8c23a'][i];return`<path d="M${x} 170v104a11 11 0 0 0 22 0V170z" fill="#fff"/><path d="M${x+1.5} 218h19v56a9.5 9.5 0 0 1-19 0z" fill="${c}" stroke="none"/><path d="M${x} 170v104a11 11 0 0 0 22 0V170" fill="none"/><path d="M${x-5} 170h32" stroke-linecap="round"/>`;}).join('')}
   <rect x="160" y="236" width="172" height="13" rx="3" fill="#c79a62"/><rect x="160" y="286" width="172" height="13" rx="3" fill="#c79a62"/>
   <path d="M378 130v130a14 14 0 0 0 28 0V130z" fill="#fff"/><path d="M379.5 190h25v70a12.5 12.5 0 0 1-25 0z" fill="#2f6fd6" stroke="none"/><path d="M378 130v130a14 14 0 0 0 28 0V130" fill="none"/>
   <path d="M438 130v130a14 14 0 0 0 28 0V130z" fill="#fff"/><path d="M439.5 185h25v75a12.5 12.5 0 0 1-25 0z" fill="#b8742f" stroke="none"/><path d="M439.5 252h25v8a12.5 12.5 0 0 1-25 0z" fill="#a3341c" stroke="none"/><path d="M438 130v130a14 14 0 0 0 28 0V130" fill="none"/>
   <path d="M372 130h40M432 130h40" stroke-linecap="round"/>
   <rect x="350" y="215" width="146" height="85" rx="10" fill="#cfd6dd" fill-opacity=".55"/><rect x="360" y="226" width="126" height="64" rx="4" fill="#8ec5ee" fill-opacity=".55" stroke-width="2"/>
  </g>
  ${[0,1,2].map(i=>`<circle cx="${85+i*7}" cy="${140-i*14}" r="${4+i}" fill="#fff" stroke="${ink}" stroke-width="2"><animate attributeName="cy" values="${140-i*14};${112-i*16};${140-i*14}" dur="${2+i*.5}s" repeatCount="indefinite"/></circle>`).join('')}
  ${[0,1].map(i=>`<path d="M${392+i*60} 118q-8-14 0-26t0-26" fill="none" stroke="#9aa9b8" stroke-width="3" stroke-linecap="round"><animate attributeName="opacity" values=".1;.9;.1" dur="${1.8+i*.5}s" repeatCount="indefinite"/></path>`).join('')}
  ${[0,1].map(i=>`<circle cx="${380+i*50}" cy="284" r="3" fill="#fff"><animate attributeName="cy" values="286;232;286" dur="${1.1+i*.4}s" repeatCount="indefinite"/></circle>`).join('')}
  <g transform="translate(200,40)" stroke="${ink}" stroke-width="2.5" fill="#fffdf6"><polygon points="30,0 56,15 56,45 30,60 4,45 4,15"/><circle cx="30" cy="30" r="9" fill="#dce6fb"/><path d="M56 15l26-10M30 60v20" fill="none"/><circle cx="84" cy="4" r="7" fill="#ece3fd"/><circle cx="30" cy="84" r="7" fill="#fbecd0"/></g>
  </svg>`;
}
function renderLanding(){
  LS=null;const T=totals(),started=Object.keys(P.lv).length>0;
  app.onclick=null;app.onchange=null;
  app.innerHTML=`<div class="landing"><div class="lhero">
    <div class="ltext"><span class="kicker">Offline biochemistry lab</span>
      <h1>SimKimika<br><span>BioChem Virtual Lab</span></h1>
      <p>Run classic qualitative tests on carbohydrates, lipids, proteins and nucleic acids. Mistakes have consequences, just like a real lab. Then crack the mystery samples.</p>
      <div class="chips"><span>🧪 ${TESTS.length} experiments</span><span>❓ ${Object.keys(MYSTERY).length} mystery cases</span><span>📴 Works offline</span>${started?`<span>★ ${T.got} / ${T.max}</span>`:''}</div>
      <label class="namef">Your name <input id="sname" value="${esc(P.name)}" placeholder="for lab reports"></label>
      <div class="lbtns"><button class="gbtn big" id="start">▶ ${started?'CONTINUE':'START'}</button><button class="linkb" id="teach">Teacher settings</button></div>
      <div class="panel setp" id="setp" hidden>
        <label class="tog dark"><input type="checkbox" id="sg" ${P.guided?'checked':''}> Guided mode on by default (max 2★ per level)</label>
        <div class="tlock">${P.unlockAll?`<b>🔓 Teacher mode is on:</b> every level is unlocked. <button class="gbtn sm ghost" id="relock">Lock again</button>`:`<b>🔒 Teacher mode: unlock every level</b><div class="pwrow"><input type="password" id="tpw" placeholder="Teacher password" autocomplete="off"><button class="gbtn sm" id="tunlock">Unlock</button></div><span id="tmsg" class="muted"></span>`}</div>
        <button class="gbtn sm ghost" id="reset">Reset all progress</button>
      </div>
    </div>
    <div class="lart">${heroSVG()}</div></div>
    <div class="how"><div><b>1 · Learn the basics</b><span>Safety, glassware, measuring and heating earn you a lab pass.</span></div><div><b>2 · Run the tests</b><span>Follow the procedure. Wrong moves ruin tubes, and dangerous ones earn safety strikes.</span></div><div><b>3 · Solve mysteries</b><span>Choose your tests wisely and identify the unknown substance.</span></div></div>
    <footer class="lfoot"><nav><a href="#/about/about" data-nav="about/about">About &amp; Acknowledgements</a><a href="#/about/who" data-nav="about/who">Who this app is for</a><a href="#/about/refs" data-nav="about/refs">References</a><a href="#/about/privacy" data-nav="about/privacy">Privacy policy</a><a href="#/about/disclaimer" data-nav="about/disclaimer">Disclaimer</a></nav>
    <p>SimKimika v${APP_VERSION} · by JCP Villanueva · <b>Mabuhay ang Kabataang Pilipino!</b></p></footer>
  </div>`;
  app.onclick=e=>{const id=(e.target.closest('button')||{}).id;
    if(id==='start')go('map');
    if(id==='teach'){const p=$('#setp');p.hidden=!p.hidden;}
    if(id==='tunlock'){const i=$('#tpw');if(teacherOK(i.value)){sfx('unlock');P.unlockAll=true;save();renderLanding();$('#setp').hidden=false;toast('Teacher mode on: every level is unlocked.');}else{sfx('wrong');i.value='';i.classList.remove('shk');void i.offsetWidth;i.classList.add('shk');$('#tmsg').textContent='Wrong password.';}}
    if(id==='relock'){P.unlockAll=false;save();renderLanding();$('#setp').hidden=false;toast('Levels locked again.');}
    if(id==='reset'){const b=$('#reset');if(b.dataset.c){P={name:P.name,lv:{},guided:true,unlockAll:false};save();renderLanding();toast('Progress reset.');}else{b.dataset.c='1';b.textContent='Click again to confirm';}}};
  app.onchange=e=>{if(e.target.id==='sg'){P.guided=e.target.checked;save();}};
  app.onkeydown=e=>{if(e.target.id==='tpw'&&e.key==='Enter'){e.preventDefault();$('#tunlock').click();}};
  app.oninput=e=>{if(e.target.id==='sname'){P.name=e.target.value;save();}};
}

/* ---------- level map ---------- */
function renderMap(){
  LS=null;const T=totals();
  app.onchange=null;app.oninput=null;
  let h=`<div class="top"><button class="tbtn" data-nav="">⌂ Home</button><div class="ttl">SimKimika · Level map<small>${esc(P.name?P.name+"'s lab":'Your lab')}</small></div><div class="startot">★ ${T.got}<span>/${T.max}</span></div></div><div class="map">`;
  WORLDS.forEach((w,wi)=>{
    const open=worldOpen(w),got=w.levels.reduce((a,k)=>a+((!isLearn(k)&&P.lv[k]&&P.lv[k].stars)||0),0),mx=w.levels.filter(k=>!isLearn(k)).length*3;
    h+=`<section class="world ${open?'':'wlock'}" style="--w:${w.color};--wl:${w.light}">
      <header><span class="wico">${w.icon}</span><div><span class="wnum">World ${wi+1}</span><h2>${esc(w.name)}</h2><span class="wsub">${esc(w.sub)}</span></div><div class="wstars">★ ${got}/${mx}</div></header>
      ${open?'':'<div class="wlockmsg">🔒 Finish Lab Basics to open this world</div>'}
      <div class="lvls">${w.levels.map((k,i)=>{
        const o=lvOpen(k),r=P.lv[k],t=lvParts(k)[0],cls=t==='mys'?'boss':t==='learn'?'lesson':'';
        const lid=t==='test'&&LEARN[lvParts(k)[1]]?lvParts(k)[1]:null,lopen=lid&&lvOpen('learn:'+lid),lread=lid&&lvDone('learn:'+lid);
        return`<div class="lvlwrap ${cls}"><button class="lvl ${cls} ${o?'':'locked'} ${r&&r.stars?'cleared':''}" ${o?`data-nav="play/${k}"`:'data-locked="1"'} title="${esc(lvName(k))}">
          <span class="ln">${t==='mys'?'?':t==='learn'?'📖':i+1-(w.levels.slice(0,i).filter(isLearn).length)}</span>
          <span class="li">${o?lvIcon(k):'🔒'}</span><span class="lname">${esc(lvName(k).replace(/ Test$/,''))}</span>
          ${t==='learn'?`<span class="lt">${r?'✓ read':'lesson'}</span>`:stars3(r?r.stars:0)}</button>${lopen?`<button class="lchip ${lread?'read':''}" data-nav="play/learn:${lid}" title="${esc(LEARN[lid].name)}">📖 ${lread?'Lesson ✓':'Lesson'}</button>`:''}</div>`;}).join('')}</div></section>`;
  });
  h+='</div>';app.innerHTML=h;setTopH();
  app.onclick=e=>{const l=e.target.closest('[data-locked]');if(l)toast(P.unlockAll?'':'Locked: clear the previous level first (or ask your teacher to unlock it).');};
}

/* ---------- skills ---------- */
function renderSkill(sk,key){
  LS=null;SKERR=0;const w=WORLDS[0];
  app.innerHTML=`<div class="top" style="--w:${w.color}"><button class="tbtn" data-nav="map">◀ Map</button><div class="ttl"><span class="wdot"></span>${esc(sk.name)}<small>World 1 · Lab Basics</small></div></div><div class="sk"><div class="skgrid"><div class="panel" id="skp"></div><div class="panel skstage" id="sks"></div></div></div>`;
  app.onclick=null;app.onchange=null;app.oninput=null;setTopH();
  const box=$('#skp'),stage=$('#sks');
  sk.run(box,()=>{
    const s=SKERR===0?3:SKERR<=3?2:1,was=worldDone(WORLDS[0]);award(key,s);sfx('fanfare');
    box.onclick=null;const nx=nextLevel(key);if(!stage.querySelector('.scap.good'))setCap(stage,'Skill complete ✓','good');
    box.innerHTML=`<div class="done"><div class="mstars">${stars3(s,'big')}</div><h2>${esc(sk.name)}: complete!</h2>
      <p>${SKERR?`${SKERR} wrong attempt${SKERR>1?'s':''}. Fewer mistakes earn more stars.`:'Flawless, no wrong attempts!'}</p>
      ${!was&&worldDone(WORLDS[0])?'<p><b>🎉 Lab pass earned! All three experiment worlds are now open.</b></p>':''}
      <div class="mbtns"><button class="gbtn ghost" data-retry2>↺ Retry</button><button class="gbtn ghost" data-nav="map">Map</button>${nx?`<button class="gbtn" data-nav="play/${nx}">Next ▶</button>`:''}</div></div>`;
    box.onclick=e=>{if(e.target.closest('[data-retry2]'))route();};
  },stage);
}

/* ---------- router ---------- */
function route(){
  closeModal();window.learnKey=null;
  const h=location.hash.replace(/^#\/?/,''),[v,...rest]=h.split('/'),arg=rest.join('/');
  if(v==='map')renderMap();
  else if(v==='about')renderAbout(arg);
  else if(v==='play'&&arg){
    if(!lvWorld(arg)){go('map');return;}
    if(!lvOpen(arg)){toast('That level is locked.');go('map');return;}
    const[t,id]=lvParts(arg);
    if(t==='skill')renderSkill(SKILLS.find(s=>s.id===id),arg);
    else if(t==='test')renderTest(TMAP[id],arg);
    else if(t==='learn')(id==='benedict'?renderLearn:renderLesson)(id,arg);
    else if(t==='mys')renderMystery(id,arg);
  }else renderLanding();
  window.scrollTo(0,0);
  Sound.ui();Sound.play(v==='play'?'B':'A');
}
window.addEventListener('hashchange',route);
window.addEventListener('keydown',e=>{if(window.learnKey)window.learnKey(e);});
route();
