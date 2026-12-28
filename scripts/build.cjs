/* Zero-install static blog builder. Run: node scripts/build.cjs */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { renderMarkdown, readingTools, pngSize } = require('./markdown.cjs');
const psp = require('./project-psp.cjs');
psp.buildPage();
const root = path.resolve(__dirname, '..');
const siteUrl = new URL(process.env.SITE_URL || 'https://xbbdyf.github.io/');
if (!/^https?:$/.test(siteUrl.protocol)) throw new Error('SITE_URL must be an HTTP(S) URL');
if (!siteUrl.pathname.endsWith('/')) siteUrl.pathname += '/';
const read = p => fs.readFileSync(path.join(root, p), 'utf8').replace(/^\uFEFF/, '');
const write = (p, data) => { fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true }); fs.writeFileSync(path.join(root, p), data); };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hash = p => crypto.createHash('sha256').update(fs.readFileSync(path.join(root,p))).digest('hex').slice(0,10);
const manifest = fs.existsSync(path.join(root, 'assets/image-manifest.json')) ? JSON.parse(read('assets/image-manifest.json')) : {images:{}};
const categories = { '1':'技术笔记', '2':'技术笔记', '3':'折腾记录', '4':'生活随笔', '5':'生活随笔' };
const articles = JSON.parse(read('articles/list.json')).map(a => {
  if (!/^[a-zA-Z0-9_-]+$/.test(a.id)) throw new Error('Invalid article ID');
  const source = read(`articles/${a.id}.md`);
  const prose = source.replace(/```mermaid[\s\S]*?```/g,'').replace(/<[^>]*>/g,'');
  return {...a, category: a.category || categories[a.id] || '折腾记录', source, minutes: Math.max(1, Math.ceil(prose.length / 450))};
}).sort((a,b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
function picture(a, prefix='', cls='') {
  const key = (a.cover || '').replace(/^\//, '');
  if (!fs.existsSync(path.join(root,key)) || !key) return `<div class="cover-art ${cls}" aria-hidden="true"><span>${a.id === '2' ? '@container' : a.id === '1' ? '&lt;/&gt;' : 'FIELD NOTES'}</span><i></i><small>${a.category} / ${a.id.padStart(2,'0')}</small></div>`;
  const info = manifest.images[key];
  return `<img class="${cls}" src="${prefix}${esc(info?.thumbnail || key)}" alt="" width="${info?.width || 640}" height="${info?.height || 480}" loading="lazy" decoding="async">`;
}
function head(title, description, prefix='', project=false) {
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="color-scheme" content="light dark"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#f5f6fc"><link rel="alternate" type="application/rss+xml" title="XBBDYF 手记" href="${prefix}feed.xml"><link rel="icon" href="${prefix}assets/mark.svg" type="image/svg+xml"><script>try{var t=localStorage.getItem('xb-theme');if(t==='dark')document.documentElement.dataset.theme='dark'}catch(e){}</script><style>html{background:#f5f6fc;color:#242b25}html[data-theme=dark]{background:#10111e;color:#eceee5}body{margin:0}a{color:inherit}.skip-link{position:absolute;top:-100px}.skip-link:focus{top:8px} [hidden]{display:none!important}</style><link rel="stylesheet" href="${prefix}assets/site.css?v=${hash('assets/site.css')}"><link rel="stylesheet" href="${prefix}assets/reading.css?v=${hash('assets/reading.css')}"><script src="${prefix}assets/site.js?v=${hash('assets/site.js')}" defer></script>${project?psp.assets(prefix):''}</head><body><a class="skip-link" href="#main">跳到主要内容</a>`;
}
function header(prefix='', active='home') {
  return `<header class="site-header"><div class="header-inner"><a class="wordmark" href="${prefix}index.html" aria-label="XBBDYF 首页"><span class="brand-symbol"></span>XBBDYF</a><nav aria-label="主导航"><a ${active==='home'?'aria-current="page"':''} href="${prefix}index.html">首页</a><a href="${prefix}shottrick/index.html">游戏</a><a href="${prefix}index.html#blog">创作手记</a><a href="${prefix}index.html#projects">精选作品</a><a href="${prefix}index.html#about">关于</a></nav><div class="header-actions"><a class="github-link" href="https://github.com/XBBDYF" target="_blank" rel="noopener noreferrer">GitHub ↗</a><button class="icon-button theme-toggle" type="button" aria-label="切换明暗主题" title="切换明暗主题"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/></svg></button></div></div></header>`;
}
function footer(prefix='') {
  return `<footer class="site-footer"><div><a class="footer-brand" href="${prefix}index.html">XBBDYF<span>.</span></a><p>保持好奇，慢慢把想法做出来。</p></div><div class="footer-right"><a href="${prefix}privacy/">隐私说明 ↗</a><a href="mailto:lspby@foxmail.com">给我写信 ↗</a><span>© ${new Date().getFullYear()} XBBDYF · 静态构建，用心记录</span></div></footer><a class="back-top" href="#top" aria-label="回到顶部">↑</a></body></html>`;
}
// Keep publishing independent of the in-progress article interpreter.
const avatar = manifest.avatar || {src:'tx.png',width:192,height:192};
require('./studio.cjs').generate({write,hash,esc,siteUrl,articles,avatar});
require('./puregirl.cjs').generate({write,hash});
const dialogs=Object.fromEntries(require('./studio.cjs').locales.map(lang=>[lang,require('./icey.cjs')('/',hash,lang).dialog]));
write('icey/miside.json',JSON.stringify({dialogs,css:hash('assets/icey.css'),js:hash('assets/icey.js')}));
for (const a of articles) {
  const toc = [];
  let html = renderMarkdown(a.source);
  html = html.replace(/<h1>([\s\S]*?)<\/h1>/, (_,text) => text.replace(/<[^>]+>/g,'')===a.title ? '' : `<p class="article-subtitle">${text}</p>`);
  let idx=0;
  html=html.replace(/<h([2-4])>([\s\S]*?)<\/h\1>/g,(_,level,text)=>{const id=`section-${++idx}`;toc.push({id,text:text.replace(/<[^>]+>/g,''),level});return `<h${level} id="${id}">${text}<a class="heading-anchor" href="#${id}" aria-label="链接到此小节">#</a></h${level}>`;});
  html=html.replace(/<img\s+([^>]*?)src="([^"]+)"([^>]*?)>/g,(_,before,url,after)=>{
    let key=url.replace(/^\//,'');
    // marked URL-encodes Chinese filenames; the filesystem and manifest use Unicode.
    try { key=decodeURIComponent(key); } catch (_) { /* Preserve malformed author URLs as written. */ }
    const local=fs.existsSync(path.join(root,key));
    const info=manifest.images[key] || (local && pngSize(path.join(root,key)));
    const src=info?.optimized || key;
    return `<img ${before}src="${local?'../'+esc(src):esc(url)}"${after} loading="lazy" decoding="async"${info?` width="${info.width}" height="${info.height}"`:''}>`;
  });
  html=html.replace(/<video\b([^>]*)>/g,(_,attrs)=>`<video${attrs.replace(/\s+poster="封面图链接"/g,'')} preload="none">`).replace(/src="\/articles\//g,'src="../articles/');
  html=html.replace(/<a href="(https?:[^" ]+)"/g,'<a href="$1" target="_blank" rel="noopener noreferrer"');
  const position=articles.indexOf(a);
  const related=articles.filter(x=>x.id!==a.id).sort((x,y)=>Number(y.category===a.category)-Number(x.category===a.category)).slice(0,2);
  const [extra,contents]=readingTools(html,toc,'../',hash);
  html=contents+html.replaceAll('href="/articles/', 'href="../articles/');
  const body=head(`${a.title} · XBBDYF`,a.summary,'../')+header('../','article')+`<main id="main" class="article-page"><div id="top"></div><div class="breadcrumb"><a href="../index.html">首页</a><span>/</span><a href="../index.html#blog">手记</a><span>/</span><span>${esc(a.category)}</span></div><header class="article-header"><p class="eyebrow">${esc(a.category)} / NOTE ${a.id.padStart(2,'0')}</p><h1>${esc(a.title)}</h1><div class="article-byline"><span class="mini-author">XB</span><strong>XBBDYF</strong><span>·</span><time datetime="${a.date}">${a.date.replaceAll('-','.')}</time><span>·</span><span>约 ${a.minutes} 分钟阅读</span></div></header><div class="reading-layout"><article class="prose">${html}<div class="article-end"><span>— 感谢读到这里 —</span><a href="mailto:lspby@foxmail.com?subject=${encodeURIComponent('关于文章：'+a.title)}">交流想法 ↗</a></div></article><aside class="reading-aside"><a class="back-link" href="../index.html#blog">← 回到全部手记</a>${toc.length?`<nav class="toc" aria-label="文章目录"><p class="eyebrow">这篇文章里</p>${toc.map(t=>`<a href="#${t.id}" class="toc-level-${t.level}">${esc(t.text)}</a>`).join('')}</nav>`:'<p class="aside-note">生活与代码，<br>都值得慢慢记录。</p>'}<p class="reading-tip">慢慢读，随时回来。<br>这篇手记有独立链接，可以收藏。</p></aside></div><section class="related"><div class="section-heading"><h2>再翻一篇 <span>↗</span></h2><a href="../index.html#blog">全部手记</a></div><div class="related-grid">${related.map(r=>`<a href="${r.id}.html"><span class="eyebrow">${r.category} / ${r.date.replaceAll('-','.')}</span><h3>${esc(r.title)} <span>↗</span></h3><p>${esc(r.summary)}</p></a>`).join('')}</div></section></main>`+footer('../');
  write(`posts/${a.id}.html`,require('./community.cjs').mount(require('./icey.cjs')('../',hash).wrap(body.replace('</head>',extra+'</head>')),'../','post-'+a.id,hash,'</article><aside'));
}
// RSS readers require absolute links. Set SITE_URL when deploying to a custom domain or subdirectory.
write('feed.xml',`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>XBBDYF · 代码、模组与生活手记</title><link>${esc(new URL('index.html',siteUrl).href)}</link><description>代码、游戏 MOD 与生活里的小事。</description><language>zh-cn</language>${articles.map(a=>`<item><title>${esc(a.title)}</title><link>${esc(new URL(`posts/${a.id}.html`,siteUrl).href)}</link><guid isPermaLink="false">xbbdyf-note-${a.id}</guid><description>${esc(a.summary)}</description><pubDate>${new Date(a.date+'T00:00:00+08:00').toUTCString()}</pubDate></item>`).join('')}</channel></rss>`);
console.log(`Built index.html, ${articles.length} static posts, feed.xml. Browser Markdown dependencies: 0.`);
console.log('Home HTML:', Buffer.byteLength(read('index.html')), 'bytes');
if (!manifest.avatar) console.warn('Images: originals in use; run the image optimizer then rebuild.');

write('addiction/index.html',require('./community.cjs').mount(`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Fu Hua · [A]ddiction — PSP-1000 | XBBDYF</title>
<meta name="description" content="Fu Hua in real-time 3D on PSP-1000. Performance, emulator film and PSP build.">
<meta property="og:image" content="https://xbbdyf.github.io/addiction/cover.webp">
</head><body class="fu-page"><main><div id="fu"><h1>Fu Hua · [A]ddiction</h1><a href="../posts/10.html">PSP-1000 ↗</a></div></main><script defer src="../assets/fu-popup.js?v=${hash('assets/fu-popup.js')}"></script></body></html>`,'../','post-10',hash));
