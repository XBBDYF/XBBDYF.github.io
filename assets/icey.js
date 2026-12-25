(()=>{
  const box=document.getElementById('icey');
  if(!box?.showModal)return;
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
  if(initial)open();
})();
