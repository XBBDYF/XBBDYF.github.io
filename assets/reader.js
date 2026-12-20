// Enhance static notes without requiring JS to read the article.
(() => {
  const nav = document.querySelector('.md-nav');
  nav?.addEventListener('click', e => {
    if (e.target.closest('a')) nav.open = false;
  });
  const links = [...document.querySelectorAll('.toc a, .article-toc a')];
  const sections = links.map(a => document.getElementById(a.hash.slice(1)));
  const visible = h => h && !h.hidden && h.getBoundingClientRect().top <= 145;
  if (nav && sections.filter(h => h?.tagName === 'H2').length > 1) {
    const pages = [{title:'开篇', nodes:[]}];
    const owner = new Map();
    for (let el=nav.nextElementSibling; el && !el.matches('.article-end'); el=el.nextElementSibling) {
      if (el.matches('h2[id]')) pages.push({title:el.firstChild.textContent,nodes:[]});
      owner.set(el,pages.length-1);
      pages[pages.length-1].nodes.push(el);
    }
    const bar = document.createElement('div');
    bar.className='md-controls';
    nav.before(bar);
    bar.append(nav);
    nav.querySelector('summary').textContent='文章大纲';
    const intro=document.createElement('a');
    intro.href='#intro';
    intro.textContent='开篇';
    nav.querySelector('summary').after(intro);
    if (pages[0].nodes.length) pages[0].nodes[0].id='intro';
    else {
      intro.remove();
      pages.shift();
      for (const [node,i] of owner) owner.set(node,i-1);
    }
    for (const a of nav.querySelectorAll('a')) {
      const target=document.getElementById(a.hash.slice(1));
      if (target?.matches('h3,h4')) a.className='md-sub';
    }
    const toggle=document.createElement('button');
    toggle.type='button';
    bar.append(toggle);
    const bottom=document.createElement('nav');
    bottom.className='md-pager';
    bottom.setAttribute('aria-label','按章翻页');
    bottom.innerHTML='<a>← 上一页</a><button type="button"></button><a>下一页 →</a>';
    pages.at(-1).nodes.at(-1).after(bottom);
    const [prev,count,next]=bottom.children;
    const key='reader:'+location.pathname;
    let paged=false, index=0;
    try { paged=sessionStorage.getItem(key)==='paged'; } catch {}
    function draw(target) {
      index=owner.get(target) ?? 0;
      for(const [node,i] of owner) node.hidden=paged && i!==index;
      toggle.textContent=paged?'连续阅读':'按章翻页';
      bottom.hidden=!paged;
      count.textContent=(index+1)+' / '+pages.length+' · 大纲';
      for (const [a,page] of [[prev,pages[index-1]],[next,pages[index+1]]]) {
        a.hidden=!page;
        if(page) {
          a.href='#'+page.nodes[0].id;
          a.title=page.title;
        }
      }
      for(const a of nav.querySelectorAll('a')) {
        const active=owner.get(document.getElementById(a.hash.slice(1)))===index;
        a.classList.toggle('md-selected',paged && active && !a.classList.contains('md-sub'));
      }
    }
    function follow() {
      const target=document.getElementById(location.hash.slice(1));
      if (target && !owner.has(target)) return;
      draw(target);
      if (paged && target) target.scrollIntoView({behavior:'instant'});
    }
    toggle.onclick=()=>{
      const target=paged ? pages[index].nodes[0] : sections.filter(visible).pop() || pages[0].nodes[0];
      nav.open=false;
      paged=!paged;
      try { sessionStorage.setItem(key,paged?'paged':'full'); } catch {}
      draw(target);
      history.replaceState(null,'','#'+target.id);
      target.scrollIntoView({behavior:'instant'});
    };
    count.onclick=()=>{
      nav.open=true;
      bar.scrollIntoView({behavior:'instant'});
      nav.querySelector('summary').focus({preventScroll:true});
    };
    window.addEventListener('hashchange',follow);
    follow();
  }
  let current;
  function track() {
    const active = links[sections.findLastIndex(visible)];
    if (current === active) return;
    current?.removeAttribute('aria-current');
    current = active;
    if (!active) return;
    active.setAttribute('aria-current','location');
    const box = active.parentElement;
    if (box.scrollHeight > box.clientHeight) {
      const dy = active.getBoundingClientRect().top - box.getBoundingClientRect().top;
      if (dy < 0 || dy > box.clientHeight - active.offsetHeight) box.scrollTop += dy - box.clientHeight/2;
    }
  }
  if (Array.prototype.findLastIndex) {
    addEventListener('scroll', track, {passive:true});
    track();
  }
  if (!window.HTMLDialogElement) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'md-viewer';
  dialog.setAttribute('aria-label','查看大图');
  dialog.innerHTML = '<button type="button">关闭 ×</button><div class="image-pan"><img alt=""></div><p></p>';
  document.body.append(dialog);
  dialog.onclick = e => {
    if (e.target.tagName === 'IMG') e.target.classList.toggle('enlarged');
    else dialog.close();
  };
  for (const img of document.querySelectorAll('.md-photo img')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'md-expand';
    button.setAttribute('aria-label','放大查看 ' + img.alt);
    img.replaceWith(button);
    button.append(img);
    button.onclick = () => {
      const large = dialog.querySelector('img');
      large.classList.remove('enlarged');
      large.src = img.currentSrc || img.src;
      large.alt = img.alt;
      dialog.querySelector('p').textContent = button.nextElementSibling.textContent;
      dialog.showModal();
    };
  }
})();
