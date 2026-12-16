/* ===== Phones & tablets: run in landscape ===== */
const Orient=(()=>{
  const touch=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<=1100;
  const native=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
  let tried=false;
  async function lock(){
    if(!touch||native)return;
    try{
      const de=document.documentElement,installed=matchMedia('(display-mode: fullscreen),(display-mode: standalone)').matches;
      if(!installed&&!document.fullscreenElement&&de.requestFullscreen)await de.requestFullscreen({navigationUI:'hide'});
      if(screen.orientation&&screen.orientation.lock)await screen.orientation.lock('landscape');
    }catch(e){}
  }
  function init(){
    if(!touch)return;
    document.documentElement.classList.add('touchdev');
    const m=document.createElement('div');m.className='rotmsg';
    m.innerHTML=`<div class="rotbox"><div class="rotph"><div></div></div><b>Turn your device sideways</b><span>SimKimika's lab is made for landscape.</span>${native?'':'<button class="gbtn" id="rotgo">↻ Switch to landscape</button>'}</div>`;
    document.body.appendChild(m);
    const b=m.querySelector('#rotgo');if(b)b.onclick=e=>{e.stopPropagation();lock();};
    document.addEventListener('click',()=>{if(!tried){tried=true;lock();}},{capture:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  return{lock,touch};
})();

/* Offline support when served from the web (GitHub Pages / installed app) */
if('serviceWorker' in navigator&&window.isSecureContext&&location.protocol!=='file:'){
  addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
}
