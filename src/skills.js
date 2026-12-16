/* ===== Basic Lab Skills (prerequisite activities) — each with an animated scene ===== */
let SKERR=0; /* wrong answers in the current skill: used for stars */
const SKILLS = [
  {id:'safety',name:'Lab Safety & PPE',desc:'Dress correctly and respond to common lab hazards.',run:runSafety},
  {id:'glass',name:'Glassware & Equipment',desc:'Identify the tools you will use in the tests.',run:runGlass},
  {id:'measure',name:'Measuring Liquids',desc:'Read a meniscus and measure accurate volumes.',run:runMeasure},
  {id:'handle',name:'Handling & Heating',desc:'Heat tubes safely, layer acids and count drops.',run:runHandle}
];
const INK='#1e2740',SKIN='#f2c6a0',HAIR='#3b2a20';
/* ---------- people drawing helpers ---------- */
function face(cx,cy,r,o){
  o=o||{};const hc=o.hair||HAIR,sk=o.skin||SKIN,sw=Math.max(1.6,r/13).toFixed(1),S=`stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"`;
  const f=n=>(+n).toFixed(1);let g='';
  if(o.style==='long')g+=`<path d="M${f(cx-r*1.08)} ${f(cy)}Q${f(cx-r*1.12)} ${f(cy-r*1.5)} ${f(cx)} ${f(cy-r*1.5)}Q${f(cx+r*1.12)} ${f(cy-r*1.5)} ${f(cx+r*1.08)} ${f(cy)}V${f(cy+r*1.5)}Q${f(cx+r*.8)} ${f(cy+r*1.75)} ${f(cx+r*.55)} ${f(cy+r*1.5)}V${f(cy+r*.6)}H${f(cx-r*.55)}V${f(cy+r*1.5)}Q${f(cx-r*.8)} ${f(cy+r*1.75)} ${f(cx-r*1.08)} ${f(cy+r*1.5)}Z" fill="${hc}"/>`;
  if(o.bun)g+=`<circle cx="${f(cx)}" cy="${f(cy-r*1.18)}" r="${f(r*.38)}" fill="${hc}" ${S}/><rect x="${f(cx-r*.3)}" y="${f(cy-r*.92)}" width="${f(r*.6)}" height="${f(r*.16)}" rx="2" fill="#e25c5c"/>`;
  g+=`<ellipse cx="${f(cx-r*.98)}" cy="${f(cy+r*.1)}" rx="${f(r*.17)}" ry="${f(r*.25)}" fill="${sk}" ${S}/><ellipse cx="${f(cx+r*.98)}" cy="${f(cy+r*.1)}" rx="${f(r*.17)}" ry="${f(r*.25)}" fill="${sk}" ${S}/>`;
  g+=`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(r)}" ry="${f(r*1.06)}" fill="${sk}" ${S}/>`;
  if(o.style==='short')g+=`<path d="M${f(cx-r*1.02)} ${f(cy+r*.05)}Q${f(cx-r*1.1)} ${f(cy-r*1.2)} ${f(cx)} ${f(cy-r*1.14)}Q${f(cx+r*1.1)} ${f(cy-r*1.2)} ${f(cx+r*1.02)} ${f(cy+r*.05)}Q${f(cx+r*.9)} ${f(cy-r*.5)} ${f(cx+r*.4)} ${f(cy-r*.6)}Q${f(cx-r*.3)} ${f(cy-r*.35)} ${f(cx-r*1.02)} ${f(cy+r*.05)}Z" fill="${hc}" ${S}/>`;
  else g+=`<path d="M${f(cx-r*1.02)} ${f(cy+r*.1)}Q${f(cx-r*1.08)} ${f(cy-r*1.2)} ${f(cx)} ${f(cy-r*1.16)}Q${f(cx+r*1.08)} ${f(cy-r*1.2)} ${f(cx+r*1.02)} ${f(cy+r*.1)}Q${f(cx+r*.75)} ${f(cy-r*.62)} ${f(cx+r*.15)} ${f(cy-r*.66)}Q${f(cx-r*.55)} ${f(cy-r*.35)} ${f(cx-r*1.02)} ${f(cy+r*.1)}Z" fill="${hc}" ${S}/>`;
  const ey=cy+r*.04;
  g+=`<path d="M${f(cx-r*.55)} ${f(ey-r*.24)}q${f(r*.2)} ${f(-r*.13)} ${f(r*.38)} 0M${f(cx+r*.17)} ${f(ey-r*.24)}q${f(r*.2)} ${f(-r*.13)} ${f(r*.38)} 0" fill="none" stroke="${hc==='#f2d38a'?'#8a6a2b':hc}" stroke-width="${f(r*.07)}" stroke-linecap="round"/>`;
  g+=`<ellipse cx="${f(cx-r*.36)}" cy="${f(ey)}" rx="${f(r*.09)}" ry="${f(r*.12)}" fill="${INK}"/><ellipse cx="${f(cx+r*.36)}" cy="${f(ey)}" rx="${f(r*.09)}" ry="${f(r*.12)}" fill="${INK}"/><circle cx="${f(cx-r*.33)}" cy="${f(ey-r*.04)}" r="${f(r*.03)}" fill="#fff"/><circle cx="${f(cx+r*.39)}" cy="${f(ey-r*.04)}" r="${f(r*.03)}" fill="#fff"/>`;
  g+=`<path d="M${f(cx+r*.02)} ${f(cy+r*.12)}q${f(r*.1)} ${f(r*.2)} ${f(-r*.07)} ${f(r*.26)}" fill="none" stroke="#c98d68" stroke-width="${f(r*.06)}" stroke-linecap="round"/>`;
  g+=`<circle cx="${f(cx-r*.58)}" cy="${f(cy+r*.34)}" r="${f(r*.13)}" fill="#f19a8f" opacity=".45"/><circle cx="${f(cx+r*.58)}" cy="${f(cy+r*.34)}" r="${f(r*.13)}" fill="#f19a8f" opacity=".45"/>`;
  g+=o.mouth==='o'?`<ellipse cx="${f(cx)}" cy="${f(cy+r*.55)}" rx="${f(r*.1)}" ry="${f(r*.13)}" fill="#7a2a22"/>`:`<path d="M${f(cx-r*.27)} ${f(cy+r*.48)}q${f(r*.27)} ${f(r*.24)} ${f(r*.54)} 0" fill="none" stroke="${INK}" stroke-width="${f(r*.07)}" stroke-linecap="round"/>`;
  if(o.goggles)g+=`<path d="M${f(cx-r*1.04)} ${f(ey)}H${f(cx+r*1.04)}" stroke="#2c3e50" stroke-width="${f(r*.13)}"/><rect x="${f(cx-r*.7)}" y="${f(ey-r*.28)}" width="${f(r*.62)}" height="${f(r*.52)}" rx="${f(r*.2)}" fill="#bfe3ff" fill-opacity=".7" ${S}/><rect x="${f(cx+r*.08)}" y="${f(ey-r*.28)}" width="${f(r*.62)}" height="${f(r*.52)}" rx="${f(r*.2)}" fill="#bfe3ff" fill-opacity=".7" ${S}/>`;
  return g;
}
/* head + shoulders in a lab coat */
function bust(cx,cy,r,o){
  o=o||{};const f=n=>(+n).toFixed(1),sw=Math.max(1.6,r/13).toFixed(1),S=`stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"`;
  const top=cy+r*1.02,w=r*2.7,h=r*1.25;
  let g=`<rect x="${f(cx-r*.28)}" y="${f(cy+r*.7)}" width="${f(r*.56)}" height="${f(r*.5)}" fill="#e9b98f"/>`;
  g+=`<path d="M${f(cx-w/2)} ${f(top+h)}V${f(top+h*.55)}Q${f(cx-w/2)} ${f(top+h*.05)} ${f(cx-w*.22)} ${f(top)}H${f(cx+w*.22)}Q${f(cx+w/2)} ${f(top+h*.05)} ${f(cx+w/2)} ${f(top+h*.55)}V${f(top+h)}Z" fill="${o.coat||'#fff'}" ${S}/>`;
  g+=`<path d="M${f(cx-w*.2)} ${f(top)}L${f(cx)} ${f(top+h*.6)}L${f(cx+w*.2)} ${f(top)}" fill="none" ${S}/>`;
  return g+face(cx,cy,r,o);
}
/* forearm in a lab-coat sleeve with an open hand, palm down, fingers pointing right */
function armHand(x,y,sx,sy,o){
  o=o||{};const S=`stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"`;
  return`<g transform="translate(${x},${y}) scale(${sx},${sy})">
   ${o.long?`<path d="M-300 -21H-140V21H-300Z" fill="#fff" ${S}/>`:''}<path d="M-150 -19H-70Q-64 -19 -64 -13V13Q-64 19 -70 19H-150Z" fill="#fff" ${S}/><path d="M-82 -19V19" stroke="${INK}" stroke-width="2"/>
   <path d="M-66 -14Q-30 -17 2 -17V17Q-30 17 -66 14Z" fill="${SKIN}" ${S}/>
   <rect x="36" y="-20" width="42" height="10.5" rx="5.2" fill="${SKIN}" ${S}/><rect x="38" y="-9.5" width="47" height="10.5" rx="5.2" fill="${SKIN}" ${S}/>
   <rect x="36" y="1" width="43" height="10" rx="5" fill="${SKIN}" ${S}/><rect x="32" y="11" width="34" height="9" rx="4.5" fill="${SKIN}" ${S}/>
   <path d="M71 -18.5h4M78 -8h4M72 2.5h4M59 12.5h4" stroke="#e7b49a" stroke-width="3" stroke-linecap="round"/>
   <path d="M-2 -18C14 -22 34 -22 44 -18V20C34 23 14 22 -2 18Z" fill="${SKIN}" ${S}/>
   <path d="M8 -17C14 -31 30 -37 42 -33C49 -31 48 -24 42 -23C34 -21 26 -17 22 -12" fill="${SKIN}" ${S}/>
   <path d="M30 -14q4 3 0 6M32 -3q4 3 0 6M30 7q4 3 0 6" fill="none" stroke="#d29b7d" stroke-width="1.6"/>
   ${o.burn?`<g class="burn"><circle cx="16" cy="-4" r="6" fill="#e8891a" opacity=".85"/><circle cx="28" cy="8" r="4.5" fill="#e8891a" opacity=".85"/><circle cx="6" cy="9" r="3.5" fill="#e8891a" opacity=".85"/></g>`:''}
  </g>`;
}
/* side-profile head facing left, with shoulders in a lab coat */
function profileHead(){
  const S=`stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
  return`<g transform="translate(-30,0)">
   <path d="M292 262Q296 226 322 216L356 214Q396 220 408 262Z" fill="#fff" ${S}/><path d="M322 216L336 246L346 214" fill="none" ${S}/>
   <path d="M322 186L320 220H352L352 190Z" fill="#e9b98f"/>
   <path d="M302 66C340 44 394 64 394 118C394 156 374 182 354 192L352 214L320 214L320 200C306 200 296 194 294 186C292 180 296 176 293 172C290 170 292 166 289 164L291 158C287 156 282 152 276 148C271 145 275 139 284 135C288 118 288 90 302 66Z" fill="${SKIN}" ${S}/>
   <path d="M292 176q-4 2-2 6" fill="none" stroke="#c46a5e" stroke-width="3" stroke-linecap="round"/>
   <path d="M298 64C330 36 404 52 398 122C396 150 388 170 374 184C382 152 376 116 350 100C334 92 312 96 300 82C296 76 296 70 298 64Z" fill="${HAIR}" ${S}/>
   <circle cx="402" cy="104" r="15" fill="${HAIR}" ${S}/><rect x="384" y="96" width="7" height="18" rx="2" fill="#e25c5c"/>
   <ellipse cx="350" cy="134" rx="9" ry="14" fill="${SKIN}" ${S}/><path d="M352 128q-5 6 0 12" fill="none" stroke="#d29b7d" stroke-width="2"/>
   <path d="M296 104q8-6 18-3" fill="none" stroke="${HAIR}" stroke-width="3.5" stroke-linecap="round"/>
   <path d="M297 117q5-5 11 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><ellipse cx="302" cy="119" rx="3" ry="3.5" fill="${INK}"/>
   <circle cx="314" cy="146" r="7" fill="#f19a8f" opacity=".45"/>
   <rect x="296" y="106" width="24" height="18" rx="5" fill="#bfe3ff" fill-opacity=".6" stroke="${INK}" stroke-width="2.5"/><path d="M320 114L350 120" stroke="#2c3e50" stroke-width="5"/>
  </g>`;
}
/* front-view hand (for the dressing figure), optional glove */
function handFront(x,y,flip,glove){
  const c=glove?'#8fb7f0':SKIN,S=`stroke="${INK}" stroke-width="3" stroke-linejoin="round"`,d=flip?-1:1;
  return`<ellipse cx="${x+d*8}" cy="${y-4}" rx="5" ry="8" fill="${c}" ${S} transform="rotate(${d*-30} ${x+d*8} ${y-4})"/><rect x="${x-11}" y="${y-12}" width="22" height="26" rx="10" fill="${c}" ${S}/><path d="M${x-4} ${y+8}v5M${x+2} ${y+8}v6" stroke="${glove?'#5d86c4':'#d29b7d'}" stroke-width="2"/>`;
}

function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function flashBad(stage){const s=stage.querySelector('svg');if(!s)return;s.classList.remove('bad');void s.getBoundingClientRect();s.classList.add('bad');setTimeout(()=>s.classList.remove('bad'),700);}
function setCap(stage,txt,cls){let c=stage.querySelector('.scap');if(!c){c=document.createElement('div');c.className='scap';stage.appendChild(c);}c.className='scap '+(cls||'');c.innerHTML=txt;}

/* ---------- generic multiple-choice runner (with scene) ---------- */
function quiz(box,qs,tag,title,done,stage){
  let qi=0,answered=false;
  function show(){
    const q=qs[qi];answered=false;
    box.innerHTML=`<span class="steptag">${esc(tag)} · Question ${qi+1} of ${qs.length}</span><h2>${esc(title)}</h2>
      <div class="q">${esc(q.q)}</div><div class="opts">${q.o.map((o,i)=>`<button class="opt" data-o="${i}">${esc(o)}</button>`).join('')}</div><div id="fb"></div>`;
    if(stage){stage.innerHTML=q.scene||'';if(q.cap)setCap(stage,q.cap);}
  }
  box.onclick=e=>{
    const b=e.target.closest('.opt');
    if(b&&!answered){
      const i=+b.dataset.o,q=qs[qi],ok=i===q.a;
      if(stage&&q.pick)q.pick(stage,i,ok);
      if(ok){answered=true;b.classList.add('y');sfx('correct');
        if(stage&&!q.pick){const sv=stage.querySelector('svg');if(sv)sv.classList.add('ok');if(q.okCap)setCap(stage,q.okCap,'good');}
        $('#fb',box).innerHTML=`<div class="fb y">✓ Correct. ${esc(q.e)}</div><div style="margin-top:10px"><button class="gbtn" id="nx">${qi<qs.length-1?'Next question →':'Continue →'}</button></div>`;}
      else{SKERR++;sfx('wrong');b.classList.add('n');b.disabled=true;if(stage&&!q.pick){flashBad(stage);if(q.badCap)setCap(stage,q.badCap,'bad');}
        $('#fb',box).innerHTML=`<div class="fb n">✗ Not quite. ${esc(q.h||'Try again.')}</div>`;}
      return;
    }
    if(e.target.id==='nx'){qi++;if(qi<qs.length)show();else done();}
  };
  show();
}

/* ---------- 1. Safety ---------- */
const PPE_ITEMS=[['Safety goggles',1],['Lab coat, buttoned',1],['Nitrile gloves',1],['Closed-toe shoes',1],['Long hair tied back',1],['Open sandals',0],['Snacks and a drink',0],['Loose, dangling scarf',0]];
function personSVG(){
  const st=`stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
  const bad=(x,y)=>`<g class="xb"><circle cx="${x}" cy="${y}" r="13" fill="#c0392b" stroke="#fff" stroke-width="2.5"/><path d="M${x-5} ${y-5}l10 10M${x+5} ${y-5}l-10 10" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;
  return`<svg class="person scn" viewBox="0 0 320 430" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="392" width="320" height="38" fill="#c9915a"/><path d="M0 392H320" stroke="${INK}" stroke-width="3"/>
  <g class="door"><rect x="236" y="70" width="74" height="322" fill="#dfe6ee" ${st}/><rect class="leaf" x="242" y="76" width="62" height="316" fill="#b9c6d6" ${st}/><rect x="252" y="96" width="42" height="26" rx="4" fill="#1e2740"/><text x="273" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" font-family="ui-monospace,monospace">LAB</text><circle cx="294" cy="240" r="5" fill="${INK}"/></g>
  <g class="who">
   <path class="hairlong" d="M110 92q0-56 42-56t42 56v78q-10 12-20 0v-44h-44v44q-10 12-20 0z" fill="${HAIR}"/>
   <rect x="139" y="126" width="26" height="22" fill="#e9b98f"/>
   <rect x="120" y="252" width="30" height="128" rx="7" fill="#3d5a99" ${st}/><rect x="154" y="252" width="30" height="128" rx="7" fill="#3d5a99" ${st}/>
   <g class="socks"><ellipse cx="133" cy="384" rx="21" ry="9" fill="#fff" ${st}/><ellipse cx="171" cy="384" rx="21" ry="9" fill="#fff" ${st}/></g>
   <path d="M88 192l-8 66" stroke="${SKIN}" stroke-width="18" stroke-linecap="round"/><path d="M216 192l8 66" stroke="${SKIN}" stroke-width="18" stroke-linecap="round"/>
   <path d="M106 150q46-20 92 0l10 108H96z" fill="#f08a5d" ${st}/>
   <path d="M106 152l-18 42M198 152l18 42" stroke="#f08a5d" stroke-width="24" stroke-linecap="round"/>
   <g class="w1 it"><path d="M100 146q52-22 104 0l14 186H86z" fill="#fff" ${st}/><path d="M152 146v186" stroke="${INK}" stroke-width="2"/><path d="M128 146l24 40 24-40" fill="none" stroke="${INK}" stroke-width="2.5"/>
     <circle cx="158" cy="210" r="3.5" fill="${INK}"/><circle cx="158" cy="245" r="3.5" fill="${INK}"/><circle cx="158" cy="280" r="3.5" fill="${INK}"/>
     <path d="M104 150l-21 106M200 150l21 106" stroke="#fff" stroke-width="31" stroke-linecap="round"/><path d="M104 152l-20 104M200 152l20 104" stroke="${INK}" stroke-width="2" stroke-dasharray="0" opacity=".25"/>
     <rect x="104" y="226" width="22" height="16" rx="3" fill="#dce6fb" stroke="${INK}" stroke-width="2"/></g>
   ${handFront(81,268,false,false)}${handFront(223,268,true,false)}
   <g class="w2 it">${handFront(81,268,false,true)}${handFront(223,268,true,true)}<rect x="70" y="246" width="22" height="9" rx="3" fill="#8fb7f0" ${st}/><rect x="212" y="246" width="22" height="9" rx="3" fill="#8fb7f0" ${st}/></g>
   ${face(152,94,38,{})}
   <g class="w4 it"><circle cx="152" cy="40" r="15" fill="${HAIR}" ${st}/><rect x="140" y="50" width="24" height="7" rx="3" fill="#e25c5c" stroke="${INK}" stroke-width="2"/></g>
   <g class="w0 it"><path d="M114 94h76" stroke="#2c3e50" stroke-width="6"/><rect x="124" y="84" width="26" height="22" rx="8" fill="#bfe3ff" fill-opacity=".75" ${st}/><rect x="154" y="84" width="26" height="22" rx="8" fill="#bfe3ff" fill-opacity=".75" ${st}/></g>
   <g class="w3 it"><path d="M112 378q0-14 20-14t22 14v10h-42z" fill="#2b2b3a" ${st}/><path d="M150 378q0-14 20-14t22 14v10h-42z" fill="#2b2b3a" ${st}/></g>
   <g class="w5 it"><ellipse cx="133" cy="384" rx="21" ry="9" fill="${SKIN}" ${st}/><ellipse cx="171" cy="384" rx="21" ry="9" fill="${SKIN}" ${st}/><path d="M116 382h34M154 382h34" stroke="#8a5a2b" stroke-width="5"/>${bad(118,360)}</g>
   <g class="w6 it"><rect x="200" y="262" width="34" height="44" rx="4" fill="#ffd166" ${st} transform="rotate(10 217 284)"/><text x="217" y="290" text-anchor="middle" font-size="10" font-weight="700" fill="${INK}" transform="rotate(10 217 284)">CHIPS</text><rect x="66" y="262" width="22" height="36" rx="5" fill="#e25c5c" ${st}/>${bad(250,256)}</g>
   <g class="w7 it"><path d="M120 140q32 20 64 0l4 14q-36 22-72 0z" fill="#d43f3a" ${st}/><g class="swing"><path d="M164 150l10 96h-16l-8-92z" fill="#d43f3a" ${st}/></g>${bad(190,240)}</g>
  </g>
  <g class="sign pass"><rect x="60" y="14" width="200" height="40" rx="12" fill="#1f8a4c" ${st}/><text x="160" y="41" text-anchor="middle" fill="#fff" font-size="18" font-weight="700" font-family="system-ui,sans-serif">✓ Lab pass granted</text></g>
  <g class="sign stop"><rect x="60" y="14" width="200" height="40" rx="12" fill="#c0392b" ${st}/><text x="160" y="41" text-anchor="middle" fill="#fff" font-size="18" font-weight="700" font-family="system-ui,sans-serif">✋ Not dressed safely</text></g>
  </svg>`;
}
const sceneBase=(inner,bench=true)=>`<svg class="scn" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">${bench?`<rect x="0" y="262" width="400" height="38" fill="#c9915a"/><path d="M0 262H400" stroke="${INK}" stroke-width="3"/>`:''}${inner}</svg>`;
const ST=`stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
const mitten=(x,y,flip)=>`<g transform="translate(${x},${y})${flip?' scale(-1,1)':''}"><path d="M0 0h62a17 17 0 0 1 0 34H0z" fill="${SKIN}" ${ST}/><path d="M34 0q6-18 22-12" fill="none" ${ST}/><rect x="-26" y="2" width="28" height="30" rx="4" fill="#fff" ${ST}/></g>`;
const SAFETY_Q=[
 {q:'Concentrated H₂SO₄ splashes onto your hand. What should you do first?',o:['Wipe it off with a paper towel and continue','Rinse with plenty of running water for at least 15 minutes, then tell your instructor','Neutralize it with 40% NaOH','Cover it with a bandage'],a:1,e:'Lots of running water removes and dilutes the acid fastest. Never neutralize chemicals on skin, because the reaction releases heat.',h:'Think about the fastest way to remove and dilute the acid without starting another reaction.',
  cap:'⚠ Acid splashed on the hand!',okCap:'Under running water for 15 minutes ✓',badCap:'That makes the burn worse',
  scene:sceneBase(`<rect x="240" y="214" width="150" height="48" rx="8" fill="#cfd6dd" ${ST}/><path d="M350 60h-50v46" fill="none" stroke="#8a96a6" stroke-width="14" stroke-linecap="round"/><rect x="335" y="44" width="40" height="22" rx="6" fill="#8a96a6" ${ST}/>
   <g class="stream"><rect x="293" y="112" width="14" height="110" fill="#8ec5ee"/><path d="M300 112v110" stroke="#fff" stroke-width="3" stroke-dasharray="8 10" class="flow"/></g>
   <g class="hand mv">${armHand(110,168,1,1,{burn:true})}</g>
   <g class="later"><rect x="40" y="40" width="130" height="38" rx="12" fill="#fff" ${ST}/><text x="105" y="65" text-anchor="middle" font-size="17" font-weight="700" fill="${INK}" font-family="ui-monospace,monospace">⏱ 15:00</text></g>`)},
 {q:'How should you check the odor in the acrolein test?',o:['Put your nose right over the tube and breathe in','Waft the vapor gently toward your nose with your hand','Taste a tiny drop','Ask a classmate to smell it first'],a:1,e:'Wafting lets you detect the odor from a small, diluted amount of vapor.',h:'Acrolein is toxic and irritating. You want only a tiny, diluted amount of vapor.',
  cap:'How do you check the smell?',okCap:'Wafting: only a little diluted vapor reaches the nose ✓',badCap:'Too much toxic vapor!',
  scene:sceneBase(`<path d="M82 120v120a14 14 0 0 0 28 0V120z" fill="#fff" ${ST}/><path d="M84 190h24v50a12 12 0 0 1-24 0z" fill="#4a2f17"/><path d="M76 120h40" ${ST}/>
   <g class="vap">${[0,1,2].map(i=>`<path class="curl c${i}" d="M${90+i*8} 112q-10-14 0-28t0-28" fill="none" stroke="#b58a3c" stroke-width="4" stroke-linecap="round" opacity=".7"/>`).join('')}</g>
   ${profileHead()}
   <g class="later wave"><g transform="translate(150,116) rotate(49)">${armHand(0,0,-.5,.5,{long:true})}</g></g>
   <text class="pre" x="200" y="60" text-anchor="middle" font-size="40" font-weight="700" fill="#c0392b">?</text>`)},
 {q:'While heating a test tube, where should its mouth point?',o:['Toward your face so you can see inside','Toward your lab partner','Away from yourself and everyone else','It does not matter'],a:2,e:'Hot liquids can "bump" and spurt out suddenly.',h:'What happens if the liquid suddenly boils over?',
  cap:'The tube is pointing at a person!',okCap:'Pointed at the empty wall: a bump hits no one ✓',badCap:'A bump would spray hot liquid on someone',
  scene:sceneBase(`<rect x="0" y="0" width="400" height="34" fill="#e8edf3"/><text x="200" y="23" text-anchor="middle" font-size="14" font-family="ui-monospace,monospace" fill="#5b6680">EMPTY WALL</text>
   ${bust(60,180,24,{goggles:true,bun:true})}<text x="60" y="256" text-anchor="middle" font-size="13" fill="${INK}">you</text>
   ${bust(340,180,24,{goggles:true,style:'short',hair:'#6b4423',skin:'#e0a77e'})}<text x="340" y="256" text-anchor="middle" font-size="13" fill="${INK}">partner</text>
   <rect x="150" y="228" width="100" height="34" rx="6" fill="#cfd6dd" ${ST}/><rect x="158" y="234" width="84" height="22" fill="#8ec5ee" opacity=".7"/>
   <g class="tube3"><path d="M192 110v110a8 8 0 0 0 16 0V110z" fill="#fff" ${ST}/><path d="M194 180h12v40a6 6 0 0 1-12 0z" fill="#2f6fd6"/><rect x="180" y="122" width="40" height="10" rx="4" fill="#c08a52" ${ST}/>
     <g class="spurt">${[0,1,2].map(i=>`<circle cx="${194+i*6}" cy="100" r="4" fill="#2f6fd6"/>`).join('')}</g></g>`)},
 {q:"Where does waste from Millon's test (mercury) and the lead acetate test go?",o:['Down the sink with plenty of water','In the regular trash bin','In the labeled heavy-metal waste container','Back into the reagent bottle'],a:2,e:'Mercury and lead compounds are toxic and persistent; they must be collected for proper disposal.',h:'These are heavy metals. They must never reach drains or regular trash.',
  cap:'Where does this waste go?',okCap:'Collected in the heavy-metal container ✓',badCap:'Heavy metals would pollute the drains or the bin',
  scene:sceneBase(`<rect x="150" y="226" width="100" height="36" rx="6" fill="#cfd6dd" ${ST}/><text x="200" y="250" text-anchor="middle" font-size="12" fill="${INK}" font-family="ui-monospace,monospace">SINK</text>
   <g class="later"><circle cx="200" cy="200" r="16" fill="#c0392b" stroke="#fff" stroke-width="3"/><path d="M193 193l14 14M207 193l-14 14" stroke="#fff" stroke-width="3"/></g>
   <rect x="300" y="150" width="80" height="112" rx="10" fill="#ffd166" ${ST}/><path d="M300 165h80" stroke="${INK}" stroke-width="3"/><text x="340" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="${INK}" font-family="ui-monospace,monospace">HEAVY</text><text x="340" y="211" text-anchor="middle" font-size="11" font-weight="700" fill="${INK}" font-family="ui-monospace,monospace">METAL</text><text x="340" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="${INK}" font-family="ui-monospace,monospace">WASTE</text>
   <g class="beaker mv"><path d="M50 180h60v74a6 6 0 0 1-6 6H56a6 6 0 0 1-6-6z" fill="#fff" ${ST}/><path d="M52 214h56v40a5 5 0 0 1-5 5H57a5 5 0 0 1-5-5z" fill="#9aa1ab"/><text x="80" y="204" text-anchor="middle" font-size="11" fill="${INK}" font-family="ui-monospace,monospace">Hg</text></g>
   <path class="later pourst" d="M312 128q6 10 8 30" stroke="#9aa1ab" stroke-width="6" fill="none" stroke-linecap="round"/>`)},
 {q:'Why are bromine water, chloroform and concentrated acids used in a fume hood?',o:['To keep them cold','To avoid inhaling toxic or corrosive vapors','To make the reactions faster','So the colors are easier to see'],a:1,e:'The fume hood pulls hazardous vapors away from your breathing zone.',h:'Think about what these chemicals release into the air.',
  cap:'Toxic vapor is rising from the flask',okCap:'The hood pulls the vapor up and out ✓',badCap:'The vapor still drifts into your face',
  scene:sceneBase(`<rect x="170" y="0" width="60" height="34" fill="#cfd6dd" ${ST}/><rect x="70" y="30" width="260" height="232" fill="#eef2f6" ${ST}/><g class="fan"><circle cx="200" cy="48" r="13" fill="#fff" ${ST}/><path d="M200 36v24M188 48h24" stroke="${INK}" stroke-width="3"/></g>
   <rect x="74" y="110" width="252" height="56" fill="#bfe3ff" fill-opacity=".45" stroke="${INK}" stroke-width="2"/>
   <path d="M188 200h24v14l18 34a4 4 0 0 1-4 6h-52a4 4 0 0 1-4-6l18-34z" fill="#fff" ${ST}/><path d="M176 236h48l8 14a3 3 0 0 1-3 4h-58a3 3 0 0 1-3-4z" fill="#e5862c"/>
   <g class="fumes">${[0,1,2].map(i=>`<circle class="f f${i}" cx="${192+i*8}" cy="190" r="${7+i}" fill="#e5862c" opacity=".55"/>`).join('')}</g>
   ${bust(368,178,18,{goggles:true,style:'short',hair:'#2a1d16'})}`)},
 {q:'How do you draw a reagent into a graduated pipette?',o:['Suck it up by mouth','Use a pipette bulb or pipette filler','Pour it in from the top','Dip it in and wait for it to fill'],a:1,e:'Never pipette by mouth. Use a bulb or filler every time.',h:'Your mouth should never touch lab equipment.',
  cap:'How does the liquid get into the pipette?',okCap:'Squeeze and release the bulb to draw liquid up ✓',badCap:'Never with your mouth!',
  scene:sceneBase(`<path d="M150 200h100v58a4 4 0 0 1-4 4h-92a4 4 0 0 1-4-4z" fill="#fff" ${ST}/><path d="M152 224h96v34a3 3 0 0 1-3 3h-90a3 3 0 0 1-3-3z" fill="#6aa6dc"/>
   <rect x="193" y="70" width="14" height="180" fill="#fff" ${ST}/><rect class="pl" x="195" y="110" width="10" height="138" fill="#6aa6dc"/>
   ${[0,1,2,3,4,5,6].map(i=>`<path d="M207 ${100+i*20}h8" stroke="${INK}" stroke-width="2"/>`).join('')}
   <ellipse class="bulb" cx="200" cy="54" rx="20" ry="24" fill="#e2574c" ${ST}/>
   <g>${bust(72,96,26,{bun:true,mouth:'o'})}<circle cx="104" cy="70" r="14" fill="#c0392b" stroke="#fff" stroke-width="2.5"/><path d="M98 64l12 12M110 64l-12 12" stroke="#fff" stroke-width="3"/><text x="72" y="190" text-anchor="middle" font-size="12" fill="${INK}" font-weight="700">never by mouth</text></g>`)}
];
function runSafety(box,done,stage){
  const on=new Set();
  stage.innerHTML=personSVG();setCap(stage,'Tap items on the left to dress her for the lab.');
  const sv=stage.querySelector('svg');
  const sync=()=>{sv.setAttribute('class','person scn '+[...on].map(i=>'on'+i).join(' '));};
  function show(fb){
    box.innerHTML=`<span class="steptag">Part 1 of 2</span><h2>Dress for the lab</h2><p class="lead">Select everything she should wear or do before entering the biochemistry lab, then press <b>Enter the lab</b>.</p>
    <div class="ppe">${PPE_ITEMS.map((it,i)=>`<button data-i="${i}" class="${on.has(i)?'on':''}">${on.has(i)?'☑':'☐'} ${esc(it[0])}</button>`).join('')}</div>
    <button class="gbtn" id="enter">Enter the lab</button><div id="fb">${fb||''}</div>`;
  }
  box.onclick=e=>{
    const b=e.target.closest('.ppe button');
    if(b){const i=+b.dataset.i;on.has(i)?on.delete(i):on.add(i);sfx(on.has(i)?(PPE_ITEMS[i][1]?'add':'wrong'):'soft');
      if(i===3&&on.has(3))on.delete(5);if(i===5&&on.has(5))on.delete(3);
      sync();const it=PPE_ITEMS[i];setCap(stage,on.has(i)?(it[1]?`✓ ${esc(it[0])}`:`✗ ${esc(it[0])}: not allowed in the lab`):`Removed: ${esc(it[0])}`,on.has(i)?(it[1]?'good':'bad'):'');show();return;}
    if(e.target.id==='enter'){
      const miss=PPE_ITEMS.filter((it,i)=>it[1]&&!on.has(i)).map(x=>x[0]);
      const bad=PPE_ITEMS.filter((it,i)=>!it[1]&&on.has(i)).map(x=>x[0]);
      if(!miss.length&&!bad.length){sfx('fanfare');sv.classList.add('enter');setCap(stage,'Dressed safely. Walking into the lab…','good');box.querySelector('#enter').disabled=true;
        setTimeout(()=>quiz(box,SAFETY_Q,'Part 2 of 2','Safety situations',done,stage),1700);return;}
      SKERR++;sfx('strike');sv.classList.add('deny');setTimeout(()=>sv.classList.remove('deny'),1600);setCap(stage,'The instructor stops her at the door.','bad');
      show(`<div class="fb n">${miss.length?`<b>Still missing:</b> ${esc(miss.join(', '))}. `:''}${bad.length?`<b>Not allowed in the lab:</b> ${esc(bad.join(', '))}. Open shoes expose your feet to spills, food can be contaminated, and loose items can catch on glassware or dip into chemicals.`:''}</div>`);
    }
  };
  show();
}

/* ---------- 2. Glassware ---------- */
const G_ST='stroke="#4a5a6a" stroke-width="2"';
const GLASS=[
 {n:'Test tube',use:'Holds small amounts of sample and reagent for qualitative tests.',svg:`<svg viewBox="0 0 80 80"><path d="M33 8h14v52a7 7 0 0 1-14 0z" fill="#e8f3fb" ${G_ST}/><path d="M34 40h12v20a6 6 0 0 1-12 0z" fill="#9cc9ee"/><path d="M30 8h20" ${G_ST}/></svg>`},
 {n:'Beaker',use:'Holds, mixes and heats liquids. Its volume marks are only approximate.',svg:`<svg viewBox="0 0 80 80"><path d="M14 12l5 3v51a4 4 0 0 0 4 4h34a4 4 0 0 0 4-4V14" fill="#e8f3fb" ${G_ST}/><path d="M20 44h40v22a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3z" fill="#9cc9ee"/><path d="M24 30h8M24 40h8M24 50h8" ${G_ST}/></svg>`},
 {n:'Erlenmeyer flask',use:'A conical flask for mixing and swirling liquids without spilling.',svg:`<svg viewBox="0 0 80 80"><path d="M32 8h16v20l18 36a4 4 0 0 1-4 6H18a4 4 0 0 1-4-6l18-36z" fill="#e8f3fb" ${G_ST}/><path d="M23 50h34l8 14a3 3 0 0 1-3 5H18a3 3 0 0 1-3-5z" fill="#9cc9ee"/><path d="M29 8h22" ${G_ST}/></svg>`},
 {n:'Graduated cylinder',use:'Measures liquid volumes accurately. Read it at the bottom of the meniscus.',svg:`<svg viewBox="0 0 80 80"><path d="M33 6h14v62H33z" fill="#e8f3fb" ${G_ST}/><path d="M34 34h12v33H34z" fill="#9cc9ee"/><path d="M24 68h32v5H24z" fill="#4a5a6a"/><path d="M40 14h6M42 20h4M40 26h6M42 32h4M40 38h6M42 44h4M40 50h6M42 56h4M40 62h6" stroke="#4a5a6a" stroke-width="1.2"/></svg>`},
 {n:'Dropper (Pasteur pipette)',use:'Transfers small amounts of liquid drop by drop.',svg:`<svg viewBox="0 0 80 80"><ellipse cx="40" cy="16" rx="9" ry="11" fill="#e2574c" stroke="#7a2a22" stroke-width="2"/><path d="M35 26h10v30l-3 14h-4l-3-14z" fill="#e8f3fb" ${G_ST}/><path d="M38 74a2.5 3 0 1 0 4 0l-2-4z" fill="#6aa6dc"/></svg>`},
 {n:'Test-tube holder',use:'Grips a hot test tube near its mouth so your fingers stay safe.',svg:`<svg viewBox="0 0 80 80"><rect x="6" y="35" width="34" height="11" rx="5" fill="#c08a52" stroke="#6b4423" stroke-width="2"/><path d="M40 37h20a8 8 0 0 1 0 16H40" fill="none" stroke="#6b6f75" stroke-width="3"/><path d="M40 45h26" stroke="#6b6f75" stroke-width="2"/><path d="M58 22v44" stroke="#9aa5b0" stroke-width="7" opacity=".5"/></svg>`},
 {n:'Test-tube rack',use:'Holds test tubes upright while you work or while they cool.',svg:`<svg viewBox="0 0 80 80"><path d="M20 12h8v44a4 4 0 0 1-8 0zM36 12h8v44a4 4 0 0 1-8 0zM52 12h8v44a4 4 0 0 1-8 0z" fill="#e8f3fb" stroke="#4a5a6a" stroke-width="1.6"/><rect x="6" y="28" width="68" height="8" fill="#c79a62" stroke="#6b4423" stroke-width="2"/><rect x="6" y="62" width="68" height="8" fill="#c79a62" stroke="#6b4423" stroke-width="2"/><path d="M10 36v26M70 36v26" stroke="#6b4423" stroke-width="3"/></svg>`},
 {n:'Water bath',use:'Heats test tubes evenly and safely at a set temperature, for example boiling.',svg:`<svg viewBox="0 0 80 80"><path d="M28 10h7v40h-7zM45 10h7v40h-7z" fill="#e8f3fb" stroke="#4a5a6a" stroke-width="1.6"/><rect x="8" y="30" width="64" height="40" rx="5" fill="#cfd6dd" fill-opacity=".7" ${G_ST}/><rect x="13" y="36" width="54" height="27" fill="#8ec5ee" fill-opacity=".8"/><circle cx="20" cy="56" r="2" fill="#fff"/><circle cx="60" cy="50" r="2" fill="#fff"/><circle cx="40" cy="58" r="1.6" fill="#fff"/><rect x="56" y="65" width="12" height="3" fill="#e2574c"/></svg>`}
];
function runGlass(box,done,stage){
  const order=shuffle(GLASS.map((g,i)=>i)),layout=shuffle(GLASS.map((g,i)=>i)),ok=[];let qi=0;
  const drawStage=last=>{stage.innerHTML=`<div class="glstage">${last!=null?`<div class="glbig pop">${GLASS[last].svg}<b>${esc(GLASS[last].n)}</b><span>${esc(GLASS[last].use)}</span></div>`:'<div class="glbig"><b>Your lab bench</b><span>Each item you identify is placed on the bench.</span></div>'}
    <div class="glbench">${GLASS.map((g,i)=>`<div class="glslot ${ok.includes(i)?'in':''}">${ok.includes(i)?g.svg:''}</div>`).join('')}</div></div>`;};
  drawStage(null);
  function show(msg){
    const fin=qi>=GLASS.length;
    box.innerHTML=`<span class="steptag">${fin?'All identified':`Item ${qi+1} of ${GLASS.length}`}</span><h2>Glassware & equipment</h2><p class="lead">Tap the item that matches the name.</p>
    ${fin?`<div style="margin-bottom:8px"><button class="gbtn" id="fin">Finish →</button></div>`:`<div class="prompt">Find: ${esc(GLASS[order[qi]].n)}</div>`}
    <div id="fb">${msg||''}</div>
    <div class="gl">${layout.map(i=>`<button class="gi ${ok.includes(i)?'ok':''}" data-g="${i}">${GLASS[i].svg}<span class="gn">${ok.includes(i)?esc(GLASS[i].n):'?'}</span></button>`).join('')}</div>`;
  }
  box.onclick=e=>{
    if(e.target.id==='fin'){done();return;}
    const b=e.target.closest('.gi');if(!b||qi>=GLASS.length)return;
    const i=+b.dataset.g;if(ok.includes(i))return;
    if(i===order[qi]){sfx('correct');ok.push(i);qi++;drawStage(i);show(`<div class="fb y">✓ <b>${esc(GLASS[i].n)}</b>: ${esc(GLASS[i].use)}</div>`);}
    else{SKERR++;sfx('wrong');b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad');
      $('#fb',box).innerHTML=`<div class="fb n">✗ That one is the <b>${esc(GLASS[i].n.toLowerCase())}</b>: ${esc(GLASS[i].use)}</div>`;}
  };
  show();
}

/* ---------- 3. Measuring ---------- */
function cylSVG(t){
  const v=t/10,y=x=>310-x*28;
  let s=`<svg viewBox="0 0 120 340" xmlns="http://www.w3.org/2000/svg" class="cylsvg">`;
  if(t>0){const yv=y(v),ye=y(v+.2);s+=`<path d="M41 312V${ye}Q60 ${2*yv-ye} 79 ${ye}V312Z" fill="#9cc9ee"/>`;}
  for(let i=0;i<=100;i++){const yy=y(i/10),len=i%10===0?16:i%5===0?11:6;
    s+=`<line x1="41" x2="${41+len}" y1="${yy}" y2="${yy}" stroke="#334155" stroke-width="${i%10===0?1.1:.6}"/>`;
    if(i%10===0&&i>0)s+=`<text x="60" y="${yy+3.5}" font-size="10" fill="#1e293b">${i/10}</text>`;}
  s+=`<path d="M40 16V314H80V16" fill="none" stroke="${INK}" stroke-width="2.5"/><path d="M35 16H85" stroke="${INK}" stroke-width="3"/><rect x="18" y="314" width="84" height="14" rx="3" fill="${INK}"/>`;
  return s+'</svg>';
}
function zoomSVG(t,read){
  const v=t/10,lo=v-.6,hi=v+.6,y=x=>240-(x-lo)*200;
  const yv=y(v),ye=y(v+.2);
  let s=`<svg viewBox="0 0 180 240" xmlns="http://www.w3.org/2000/svg" class="zoomsvg">`;
  if(t>0)s+=`<path d="M30 240V${ye}Q90 ${2*yv-ye} 150 ${ye}V240Z" fill="#b5d8f4"/><path d="M30 ${ye}Q90 ${2*yv-ye} 150 ${ye}" fill="none" stroke="#2b7bc0" stroke-width="2.5"/>`;
  for(let i=Math.max(0,Math.ceil(lo*10-1e-6));i<=Math.floor(hi*10+1e-6);i++){
    const yy=y(i/10),len=i%10===0?62:i%5===0?44:26;
    s+=`<line x1="30" x2="${30+len}" y1="${yy}" y2="${yy}" stroke="#1f2933" stroke-width="${i%10===0?2.4:1.3}"/>`;
    if(i%10===0)s+=`<text x="98" y="${yy+6}" font-size="18" font-weight="700" fill="#1f2933">${i/10}</text>`;
  }
  if(read){const ry=y(read.v),c=read.ok?'#1f8a4c':'#c0392b';s+=`<g class="readln"><line x1="8" x2="172" y1="${ry}" y2="${ry}" stroke="${c}" stroke-width="3" stroke-dasharray="7 5"/><rect x="104" y="${ry-26}" width="72" height="22" rx="7" fill="${c}"/><text x="140" y="${ry-10}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${read.v.toFixed(1)} ${read.ok?'✓':'✗'}</text></g>`;}
  s+=`<line x1="30" y1="0" x2="30" y2="240" stroke="${INK}" stroke-width="3"/><line x1="150" y1="0" x2="150" y2="240" stroke="${INK}" stroke-width="3"/>`;
  return s+'</svg>';
}
function eyeScene(){
  const y=x=>270-x*22,v=6.0,yv=y(v),ye=y(v+.25);
  let s=`<svg class="scn eyesc" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
   <path d="M120 70V280H200V70" fill="#fff" ${ST}/><path d="M122 280V${ye}Q160 ${2*yv-ye} 198 ${ye}V280Z" fill="#9cc9ee"/><path d="M122 ${ye}Q160 ${2*yv-ye} 198 ${ye}" fill="none" stroke="#2b7bc0" stroke-width="3"/>
   ${[4,5,6,7,8].map(i=>`<path d="M122 ${y(i)}h22" stroke="${INK}" stroke-width="2"/><text x="148" y="${y(i)+5}" font-size="13" font-family="ui-monospace,monospace">${i}</text>`).join('')}
   <path d="M110 70H210" ${ST}/>
   <g class="eye" style="transform:translateY(${y(9)-150}px)"><path d="M300 150q28-26 56 0q-28 26-56 0z" fill="#fff" ${ST}/><circle cx="328" cy="150" r="10" fill="#3b6fb6"/><circle cx="328" cy="150" r="4" fill="${INK}"/>
   <path class="sight" d="M300 150H120" stroke="#e08a1e" stroke-width="2.5" stroke-dasharray="6 6"/></g></svg>`;
  return s;
}
function runMeasure(box,done,stage){
  const yEye=x=>270-x*22-150;
  const eyePos=[yEye(6.0),yEye(8.4),yEye(3.8),yEye(6.25)],eyeCap=['Eye level with the bottom of the meniscus: reads 6.0 mL ✓','From above, the reading comes out too high','From below, the reading comes out too low','At the edge, it reads where liquid climbs the glass: too high'];
  const qs=[{q:'Where should your eye be when you read the volume in a graduated cylinder?',o:['Level with the bottom of the meniscus','Above the liquid, looking down','Below the liquid, looking up','Level with where the liquid touches the glass'],a:0,e:'Reading at eye level avoids parallax error. For water-based solutions, read the bottom of the curved meniscus.',h:'Looking from above or below makes the reading too high or too low (parallax).',
    scene:eyeScene(),cap:'Move the eye: tap an answer.',pick:(st,i,ok)=>{st.querySelector('.eye').style.transform=`translateY(${eyePos[i]}px)`;setCap(st,eyeCap[i],ok?'good':'bad');if(!ok)flashBad(st);}}];
  [54,77,23].forEach(t=>{
    const v=t/10,vals=[v,v+.2,v-.1,v+1],o=vals.map(x=>x.toFixed(1)+' mL'),idx=shuffle([0,1,2,3]);
    qs.push({q:'This is a magnified view of a 10 mL graduated cylinder (smallest division = 0.1 mL). What volume does it show?',o:idx.map(i=>o[i]),a:idx.indexOf(0),
      scene:`<div class="zoomwrap">${zoomSVG(t)}</div>`,cap:'Magnifier at eye level',
      pick:(st,i,ok)=>{const val=vals[idx[i]];if(val>v+5)return;st.querySelector('.zoomwrap').innerHTML=zoomSVG(t,{v:Math.min(val,v+.55),ok});setCap(st,ok?`The bottom of the meniscus sits on ${v.toFixed(1)} mL ✓`:(idx[i]===1?'That is where the liquid climbs the glass, not the bottom':`${val.toFixed(1)} mL is not where the meniscus bottom sits`),ok?'good':'bad');},
      e:`The bottom of the meniscus sits exactly on ${v.toFixed(1)} mL.`,h:'Read at the bottom of the curve, not where the liquid climbs the glass. Count the 0.1 mL lines up from the nearest numbered line.'});
  });
  quiz(box,qs,'Part 1 of 2','Reading a meniscus',()=>fillTask(box,done,stage),stage);
}
const BOTTLE=`<svg viewBox="0 0 70 110" xmlns="http://www.w3.org/2000/svg"><path d="M24 4h22v20l14 14v64a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6V38l14-14z" fill="#fff" ${ST}/><path d="M12 60h46v42a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5z" fill="#9cc9ee"/><rect x="16" y="66" width="38" height="18" rx="3" fill="#fffdf6" stroke="${INK}" stroke-width="2"/><text x="35" y="79" text-anchor="middle" font-size="9" font-weight="700" fill="${INK}">H₂O</text></svg>`;
const DROPPER=`<svg viewBox="0 0 40 110" xmlns="http://www.w3.org/2000/svg"><ellipse class="dbulb" cx="20" cy="18" rx="12" ry="16" fill="#e2574c" ${ST}/><path d="M14 32h12v50l-4 20h-4l-4-20z" fill="#e8f3fb" ${ST}/><path d="M15 70h10v12l-3 18h-4l-3-18z" fill="#9cc9ee"/></svg>`;
function fillTask(box,done,stage){
  const targets=[37,64,89];let r=0,cur=0,shown=0,anim=0;
  stage.innerHTML=`<div class="fillsc"><div class="cylwrap"><div id="cylv">${cylSVG(0)}</div><div class="pbottle" id="bottle">${BOTTLE}<i class="pstream"></i></div><div class="dropper2" id="drp">${DROPPER}<i class="dd"></i></div></div><div class="zcol"><div id="zv">${zoomSVG(6)}</div><span class="muted">Magnifier at eye level</span></div></div>`;
  setCap(stage,'Pour, then fine-tune with the dropper.');
  const paint=v=>{$('#cylv',stage).innerHTML=cylSVG(v);$('#zv',stage).innerHTML=zoomSVG(Math.min(94,Math.max(6,Math.round(v))));};
  function tween(to){cancelAnimationFrame(anim);const from=shown,t0=performance.now(),D=Math.min(900,250+Math.abs(to-from)*60);
    const f=n=>{const p=Math.min(1,(n-t0)/D);shown=from+(to-from)*(1-Math.pow(1-p,2));paint(shown);if(p<1)anim=requestAnimationFrame(f);else{shown=to;paint(to);}};anim=requestAnimationFrame(f);}
  function act(kind){const el=$(kind==='pour'?'#bottle':'#drp',stage);el.classList.remove('go','suck');void el.offsetWidth;el.classList.add(kind==='suck'?'suck':'go');setTimeout(()=>el.classList.remove('go','suck'),1100);}
  function show(msg){
    box.innerHTML=`<span class="steptag">Part 2 of 2 · Round ${r+1} of ${targets.length}</span><h2>Measure exactly ${(targets[r]/10).toFixed(1)} mL</h2>
    <p class="lead">Pour to get close, then use the dropper for the last few tenths. Read the bottom of the meniscus in the magnifier on the right.</p>
    <div class="ctl" style="justify-content:flex-start"><button class="gbtn ghost" data-d="10">🫗 Pour +1 mL</button><button class="gbtn ghost" data-d="5">🫗 Pour slowly +0.5 mL</button><button class="gbtn ghost" data-d="1">💧 Dropper +0.1 mL</button><button class="gbtn ghost" data-d="-1">↩ Remove −0.1 mL</button></div>
    <button class="gbtn" id="chk">Check volume</button><div id="fb">${msg||''}</div>`;
  }
  box.onclick=e=>{
    const d=e.target.closest('[data-d]');
    if(d){const dv=+d.dataset.d;const nv=Math.max(0,Math.min(100,cur+dv));if(nv===cur)return;cur=nv;sfx(dv>=5?'pour':dv>0?'drop':'tilt');act(dv>=5?'pour':dv>0?'drop':'suck');tween(cur);setCap(stage,dv>=5?'Pouring…':dv>0?'One drop at a time…':'Drawing a little back out…');return;}
    if(e.target.id==='chk'){
      if(cur===targets[r]){r++;sfx('correct');
        if(r>=targets.length){setCap(stage,'All three volumes measured exactly ✓','good');done();return;}
        setCap(stage,`Exactly ${(targets[r-1]/10).toFixed(1)} mL ✓ Emptying for the next round…`,'good');cur=0;setTimeout(()=>tween(0),600);
        show(`<div class="fb y">✓ Exactly right! The cylinder is emptied for the next target.</div>`);}
      else{SKERR++;sfx('wrong');flashBad(stage);setCap(stage,cur>targets[r]?'Too much liquid':'Not enough liquid','bad');show(`<div class="fb n">✗ Not quite. You have ${cur>targets[r]?'too much':'too little'} liquid. Check the bottom of the meniscus in the magnifier.</div>`);}
    }
  };
  show();
}

/* ---------- 4. Handling & heating ---------- */
const HEAT_ORDER=['Check that the water bath is already boiling','Grip the test tube near its mouth with a test-tube holder','Point the mouth of the tube away from yourself and others','Lower the tube into the water bath and start timing','Lift the tube out with the holder and place it in the rack to cool'];
const LAYER_ORDER=['Put the sample and first reagent in the tube and mix','Tilt the test tube to about 45°','Let the conc. acid run slowly down the inner wall from a dropper','Set the tube upright gently. Do not shake it','Look for a colored ring at the junction of the two layers'];
const HEAT_CAP=['The water bath is boiling, ready to use.','Holder clamped near the mouth, so your fingers stay away from the heat.','Mouth pointed at the empty wall, away from everyone.','Tube in the bath. Timing has started ⏱','Back in the rack to cool safely ✓'];
const LAYER_CAP=['Sample and reagent mixed in the tube.','Tube tilted to about 45°.','Acid running down the wall forms a dense layer underneath.','Upright again, gently. The two layers stay separate.','A colored ring appears where the layers meet ✓'];
function heatScene(){
  return sceneBase(`${bust(48,100,24,{goggles:true,bun:true})}<text x="48" y="172" text-anchor="middle" font-size="12" fill="${INK}">you</text>
   <g transform="translate(300,180)"><rect x="0" y="40" width="86" height="12" fill="#c79a62" ${ST}/><rect x="0" y="70" width="86" height="12" fill="#c79a62" ${ST}/><path d="M6 52v30M80 52v30" stroke="${INK}" stroke-width="3"/><text x="43" y="-6" text-anchor="middle" font-size="12" fill="${INK}">rack</text></g>
   <rect x="110" y="190" width="160" height="72" rx="8" fill="#cfd6dd" fill-opacity=".6" ${ST}/><rect x="118" y="198" width="144" height="56" fill="#8ec5ee" fill-opacity=".6"/>
   <g class="boil">${[0,1,2,3].map(i=>`<circle class="bb b${i}" cx="${132+i*34}" cy="248" r="4" fill="#fff"/>`).join('')}${[0,1].map(i=>`<path class="steam s${i}" d="M${150+i*70} 186q-8-12 0-24t0-24" fill="none" stroke="#9aa9b8" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>
   <g class="htube"><path d="M182 40v104a8 8 0 0 0 16 0V40z" fill="#fff" ${ST}/><path d="M184 110h12v34a6 6 0 0 1-12 0z" fill="#2f6fd6"/><path d="M176 40h28" ${ST}/>
     <g class="holder"><rect x="196" y="50" width="70" height="11" rx="5" fill="#c08a52" ${ST}/><path d="M178 48h24v16h-24z" fill="none" stroke="#6b6f75" stroke-width="3"/></g></g>
   <g class="away"><path d="M250 30h70" stroke="#1f8a4c" stroke-width="4" marker-end="url(#ah)"/><text x="285" y="22" text-anchor="middle" font-size="12" fill="#1f8a4c" font-weight="700">away</text></g>
   <defs><marker id="ah" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#1f8a4c"/></marker></defs>
   <g class="timer"><rect x="290" y="110" width="96" height="34" rx="10" fill="#fff" ${ST}/><text class="tt" x="338" y="133" text-anchor="middle" font-size="16" font-weight="700" font-family="ui-monospace,monospace" fill="${INK}">⏱ 0:00</text></g>`);
}
function layerScene(){
  return sceneBase(`<g class="ltube"><path d="M184 50v150a16 16 0 0 0 32 0V50z" fill="#fff" ${ST}/>
     <g clip-path="url(#ltc)"><rect class="lsamp" x="186" y="130" width="28" height="90" fill="#efe3b4"/><rect class="lacid" x="186" y="214" width="28" height="0" fill="#e4e8ee"/><rect class="lring" x="186" y="176" width="28" height="8" fill="#7a3e9d"/></g>
     <path d="M178 50h44" ${ST}/></g>
   <defs><clipPath id="ltc"><path d="M186 52v148a14 14 0 0 0 28 0V52z"/></clipPath></defs>
   <g class="ldrop"><ellipse cx="338" cy="26" rx="10" ry="13" fill="#e2574c" ${ST}/><path d="M333 38h10v26l-3 12h-4l-3-12z" fill="#fff" ${ST}/><path class="lstream" d="M334 80L318 100L222 196" stroke="#aab6c4" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="10 8"/></g>
   <g class="lglow"><circle cx="200" cy="180" r="34" fill="none" stroke="#7a3e9d" stroke-width="3" stroke-dasharray="6 6"/><text x="270" y="186" font-size="14" font-weight="700" fill="#7a3e9d">ring!</text></g>`);
}
function orderTask(box,items,tag,title,lead,next,stage,scene,caps){
  const sh=shuffle(items.map((x,i)=>i)),got=[];
  stage.innerHTML=scene;setCap(stage,'Tap the steps in order to act them out.');
  const sv=stage.querySelector('svg');let tint=0;
  const apply=()=>{sv.setAttribute('class','scn '+got.map((g,i)=>'k'+(i+1)).join(' '));
    if(got.length===4&&sv.querySelector('.tt')){let s=0;clearInterval(tint);tint=setInterval(()=>{s+=15;const t=sv.querySelector('.tt');if(!t||s>180){clearInterval(tint);return;}t.textContent=`⏱ ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;},120);}};
  function show(msg){
    box.innerHTML=`<span class="steptag">${esc(tag)}</span><h2>${esc(title)}</h2><p class="lead">${lead}</p>
    <ol class="olist">${got.map(i=>`<li>${esc(items[i])}</li>`).join('')}</ol>
    <div class="ord">${sh.filter(i=>!got.includes(i)).map(i=>`<button data-k="${i}">${esc(items[i])}</button>`).join('')}</div><div id="fb">${msg||''}</div>`;
  }
  box.onclick=e=>{
    if(e.target.id==='nx'){clearInterval(tint);next();return;}
    const b=e.target.closest('[data-k]');if(!b)return;
    const i=+b.dataset.k;
    if(i===got.length){got.push(i);apply();sfx(got.length===items.length?'good':'add');setCap(stage,caps[i],got.length===items.length?'good':'');
      show(got.length===items.length?`<div class="fb y">✓ Correct order!</div><div style="margin-top:10px"><button class="gbtn" id="nx">Continue →</button></div>`:'');}
    else{SKERR++;sfx('wrong');flashBad(stage);b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad');
      $('#fb',box).innerHTML=`<div class="fb n">✗ Not that one yet. What has to happen before it?</div>`;}
  };
  show();
}
function dropSVG(n){
  const h=Math.min(60,6+n*3.2);
  return `<svg viewBox="0 0 140 240" xmlns="http://www.w3.org/2000/svg">
  <ellipse class="dbulb" cx="70" cy="28" rx="15" ry="20" fill="#e2574c" ${ST}/>
  <path d="M62 46h16v34l-5 12h-6l-5-12z" fill="#e8f3fb" ${ST}/>
  <path d="M52 120V218a18 18 0 0 0 36 0V120" fill="#e8f3fb" ${ST}/>
  <path d="M53.5 ${236-h}h33v${h-18}a16.5 16.5 0 0 1-33 0z" fill="#9cc9ee"/><path d="M46 120h48" ${ST}/></svg>`;
}
function dropsTask(box,done,stage){
  const targets=[5,8];let r=0,n=0;
  const paint=()=>{stage.innerHTML=`<div class="dropbox" id="db">${dropSVG(n)}</div>`;setCap(stage,'Count each drop in your head.');};
  function show(msg){
    box.innerHTML=`<span class="steptag">Part 3 of 3 · Round ${r+1} of ${targets.length}</span><h2>Add exactly ${targets[r]} drops</h2>
    <p class="lead">Many tests call for a set number of drops. Squeeze the dropper one drop at a time and count in your head. There's no counter, just like in a real lab. Press <b>Done</b> when you have added ${targets[r]}.</p>
    <div class="ctl" style="justify-content:flex-start"><button class="gbtn ghost" id="sq">💧 Squeeze one drop</button><button class="gbtn" id="dn">Done</button></div><div id="fb">${msg||''}</div>`;
  }
  box.onclick=e=>{
    if(e.target.closest('#sq')){n++;sfx('drop');const db=$('#db',stage);db.innerHTML=dropSVG(n);db.classList.remove('sqz');void db.offsetWidth;db.classList.add('sqz');const d=document.createElement('i');d.className='drop';db.appendChild(d);setTimeout(()=>d.remove(),650);return;}
    if(e.target.id==='dn'){
      if(n===targets[r]){sfx('correct');r++;n=0;if(r>=targets.length){setCap(stage,'Perfect drop control ✓','good');done();return;}paint();setCap(stage,`Exactly ${targets[r-1]} drops ✓ Fresh tube ready.`,'good');show(`<div class="fb y">✓ Exactly ${targets[r-1]} drops. Well counted!</div>`);}
      else{SKERR++;sfx('wrong');const was=n;n=0;paint();flashBad(stage);setCap(stage,`${was} drops went in, not ${targets[r]}. Tube emptied.`,'bad');show(`<div class="fb n">✗ You added ${was} drop${was===1?'':'s'}, not ${targets[r]}. The tube has been emptied. Try again.</div>`);}
    }
  };
  paint();show();
}
function runHandle(box,done,stage){
  orderTask(box,HEAT_ORDER,'Part 1 of 3','Heating a test tube in a water bath','Tap the steps in the correct order and watch them happen.',
    ()=>orderTask(box,LAYER_ORDER,'Part 2 of 3','Layering a concentrated acid (Molisch & Hopkins-Cole)','Tap the steps in the correct order. A clean layer is what makes the colored ring visible.',
      ()=>dropsTask(box,done,stage),stage,layerScene(),LAYER_CAP),stage,heatScene(),HEAT_CAP);
}
