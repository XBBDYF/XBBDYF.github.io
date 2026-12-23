(()=>{
  const box=document.getElementById('icey');
  if(!box?.showModal)return;
  const open=()=>{
    if(!box.open&&!document.querySelector('dialog[open]'))box.showModal();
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
  box.addEventListener('close',()=>select(box.querySelector('[aria-current]')));
  window.addEventListener('hashchange',()=>{
    if(location.hash==='#icey')open();
    else if(box.open)box.close();
  });
  window.addEventListener('pageshow',event=>{
    if(event.persisted&&location.hash==='#icey')open();
  });
  const internal=document.referrer&&new URL(document.referrer).origin===location.origin;
  const navigation=performance.getEntriesByType('navigation')[0]?.type;
  if(location.hash==='#icey'||(!location.hash&&(navigation==='reload'||(!internal&&navigation!=='back_forward'))))open();
})();
