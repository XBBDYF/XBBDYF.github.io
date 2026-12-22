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
  const internal=document.referrer&&new URL(document.referrer).origin===location.origin;
  if(location.hash==='#icey'||(!location.hash&&!internal&&performance.getEntriesByType('navigation')[0]?.type!=='back_forward'))open();
})();
