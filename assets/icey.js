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
  const note=box.querySelector('[aria-live]');
  const rail=box.querySelector('.ice-nodes');
  const bubble=document.createElement('span');
  bubble.className='ice-bubble';
  bubble.setAttribute('aria-hidden','true');
  rail.prepend(bubble);
  let selected=box.querySelector('[aria-current]');
  function preview(node){
    bubble.textContent=node.textContent;
    rail.style.setProperty('--point',node.style.left);
    bubble.style.setProperty('--tip',node===nodes[0]?'9px':node===nodes[nodes.length-1]?'49px':'29px');
    box.classList.toggle('ice-early',parseFloat(node.style.left)<60);
  }
  function select(node){
    selected=node;
    preview(node);
    nodes.forEach(b=>b.setAttribute('aria-pressed',String(b===node)));
    note.textContent=node.hasAttribute('aria-current')?node.dataset.detail:node.textContent==='100%'?'100% · ICEY / PSP + PS Vita':node.textContent+' · '+node.dataset.detail;
  }
  preview(selected);
  nodes.forEach((node,i)=>{
    node.addEventListener('click',()=>select(node));
    node.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')preview(node)});
    node.addEventListener('pointerleave',()=>preview(selected));
    node.addEventListener('focus',()=>preview(node));
    node.addEventListener('blur',()=>preview(selected));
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
