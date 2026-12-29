(()=>{
  const box=document.getElementById('icey');
  if(!box?.showModal)return;
  const like=box.querySelector('.mi-like');
  if(like){
    const key='miside.like.v1',endpoint=like.dataset.api+'/api/likes/miside';
    const count=like.querySelector('output');
    const cn=/^zh/i.test(document.documentElement.lang);
    const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
    let busy=false,queued=false;
    count.textContent='…';
    function mark(){
      like.disabled=true;
      like.setAttribute('aria-pressed','true');
      like.children[0].textContent='♥';
      like.children[1].textContent=read(key+'.sent')===read(key)?like.dataset.thanks:(cn?'等待同步':'↻ …');
    }
    async function sync(){
      if(busy){queued=true;return}
      const id=read(key);
      const pending=id&&read(key+'.sent')!==id;
      if(!pending&&(!box.open||document.hidden))return;
      busy=true;
      try{
        if(id)mark();
        const stage=box.querySelector('.ice-track').getAttribute('aria-valuenow');
        const res=await fetch(pending?endpoint+'?stage='+stage:endpoint,{method:pending?'POST':'GET',body:pending?id:undefined,cache:'no-store',signal:AbortSignal.timeout(10000),keepalive:true});
        if(!res.ok)throw Error();
        const data=await res.json();
        if(!Number.isSafeInteger(data.count)||data.count<0)throw Error();
        if(pending){localStorage.setItem(key+'.sent',id);mark()}
        count.textContent=data.count.toLocaleString();
      }catch{count.textContent=cn?'暂不可用':'—'}finally{
        busy=false;
        if(queued){queued=false;sync()}
      }
    }
    like.onclick=async()=>{
      const save=()=>{
        if(!localStorage.getItem(key))localStorage.setItem(key,crypto.randomUUID());
        mark();
      };
      try{
        if(navigator.locks)await navigator.locks.request(key,save);else save();
        sync();
      }catch{like.children[1].textContent='⚠ localStorage'}
    };
    window.addEventListener('storage',e=>{if(e.key===key+'.sent'&&e.newValue){mark();sync()}});
    window.addEventListener('online',sync);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
    setInterval(()=>{if(box.open&&!document.hidden)sync()},30000);
    new MutationObserver(sync).observe(box,{attributes:true,attributeFilter:['open']});
    if(read(key)){mark();sync()}
  }
  for(const strip of box.querySelectorAll('.mi-shots div')){

    const [back,forward]=strip.parentElement.querySelectorAll('button');
    const sync=()=>{
      back.disabled=strip.scrollLeft<1;
      forward.disabled=strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-1;
    };
    for(const button of [back,forward])button.onclick=()=>{
      const step=strip.children[1].offsetLeft-strip.children[0].offsetLeft;
      strip.scrollBy({left:step*Number(button.dataset.step),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    };
    strip.addEventListener('scroll',sync);
    new ResizeObserver(sync).observe(strip);
  }
  const shots=[...box.querySelectorAll('.mi-shots a')];
  if(shots.length){
    const viewer=document.createElement('dialog');
    viewer.className='mi-view';
    viewer.innerHTML='<img alt=""><div><button type="button">‹</button><span aria-live="polite"></span><button type="button">›</button><button type="button">×</button></div>';
    document.body.append(viewer);
    const [prev,next,exit]=viewer.querySelectorAll('button');
    exit.setAttribute('aria-label',box.querySelector('.dismiss').getAttribute('aria-label'));
    const photo=viewer.querySelector('img');
    let index=0,start;
    function show(i){
      index=(i+shots.length)%shots.length;
      photo.src=shots[index].href;
      photo.alt=shots[index].textContent;
      viewer.querySelector('span').textContent=photo.alt+'　'+(index+1)+' / '+shots.length;
      if(!viewer.open)viewer.showModal();
    }
    shots.forEach((link,i)=>link.onclick=e=>{if(!e.ctrlKey&&!e.metaKey){e.preventDefault();show(i)}});
    prev.onclick=()=>show(index-1);
    next.onclick=()=>show(index+1);
    exit.onclick=()=>viewer.close();
    viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
    viewer.onkeydown=e=>{
      if(e.key==='ArrowLeft')prev.click();
      if(e.key==='ArrowRight')next.click();
    };
    photo.ontouchstart=e=>{start=e.touches.length===1?e.touches[0].clientX:null};
    photo.ontouchend=e=>{
      const dx=e.changedTouches[0].clientX-start;
      if(start!==null&&Math.abs(dx)>45)show(index+(dx<0?1:-1));
    };
  }
  const light=box.querySelector('.mi-light');
  if(light){
    const off=light.textContent;
    light.onclick=()=>{
      const dark=box.classList.toggle('lights-out');
      light.setAttribute('aria-pressed',String(dark));
      light.textContent=dark?'☀ '+light.dataset.light:off;
    };
  }
  function countProgress(){
    const fill=box.querySelector('.ice-track span');
    const label=box.querySelector('.mi-head b');
    if(!fill||!label)return;
    const charge=fill.getAnimations().find(a=>a.animationName==='mi-charge');
    const target=Number(fill.parentElement.getAttribute('aria-valuenow'));
    function tick(){
      if(!charge||charge.playState!=='running'||!box.open){
        label.textContent=target+'%';
        return;
      }
      // Follow the actual fill, including its easing and rounded end caps.
      const distance=parseFloat(getComputedStyle(fill).width)-20;
      const ratio=distance/Math.max(1,fill.parentElement.clientWidth-20);
      label.textContent=Math.max(0,Math.min(target,Math.floor(100*ratio)))+'%';
      requestAnimationFrame(tick);
    }
    tick();
  }
  function open(){
    if(!document.querySelector('dialog[open]')){
      box.showModal();
      countProgress();
    }
    if(box.open&&location.hash==='#icey')history.replaceState(history.state,'',location.pathname+location.search);
  }
  box.addEventListener('click',event=>{
    if(event.target.closest('.dismiss,[data-ice-close]'))box.close();
    if(event.target===box){
      const r=box.getBoundingClientRect();
      if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)box.close();
    }
  });
  window.addEventListener('hashchange',()=>{if(location.hash==='#icey')open();else box.close()});
  const internal=document.referrer&&new URL(document.referrer).origin===location.origin;
  const navigation=performance.getEntriesByType('navigation')[0]?.type;
  const initial=location.hash==='#icey'||(!location.hash&&(navigation==='reload'||(!internal&&navigation!=='back_forward')));
  if(initial||(!location.hash&&document.body.matches('.pg,.fu-page')))open();
})();
