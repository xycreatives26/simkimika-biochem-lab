/* ===== 8-bit music + sound effects (synthesized with Web Audio: no audio files, works offline) ===== */
const Sound=(()=>{
  let ctx=null,mus=null,fx=null,pulse=null,noise=null,theme=null,want=null,timer=0,step=0,next=0,fxCount=0;
  const st={music:true,sfx:true};
  try{const s=JSON.parse(localStorage.getItem('simkimika.sound')||'{}');Object.assign(st,s);}catch(e){}
  const save=()=>{try{localStorage.setItem('simkimika.sound',JSON.stringify(st));}catch(e){}};
  const hz=m=>440*Math.pow(2,(m-69)/12);
  function init(){
    if(ctx)return ctx.state==='suspended'?ctx.resume():null;
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
    ctx=new AC();mus=ctx.createGain();mus.gain.value=.055;mus.connect(ctx.destination);fx=ctx.createGain();fx.gain.value=.16;fx.connect(ctx.destination);
    const N=32,re=new Float32Array(N),im=new Float32Array(N),d=.25;for(let n=1;n<N;n++){re[n]=(2/(n*Math.PI))*Math.sin(n*Math.PI*d);}
    pulse=ctx.createPeriodicWave(re,im);
    noise=ctx.createBuffer(1,ctx.sampleRate*.5,ctx.sampleRate);const ch=noise.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1;
    if(want)play(want);
  }
  function tone(out,type,f,t,dur,g,f2){
    const o=ctx.createOscillator(),a=ctx.createGain();
    if(type==='pulse')o.setPeriodicWave(pulse);else o.type=type;
    o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
    a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.005);a.gain.setValueAtTime(g,t+Math.max(.01,dur-.03));a.gain.linearRampToValueAtTime(0,t+dur);
    o.connect(a);a.connect(out);o.start(t);o.stop(t+dur+.02);
  }
  function hiss(out,t,dur,g,hp){
    const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),a=ctx.createGain();s.buffer=noise;f.type='highpass';f.frequency.value=hp||6000;
    a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(a);a.connect(out);s.start(t);s.stop(t+dur+.02);
  }
  /* ---- two looping themes ---- */
  function buildA(){ /* "Lab Quest": upbeat, C major, for menus and the map */
    const mel=[[72,0,76,0,79,0,76,74],[74,0,71,0,67,0,71,74],[72,0,69,0,72,76,0,74],[72,0,69,0,65,0,67,69],[72,74,76,0,79,0,81,79],[79,0,74,0,71,0,74,0],[77,0,76,0,74,0,72,0],[74,0,71,0,67,0,0,0]];
    const roots=[48,43,45,41,48,43,41,43],lead=[],bass=[],arp=[],hat=[];
    mel.forEach((bar,b)=>{bar.forEach((m,i)=>{if(m)lead.push([b*8+i,m,1]);});
      const r=roots[b];[0,2,4,6].forEach((i,k)=>bass.push([b*8+i,k%2?r+12:r,1]));
      const third=[45,41].includes(r)&&r===45?3:4;[0,1,2,3,4,5,6,7].forEach(i=>arp.push([b*8+i,r+24+[0,third,7,12][i%4],1]));
      [2,6].forEach(i=>hat.push(b*8+i));});
    return{bpm:132,len:64,lead,bass,arp,hat,arpG:.18};
  }
  function buildB(){ /* "Bench Focus": calm, A minor, for the lab, lessons and skills */
    const ch=[[57,60,64],[53,57,60],[48,52,55],[55,59,62],[57,60,64],[53,57,60],[55,59,62],[52,56,59]];
    const roots=[45,41,48,43,45,41,43,40],lead=[[0,76,3],[4,74,2],[6,72,2],[8,72,4],[12,69,4],[16,67,3],[20,72,2],[22,74,2],[24,74,6],[30,71,2],[32,76,3],[36,79,2],[38,77,2],[40,76,4],[44,72,4],[48,74,4],[52,71,2],[54,72,2],[56,71,6],[62,68,2]];
    const bass=[],arp=[],hat=[];
    ch.forEach((c,b)=>{bass.push([b*8,roots[b],4]);bass.push([b*8+4,roots[b]+7,4]);[0,1,2,1,0,1,2,1].forEach((k,i)=>arp.push([b*8+i,c[k]+(i>=4&&k===2?12:0),1]));hat.push(b*8+4);});
    return{bpm:96,len:64,lead,bass,arp,hat,arpG:.22};
  }
  const THEMES={A:buildA(),B:buildB()};
  function index(T){const m={};const add=(k,e)=>{(m[e[0]]=m[e[0]]||{})[k]=(m[e[0]][k]||[]).concat([e]);};T.lead.forEach(e=>add('lead',e));T.bass.forEach(e=>add('bass',e));T.arp.forEach(e=>add('arp',e));T.hat.forEach(s=>add('hat',[s]));T.ix=m;}
  Object.values(THEMES).forEach(index);
  function tick(){
    if(!ctx||!theme)return;const T=THEMES[theme],sp=60/T.bpm/2;
    while(next<ctx.currentTime+.15){
      const ev=T.ix[step]||{};
      (ev.lead||[]).forEach(([,m,l])=>tone(mus,'pulse',hz(m),next,sp*l*.92,.55));
      (ev.bass||[]).forEach(([,m,l])=>tone(mus,'triangle',hz(m),next,sp*l*.95,.9));
      (ev.arp||[]).forEach(([,m])=>tone(mus,'square',hz(m),next,sp*.5,T.arpG));
      (ev.hat||[]).forEach(()=>hiss(mus,next,.04,.35));
      next+=sp;step=(step+1)%T.len;
    }
  }
  function play(name){
    want=name;if(!ctx||!st.music||document.hidden)return;
    if(theme===name&&timer)return;
    stop();theme=name;step=0;next=ctx.currentTime+.08;timer=setInterval(tick,25);
  }
  function stop(){clearInterval(timer);timer=0;theme=null;}
  /* ---- sound effects ---- */
  const FX={
    click:t=>tone(fx,'square',1200,t,.035,.25),
    add:t=>{tone(fx,'pulse',660,t,.06,.5);tone(fx,'pulse',990,t+.06,.07,.5);},
    drop:t=>tone(fx,'sine',1400,t,.12,.7,380),
    pour:t=>{hiss(fx,t,.45,.35,1800);tone(fx,'triangle',300,t,.4,.3,520);},
    heat:t=>{for(let i=0;i<7;i++)tone(fx,'sine',500+Math.random()*700,t+i*.09,.05,.45,1400);},
    shake:t=>{hiss(fx,t,.12,.5,3000);hiss(fx,t+.15,.12,.5,3000);},
    tilt:t=>tone(fx,'triangle',300,t,.22,.5,620),
    whoosh:t=>hiss(fx,t,.3,.4,1200),
    soft:t=>tone(fx,'triangle',520,t,.12,.4),
    page:t=>{tone(fx,'square',880,t,.04,.2);tone(fx,'square',1320,t+.05,.05,.2);},
    good:t=>[72,76,79].forEach((m,i)=>tone(fx,'pulse',hz(m),t+i*.07,.08,.5)),
    correct:t=>{tone(fx,'pulse',hz(76),t,.08,.5);tone(fx,'pulse',hz(83),t+.08,.14,.5);},
    wrong:t=>{tone(fx,'square',196,t,.1,.35);tone(fx,'square',147,t+.11,.18,.35);},
    ruin:t=>tone(fx,'sawtooth',320,t,.45,.4,70),
    strike:t=>{[0,1,2].forEach(i=>{tone(fx,'square',880,t+i*.22,.1,.35);tone(fx,'square',660,t+i*.22+.11,.1,.35);});},
    fail:t=>[67,64,60,55].forEach((m,i)=>tone(fx,'pulse',hz(m),t+i*.16,.15,.5)),
    fanfare:t=>{[60,64,67,72].forEach((m,i)=>tone(fx,'pulse',hz(m),t+i*.09,.1,.5));[72,76,79].forEach(m=>tone(fx,'square',hz(m),t+.4,.45,.18));},
    unlock:t=>[79,83,86,91].forEach((m,i)=>tone(fx,'triangle',hz(m),t+i*.06,.08,.5))
  };
  function sfx(name){fxCount++;if(!ctx||!st.sfx||!FX[name])return;try{FX[name](ctx.currentTime+.01);}catch(e){}}
  /* ---- on/off buttons ---- */
  function ui(){
    const top=document.querySelector('.top');let box=document.querySelector('.sndctl');
    if(box&&box.parentElement!==(top||document.body))box.remove(),box=null;
    if(!box){box=document.createElement('div');box.className='sndctl'+(top?'':' floating');(top||document.body).appendChild(box);}
    box.innerHTML=`<button class="sndb ${st.music?'':'off'}" data-snd="music" title="Music ${st.music?'on':'off'}" aria-label="Music ${st.music?'on':'off'}">🎵</button><button class="sndb ${st.sfx?'':'off'}" data-snd="sfx" title="Sound effects ${st.sfx?'on':'off'}" aria-label="Sound effects ${st.sfx?'on':'off'}">🔊</button>`;
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-snd]');
    if(b){e.stopPropagation();init();const k=b.dataset.snd;st[k]=!st[k];save();if(k==='music'){if(st.music)play(want||'A');else stop();}if(k==='sfx'&&st.sfx)sfx('correct');ui();return;}
    if(e.target.closest('button,a,.lvl,select')){const c=fxCount;setTimeout(()=>{if(fxCount===c)sfx('click');},0);}
  },true);
  ['pointerdown','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,init,{passive:true}));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else if(want)play(want);});
  return{play,stop,sfx,ui,init,st,dbg:()=>({theme,state:ctx&&ctx.state,fx:fxCount,t:ctx&&ctx.currentTime})};
})();
const sfx=n=>Sound.sfx(n);
