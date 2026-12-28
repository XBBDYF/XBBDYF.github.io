(()=>{
  const box=document.getElementById('icey');
  if(!box?.showModal)return;
  const like=box.querySelector('.mi-like');
  if(like){
    const key='miside.like.v1',endpoint=like.dataset.api+'/api/likes/miside';
    const count=like.querySelector('output');
    let busy=false;
    function mark(){
      like.disabled=true;
      like.setAttribute('aria-pressed','true');
      like.children[0].textContent='♥';
      like.children[1].textContent=like.dataset.thanks;
    }
    async function sync(){
      if(busy||!box.open)return;
      busy=true;
      try{
        const id=localStorage.getItem(key);
        if(id)mark();
        const pending=id&&localStorage.getItem(key+'.sent')!==id;
        const res=await fetch(endpoint,pending?{method:'POST',body:id}:{cache:'no-store'});
        if(!res.ok)return;
        const data=await res.json();
        if(!Number.isSafeInteger(data.count))return;
        if(pending)localStorage.setItem(key+'.sent',id);
        count.textContent=data.count.toLocaleString();
      }catch{}finally{busy=false}
    }
    like.onclick=async()=>{
      const save=()=>{
        if(!localStorage.getItem(key))localStorage.setItem(key,crypto.randomUUID());
        mark();
      };
      try{
        if(navigator.locks)await navigator.locks.request(key,save);else save();
        if(busy)setTimeout(sync,800);else sync();
      }catch{like.children[1].textContent='⚠ localStorage'}
    };
    window.addEventListener('storage',e=>{if(e.key===key&&e.newValue)mark()});
    window.addEventListener('online',sync);
    new MutationObserver(sync).observe(box,{attributes:true,attributeFilter:['open']});
    try{if(localStorage.getItem(key))mark()}catch{}
  }
  const strip=box.querySelector('.mi-hardware div');
  if(strip){
    const [back,forward]=box.querySelectorAll('.mi-hardware button');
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
  function open(){
    if(!document.querySelector('dialog[open]'))box.showModal();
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
