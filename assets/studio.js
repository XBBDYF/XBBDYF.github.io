// Links, text and downloads remain available with scripting disabled.
(() => {
  const one = (s, el=document) => el.querySelector(s);
  const all = (s, el=document) => Array.from(el.querySelectorAll(s));
  const nav = one('#navigation'), menu = one('.hamburger'), languages = one('.languages');
  function setMenu(open) {
    nav.classList.toggle('visible', open);
    menu.setAttribute('aria-expanded', String(open));
    if (open) {
      languages.open = false;
      one('a',nav).focus({preventScroll:true});
    }
  }
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('visible')));
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) setMenu(false);
    if (!languages.contains(e.target)) languages.open = false;
  });
  document.addEventListener('keydown', e => {
    if (e.key!=='Escape') return;
    if (languages.open) { languages.open = false; one('summary',languages).focus(); }
    if (nav.classList.contains('visible')) { setMenu(false); menu.focus(); }
  });
  // Keep the same section when switching language. Each language is a real URL.
  function updateLinks(){
    all('a[hreflang]',languages).forEach(a => {
      const params=new URLSearchParams(location.search);
      params.delete('lang');
      if(a.hreflang==='zh-Hans')params.set('lang','zh-Hans');
      a.search=params.toString();
      a.hash=location.hash;
    });
  }
  languages.addEventListener('click',event=>{
    const link=event.target.closest('a[hreflang]');
    if(!link||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    try{localStorage.setItem('xb-language',link.hreflang);}catch{}
    updateLinks();
  });
  updateLinks();
  window.addEventListener('hashchange', updateLinks);
  one('.switch')?.addEventListener('click', () => {
    const value=document.documentElement.dataset.theme==='dark'?'light':'dark';
    document.documentElement.dataset.theme=value;
    try { localStorage.setItem('xb-theme',value); } catch {}
  });
  function swipe(root,action){
    let x, y;
    root.addEventListener('touchstart',e=>{
      x=e.touches[0].clientX; y=e.touches[0].clientY;
    },{passive:true});
    root.addEventListener('touchend',e=>{
      const dx=e.changedTouches[0].clientX-x, dy=e.changedTouches[0].clientY-y;
      if (Math.abs(dx)>56 && Math.abs(dx)>Math.abs(dy)*1.5) action(dx<0 ? 1 : -1);
    },{passive:true});
  }
  function steps(root,change){
    all('[data-step]',root).forEach(b=>b.addEventListener('click',()=>change(Number(b.dataset.step))));
    root.addEventListener('keydown',e=>{
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault();change(e.key==='ArrowLeft'?-1:1);
      }
    });
    swipe(root,change);
  }
  const deck=one('[data-carousel]');
  if(deck){
    const slides=all('.slide',deck), markers=all('[data-index]',deck);
    let selected=0;
    function show(i){
      selected=(i+slides.length)%slides.length;
      slides.forEach((s,j)=>{
        s.hidden=j!==selected;
        s.classList.toggle('entered',!s.hidden);
        markers[j].setAttribute('aria-pressed',String(!s.hidden));
      });
    }
    steps(deck,d=>show(selected+d));
    markers.forEach(b=>b.addEventListener('click',()=>show(Number(b.dataset.index))));
  }
  const dialog=one('#movie'), film=one('video',dialog), music=one('.tunes audio');
  all('dialog').forEach(d=>{
    one('.dismiss',d).addEventListener('click',()=>d.close());
    d.addEventListener('click',e=>{
      if(e.target!==d)return;
      const r=d.getBoundingClientRect();
      if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) d.close();
    });
  });
  const normalClick = e => !(e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || e.button);
  all('[data-film]').forEach(a=>a.addEventListener('click',e=>{
    if(!dialog.showModal || !normalClick(e))return;
    e.preventDefault();
    music?.pause();
    dialog.showModal();
    film.play().catch(()=>{}); // Mobile playback may require the native control.
  }));
  dialog.addEventListener('close',()=>film.pause());
  const zoom=one('#zoom');
  if(zoom){
    const portrait=one('.croupier img'), standard=portrait.getAttribute('src');
    all('.plot details').forEach((part,i)=>part.addEventListener('toggle',()=>{
      if(!part.open)return;
      portrait.src=i===0 ? standard : standard.replace('femme.webp','femme-'+(85+i)+'.webp');
    }));
    const shots=all('.screens img'),preview=one('img',zoom);
    let n=0;
    function open(i){
      n=(i+shots.length)%shots.length;
      preview.src=shots[n].src;
      preview.alt=shots[n].alt;
      one('strong',zoom).textContent=(n+1)+' / '+shots.length+'   '+shots[n].alt;
      if(!zoom.open)zoom.showModal();
    }
    shots.forEach((im,i)=>im.parentNode.addEventListener('click',e=>{
      if (!zoom.showModal || !normalClick(e))return;
      e.preventDefault();open(i);
    }));
    steps(zoom,d=>open(n+d));
  }
  const copy=one('[data-copy]');
  if(copy){
    let reset;
    copy.addEventListener('click',async()=>{
      const id=one('.ticket strong'),text=one('span',copy),status=one('.copy-result');
      clearTimeout(reset);
      try{
        await navigator.clipboard.writeText(id.textContent);
        status.textContent=copy.dataset.done;
        text.textContent=copy.dataset.done;
      }catch{
        const r=document.createRange();r.selectNodeContents(id);
        const sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);
        status.textContent=copy.dataset.manual;
      }
      reset=setTimeout(()=>{text.textContent=copy.dataset.copy;status.textContent='';},3000);
    });
  }
  if(!one('#blog'))return;
  const query=one('#search'), group=one('.toolbar select'),rows=all('.row'),total=one('#total');
  function filter(){
    const key=query.value.trim().toLowerCase();
    let count=0;
    rows.forEach(r=>{
      r.hidden=!!((group.value && group.value!==r.dataset.category)||!r.dataset.search.toLowerCase().includes(key));
      if(!r.hidden)count++;
    });
    one('.no-results').hidden=count>0;
    total.hidden=!key&&!group.value;
    one('b',total).textContent=count;
  }
  query.addEventListener('input',filter);group.addEventListener('change',filter);
  one('.reset').addEventListener('click',()=>{query.value=group.value='';filter();query.focus();});
  one('.find').addEventListener('click',e=>{
    if (!normalClick(e))return;
    e.preventDefault();
    one('#blog').scrollIntoView({block:'start'});
    query.focus({preventScroll:true});
  });
  const list=one('.tunes select'),play=one('.tunes button'),error=one('.tunes span');
  list.addEventListener('change',()=>{
    music.pause();music.removeAttribute('src');music.load();music.hidden=error.hidden=true;
  });
  music.volume=.45;
  play.addEventListener('click',async()=>{
    if(!music.paused){music.pause();return;}
    if(!music.getAttribute('src'))music.src=list.value;
    music.hidden=false;error.hidden=true;
    try{await music.play();}catch(e){if(e.name!=='AbortError')error.hidden=false;}
  });
  music.addEventListener('playing',()=>{play.textContent=play.dataset.pause;});
  music.addEventListener('pause',()=>{play.textContent=play.dataset.play;});
})();
