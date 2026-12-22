(()=>{
  const box=document.getElementById('icey');
  if(!box?.showModal)return;
  const open=()=>{if(!box.open&&!document.querySelector('dialog[open]'))box.showModal();};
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
  function select(node){
    nodes.forEach(b=>b.setAttribute('aria-pressed',String(b===node)));
    note.textContent=node.hasAttribute('aria-current')?node.dataset.detail:node.textContent==='100%'?'100% · ICEY / PSP + PS Vita':node.textContent+' · '+node.dataset.detail;
  }
  nodes.forEach(node=>node.addEventListener('click',()=>select(node)));
  box.addEventListener('close',()=>select(box.querySelector('[aria-current]')));
  const internal=document.referrer&&new URL(document.referrer).origin===location.origin;
  if(location.hash==='#icey'||(!location.hash&&!internal&&performance.getEntriesByType('navigation')[0]?.type!=='back_forward'))open();
})();
