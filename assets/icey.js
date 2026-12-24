(()=>{
  const box=document.getElementById('icey');
  if(!box?.showModal)return;
  const motion=matchMedia('(prefers-reduced-motion: no-preference)');
  const current=box.querySelector('.ice-node[aria-current]');
  const fill=box.querySelector('.ice-track span');
  let frame;
  function charge(){
    const start=performance.now(),goal=Number(current.dataset.step);
    const layers=fill.getAnimations({subtree:true}).filter(a=>a.animationName==='ice-flow');
    function tick(now){
      const t=Math.min(1,Math.max(0,(now-start)/910));
      if(t===1||!box.open||!motion.matches){
        fill.style.removeProperty('--progress');
        delete current.dataset.readout;
        layers.forEach(a=>a.playbackRate=1);
        return;
      }
      const value=4+(goal-4)*Math.pow(t,1.65);
      fill.style.setProperty('--progress',value+'%');
      current.dataset.readout=Math.floor(value)+'%';
      layers.forEach(a=>a.playbackRate=.12+1.6*t*t);
      frame=requestAnimationFrame(tick);
    }
    cancelAnimationFrame(frame);
    tick(start);
  }
  let published=false;
  const open=()=>{
    if(!box.open&&!document.querySelector('dialog[open]')){
      box.showModal();
      if(!published&&motion.matches)charge();
    }
    // Consume the fragment so entering the same link again triggers hashchange.
    if(box.open&&location.hash==='#icey')history.replaceState(history.state,'',location.pathname+location.search);
  };
  document.querySelectorAll('[data-ice-open]').forEach(link=>link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    open();
  }));
  box.addEventListener('click',event=>{
    if(event.target.closest('.dismiss,[data-ice-close]'))box.close();
    if(event.target===box){
      const rect=box.getBoundingClientRect();
      if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)box.close();
    }
  });
  const nodes=box.querySelectorAll('.ice-node');
  const strip=box.querySelector('.ice-frames');
  const arrows=box.querySelectorAll('.ice-slide');
  function updateGallery(){
    arrows[0].disabled=strip.scrollLeft<1;
    arrows[1].disabled=strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-1;
  }
  function move(direction){
    const step=strip.children[1].offsetLeft-strip.children[0].offsetLeft;
    strip.scrollBy({left:direction*step});
  }
  arrows.forEach((button,i)=>button.addEventListener('click',()=>move(i?1:-1)));
  strip.addEventListener('scroll',updateGallery,{passive:true});
  new ResizeObserver(updateGallery).observe(strip);
  strip.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();
    const next=e.key==='ArrowLeft'?e.target.previousElementSibling:e.target.nextElementSibling;
    next?.focus();
  });
  const note=box.querySelector('[aria-live]');
  function select(node){
    nodes.forEach(b=>b.setAttribute('aria-pressed',String(b===node)));
    note.textContent=node.hasAttribute('aria-current')?node.dataset.detail:node.textContent==='100%'?'100% · ICEY / PSP + PS Vita':node.textContent+' · '+node.dataset.detail;
  }
  nodes.forEach((node,i)=>{
    node.addEventListener('click',()=>select(node));
    node.addEventListener('keydown',e=>{
      const next=nodes[i+({ArrowLeft:-1,ArrowRight:1}[e.key]||0)];
      if(!next||next===node)return;
      e.preventDefault();
      next.focus();
      select(next);
    });
  });
  box.addEventListener('close',()=>{if(!published)select(box.querySelector('[aria-current]'))});
  window.addEventListener('hashchange',()=>{
    if(location.hash==='#icey')open();
    else if(box.open)box.close();
  });
  window.addEventListener('pageshow',event=>{
    if(event.persisted&&location.hash==='#icey')open();
  });
  const internal=document.referrer&&new URL(document.referrer).origin===location.origin;
  const navigation=performance.getEntriesByType('navigation')[0]?.type;
  const initial=location.hash==='#icey'||(!location.hash&&(navigation==='reload'||(!internal&&navigation!=='back_forward')));
  if(location.hostname!=='xbbdyf.github.io'){if(initial)open();return}
  let started=false;
  function start(){if(!started&&initial)open();started=true}
  setTimeout(start,1200);
  const server='/icey/';
  const lang=document.documentElement.lang||'zh-Hans';
  const href='/icey/?lang='+encodeURIComponent(lang);
  let timer;
  async function syncRelease(){
    if(published)return;
    clearTimeout(timer);
    try{
      const launch=Date.parse('2026-12-25T12:00:00+08:00');
      if(Date.now()<launch){
        timer=setTimeout(syncRelease,Math.min(3600000,launch-Date.now()+50));
        return;
      }
      const response=await fetch(server+'packs.json',{cache:'no-store',signal:AbortSignal.timeout(8000)});
      if(!response.ok)throw Error();
      if((await response.json()).length!==8)throw Error();
      if(published)return;
      published=true;
      cancelAnimationFrame(frame);
      const zh=lang.startsWith('zh'),ja=lang==='ja';
      const label=zh?'艾希已发布':ja?'ICEY 配信開始':'ICEY is out';
      const link=document.createElement('a');
      link.href=href;link.id='new-ice';
      link.innerHTML='<img alt="" src="'+server+'preview/vita-icon.png"><span><small>NEW GAME</small>'+label+' ↗</span>';
      document.body.append(link);
      const title=zh?'圣诞快乐，艾希来了。':ja?'メリークリスマス、ICEY 登場！':'Merry Christmas. ICEY is here.';
      const intro=zh?'从森林的第一道门，到旁白不想让你走的那条路，现在都可以带在身上了。挑一台掌机，出发吧。':ja?'PSP と PS Vita で、ナレーターの指示に従うかどうかはあなた次第。':'Follow the narrator or find your own way on PSP and PS Vita.';
      const card=document.querySelector('.ice-card');
      if(card){
        card.href=href;
        card.querySelector('small').textContent=label;
        card.querySelector('.ice-meter').textContent='V1.0.0　/　PSP + PS Vita';
        card.querySelector('.ice-track').remove();
        card.querySelector('.ice-eta').remove();
        card.querySelector('.ice-more').textContent=label+' ↗';
        card.replaceWith(card.cloneNode(true));
      }
      const info=box.querySelector('.ice-info');
      box.querySelector('.ice-cover small').textContent='12.25　/　V1.0.0';
      info.innerHTML='<h2>'+title+'</h2><p>'+intro+'</p><div class="release-links"><a href="'+href+'">'+(zh?'进入《艾希》官网':ja?'ゲーム紹介':'Explore ICEY')+' →</a><a href="'+href+'#download">'+(zh?'选择安装包':ja?'ダウンロード':'Download')+'</a></div>';
      if(started&&!box.open&&!location.hash&&!internal)open();
    }catch{if(!published)timer=setTimeout(syncRelease,60000)}
    finally{start()}
  }
  syncRelease();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncRelease()});
})();
