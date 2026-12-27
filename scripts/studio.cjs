// Static publishing layer. No dependency on the article parser or a translation service.
const fs = require('node:fs');
const path = require('node:path');
const alphabet = {
 'zh-Hans':'简体中文', 'zh-Hant':'繁體中文', en:'English', ja:'日本語', ko:'한국어', fr:'Français',
 de:'Deutsch', es:'Español', 'es-419':'Español (LatAm)', 'pt-BR':'Português (Brasil)', it:'Italiano',
 pl:'Polski', ru:'Русский', tr:'Türkçe', th:'ไทย'
};
const locales=Object.keys(alphabet);
const strings=Object.fromEntries(locales.map(k=>[k,JSON.parse(fs.readFileSync(path.join(__dirname,'lang',k+'.json'),'utf8'))]));
const folder=k=>k==='zh-Hans'?'':k.toLowerCase()+'/';
const page=(k,game)=>folder(k)+(game?'shottrick/':'')+'index.html';
// Only the two unprefixed entry pages negotiate language. Run before first paint.
function chooseLanguage(paths){
 if(!/^https?:$/.test(location.protocol))return;
 const current=new URL(location.href);
 if(current.searchParams.get('lang')==='zh-Hans')return;
 let pref;
 try{pref=localStorage.getItem('xb-language');}catch{}
 if(!Object.prototype.hasOwnProperty.call(paths,pref)){
   pref=null;
   for(const tag of navigator.languages?.length?navigator.languages:[navigator.language]){
     const [base,...parts]=String(tag).toLowerCase().split('-');
     if(base==='zh'){
       pref=parts.includes('hant')||(!parts.includes('hans')&&parts.some(x=>['tw','hk','mo'].includes(x)))?'zh-Hant':'zh-Hans';
     }else if(base==='es'){
       pref=parts.some(x=>/^(419|ar|bo|br|bz|cl|co|cr|cu|do|ec|gt|hn|mx|ni|pa|pe|pr|py|sv|us|uy|ve)$/.test(x))?'es-419':'es';
     }else pref=Object.keys(paths).find(key=>key.split('-')[0]===base);
     if(pref)break;
   }
 }
 if(pref==='zh-Hans')return;
 const target=new URL(paths[pref||'en'],current);
 target.search=current.search;
 target.hash=current.hash;
 const internal=document.referrer&&new URL(document.referrer).origin===location.origin;
 const nav=performance.getEntriesByType('navigation')[0]?.type;
 if(!target.hash&&(nav==='reload'||(!internal&&nav!=='back_forward')))target.hash='icey';
 location.replace(target.href);
}
const unlock={
 'zh-Hans':'登录并在本页发表评论后即可获取下载方式',
 'zh-Hant':'登入並在本頁發表評論後即可取得下載方式',
 en:'Sign in and comment on this page to download',
 ja:'ログインしてこのページにコメントするとダウンロードできます',
 ko:'로그인하고 이 페이지에 댓글을 남기면 다운로드할 수 있습니다',
 fr:'Connectez-vous et commentez cette page pour télécharger',
 de:'Zum Herunterladen anmelden und auf dieser Seite kommentieren',
 es:'Inicia sesión y comenta en esta página para descargar',
 'pt-BR':'Entre e comente nesta página para baixar',
 it:'Accedi e commenta questa pagina per scaricare',
 pl:'Zaloguj się i skomentuj tę stronę, aby pobrać plik',
 ru:'Чтобы скачать, войдите и оставьте комментарий на этой странице',
 tr:'İndirmek için giriş yapın ve bu sayfaya yorum yazın',
 th:'เข้าสู่ระบบและแสดงความคิดเห็นในหน้านี้เพื่อดาวน์โหลด'
};
const community=require('./community.cjs');
const steam='https://store.steampowered.com/app/4150720/';
const github='https://github.com/XBBDYF';
const media='assets/shottrick/';
const svgs={
 next:'M4 12h16m-6-6 6 6-6 6',prev:'M20 12H4m6 6-6-6 6-6',open:'M5 19 19 5M6 5h13v13',
 play:'M7 5v14l12-7Z',down:'m7 10 5 5 5-5',top:'M12 20V4m-6 6 6-6 6 6',close:'M5 5l14 14M5 19 19 5',
 moon:'M21 12.8A9 9 0 1 1 11.2 3 7.8 7.8 0 0 0 21 12.8Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Zm-5-10v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c6 4 6 16 0 20-6-4-6-16 0-20Z',
 github:'M12 1.45a10.78 10.78 0 0 0-3.41 21c.54.1.74-.24.74-.52v-2c-3.01.64-3.64-1.29-3.64-1.29-.49-1.25-1.2-1.58-1.2-1.58-.97-.67.08-.66.08-.66 1.08.07 1.65 1.11 1.65 1.11.96 1.65 2.53 1.17 3.15.9.09-.7.37-1.17.68-1.44-2.4-.27-4.92-1.19-4.92-5.34 0-1.18.42-2.14 1.11-2.89-.1-.28-.47-1.38.1-2.87 0 0 .91-.29 2.98 1.1 1.73-.48 3.62-.48 5.4 0 2.06-1.39 2.96-1.1 2.96-1.1.59 1.49.22 2.59.11 2.87a4.18 4.18 0 0 1 1.12 2.89c0 4.16-2.53 5.06-4.94 5.33.38.34.73.99.73 2v2.97c0 .28.2.62.75.52A10.78 10.78 0 0 0 12 1.45Z',
 menu:'M3 6h18M3 12h18M3 18h18',search:'M17 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15.5 15.5l5.5 5.5',
 copy:'M9 9h11v12H9zM15 6V3H4v12h2',download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
 expand:'M9 4H4v5M15 4h5v5M4 15v5h5M20 15v5h-5',
 audio:'M10 17V5l10-2v12M10 17a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0Zm10-2a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0Z',
 pad:'M8 6h8c3 0 4 2 5 7l.6 3c.6 3-2 5-4 3L15 16H9l-2.6 3c-2 2-4.6 0-4-3l.6-3c1-5 2-7 5-7ZM6 11h4m-2-2v4M15 12h.1M18 10h.1'
};
const icon=k=>`<svg class="ico i-${k}" width="22" height="22" aria-hidden="true" viewBox="0 0 24 24" fill="${['play','github'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-width="${k==='github'?0:1.85}" stroke-linecap="round" stroke-linejoin="round"><path d="${svgs[k]}"/></svg>`;
const brand=(home)=>`<a href="${home}" class="xb-brand"><i aria-hidden="true"></i>XBBDYF</a>`;
const themeInit=`<script>try{if(localStorage.getItem('xb-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}</script>`;
const times=['00:00.143 00:01.467','00:05.970 00:07.397','00:07.629 00:09.238','00:13.295 00:15.019','00:17.076 00:18.833','00:32.395 00:34.110','00:36.143 00:37.405','00:42.990 00:45.240','00:50.240 00:51.310','00:55.670 00:56.840','00:58.930 01:00.210','01:10.500 01:11.880','01:18.340 01:22.100'];
function generate({write,hash,esc,siteUrl,articles,avatar}){
 const css=p=>`<link rel="stylesheet" href="${p}assets/studio.css?v=${hash('assets/studio.css')}">`;
 const js=p=>`<script src="${p}assets/studio.js?v=${hash('assets/studio.js')}" defer></script>`;
 const url=(l,g)=>new URL(page(l,g).replace(/index\.html$/,''),siteUrl).href;
 function render(lang,game){
 const download=lang.startsWith('zh')?'':community.release;
 const t=strings[lang], home=!game, zh=lang==='zh-Hans', art=lang.startsWith('zh')?'zh':t.title.startsWith('PUKEY')?'ja':'en';
 const p='../'.repeat((game?1:0)+(zh?0:1)), a=p+media, root=game?'../index.html':'#top';
 const title=game?`${t.title} | PSP · ${t.beta} — XBBDYF`:`XBBDYF — PSP ${t.game} / ${t.app} / ${t.journal}`;
 const desc=esc(game?t.intro:t.author);
 const alt=locales.map(l=>`<link rel="alternate" hreflang="${l}" href="${url(l,game)}">`).join('\n');
 const routes=Object.fromEntries(locales.map(l=>[l,p+page(l,game).replace(/index\.html$/,'')]));
 const detect=zh?`<script>(${chooseLanguage})(${JSON.stringify(routes)})</script>`:'';
 const head=`<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${desc}"><meta name="theme-color" content="${home?'#f6f8ff':'#130919'}">
<link rel="canonical" href="${url(lang,game)}">${alt}<link rel="alternate" hreflang="x-default" href="${url('zh-Hans',game)}">
<link rel="alternate" type="application/rss+xml" title="XBBDYF" href="${p}feed.xml">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url(lang,game)}">
<meta property="og:type" content="website"><meta property="og:image" content="${new URL(media+(game&&zh?'psp.jpg':'share.jpg'),siteUrl).href}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${game?a+'skull.webp':p+'assets/mark.svg'}">
<link rel="preload" href="${a}${game?'toast':'night'}.webp" as="image" fetchpriority="high">
<link rel="preload" href="${p}assets/sora.woff2" as="font" type="font/woff2" crossorigin>
${detect}${home?themeInit:''}${css(p)}${game?`<link rel="stylesheet" href="${p}assets/shottrick.css?v=${hash('assets/shottrick.css')}">`:''}${js(p)}
</head><body class="${game?'bar':'studio'}" id="top"><a class="skip" href="#main">${t.skip}</a>`;
 const links=game?[[root,t.home],['#rules',t.rules],['#gallery',t.gallery],['#download',t.download]]:[['#top',t.home],['#projects',t.projects],['#blog',t.journal],['#about',t.about]];
 const header=`<header class="xb-head"><div class="shell">
 ${brand(root)}
 <nav id="navigation" aria-label="${t.menu}">${links.map(([href,label],i)=>`<a href="${href}" ${home&&!i?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
 <div class="utilities">
 ${home?`<a class="tool find" href="#blog" aria-label="${t.find}">${icon('search')}</a><a class="tool git" href="${github}" aria-label="GitHub">${icon('github')}</a><button class="tool switch" aria-label="${t.theme}">${icon('moon')}${icon('sun')}</button>`:`<a class="bar-back" href="${root}">${icon('prev')} ${t.home}</a>`}
 <details class="languages"><summary aria-label="${t.language}">${icon('globe')}<span>${alphabet[lang]}</span>${icon('down')}</summary>
 <div>${locales.map(l=>`<a hreflang="${l}" lang="${l}" href="${p}${page(l,game)}" ${l===lang?'aria-current="page"':''}>${alphabet[l]}</a>`).join('')}</div></details>
 <button class="tool hamburger" aria-label="${t.menu}" aria-expanded="false" aria-controls="navigation">${icon('menu')}${icon('close')}</button>
 </div></div></header>`;
 const film=lang.startsWith('zh')?'shottrick-540p.mp4':lang==='ja'?'shottrick-ja-540p.mp4':'shottrick-en-540p.mp4';
 const trailer=cls=>`<a class="btn ghost ${cls||''}" href="${a}${film}" data-film>${icon('play')}${t.trailer}</a>`;
 const tracks=locales.map(l=>`<track kind="subtitles" label="${alphabet[l]}" srclang="${l}" src="${a}sub/${l}.vtt"${l===lang&&!zh?' default':''}>`).join('');
 const player=`<dialog class="player" id="movie" aria-label="${t.trailer}"><div class="dialog-top"><strong>${t.title} <small>PSP</small></strong><button class="tool dismiss" aria-label="${t.close}" autofocus>${icon('close')}</button></div>
 <video width="960" height="540" controls preload="none" playsinline poster="${a}cover.webp" src="${a}${film}">${tracks}</video><div class="dialog-tail"><span>01:24 &nbsp; / &nbsp; 540p</span><a href="${a}${film}">${t.videoFail} ${icon('open')}</a></div></dialog>`;
 const logo=`<h1 class="game-logo logo-${art}"><img src="${a}title-${art}.webp" width="1080" height="${({zh:503,ja:641,en:626})[art]}" alt="${t.title}" fetchpriority="high"></h1>`;
 const badge=`<div class="release">${icon('pad')} PSP <b></b><i></i>${t.beta}</div>`;
 const footer=`<footer class="end"><div class="shell">${brand(root)}<span>© XBBDYF</span>
 <a href="${p}privacy/">${t.privacy}</a><a href="mailto:lspby@foxmail.com">${t.mail}</a>
 ${game?`<a href="${steam}">${t.steam} ${icon('open')}</a>`:`<a href="${p}retro/index.html">${t.retro}</a>`}<a class="tool up" href="#top" aria-label="${t.top}">${icon('top')}</a></div></footer>`;
 const arrows=`<button aria-label="${t.prev}" data-step="-1">${icon('prev')}</button><button aria-label="${t.next}" data-step="1">${icon('next')}</button>`;
 const cover=`<div class="hero-frame" data-carousel>
 <section class="slide night" aria-label="${t.title}">
 <div class="visual"></div><div class="slide-text">${badge}${logo}<p>${t.tag}</p>
 <div class="actions"><a class="btn primary" href="shottrick/index.html">${t.visit}${icon('next')}</a>${trailer()}</div></div>
 </section>
 ${['disc','wave'].map((style,i)=>`<section class="slide ${style}" hidden>
 <div class="visual"></div><div class="slide-text"><div class="release">${icon(i?'pad':'audio')} PSP <b></b>${i?t.story:t.app}</div>
 <h2>${i?t.note:'MELODY'}</h2><p>${i?t.noteLine:t.musicLine}</p>
 <a class="btn primary" href="${p}${i?'posts/7.html':'project/psp.html'}">${i?t.read:t.details} ${icon('next')}</a></div></section>`).join('')}
 <div class="slide-controls"><div class="switches">${[t.title,t.music,t.note].map((name,i)=>`<button aria-label="${name}" aria-pressed="${i===0}" data-index="${i}"><i></i></button>`).join('')}</div>
 <div class="arrows">${arrows}</div></div></div>`;
 const ice=require('./icey.cjs')(p,hash,lang);
 const spotlight=`<section class="block" id="projects">
 <div class="sect"><h2>${t.projects}</h2><small>PROJECTS</small></div>
 ${require('./puregirl.cjs').card(lang,p)}${ice?.card||""}<a href="${p}addiction/index.html?lang=${lang}" class="fu-banner"><small>FU HUA　 /　 PSP-1000</small><strong>[A]ddiction</strong><span>▶　04:09　·　540p60　↗</span></a><div class="spotlight">
 ${[[t.game,t.title,'shottrick/index.html','feature'],[t.app,'MELODY · '+t.music,p+'project/psp.html','disc'],[t.story,t.note,p+'posts/7.html','wave']].map(([kind,name,href,style],i)=>`<article class="focus ${style}">
 <a href="${href}"><div class="still"><div class="visual"></div>${i===1?'<strong>MELODY<small>MUSIC PLAYER</small></strong>':''}${i===2?'<span class="xmb" aria-hidden="true">△ ○ × □</span>':''}</div>
 <div class="caption"><small>${kind} <i></i> PSP</small><h3>${name} ${icon('open')}</h3></div></a>
 ${!i?`<a href="${a}${film}" class="play-chip" data-film aria-label="${t.trailer}">${icon('play')} 01:24</a>`:''}</article>`).join('')}
 </div></section>`;
 const journal=`<section class="block" id="blog"><div class="sect"><h2>${t.journal}</h2><small>JOURNAL</small><a href="${p}feed.xml" aria-label="${t.rss}">RSS ${icon('open')}</a></div>
 <div class="journals"><div class="entries">
 <div class="toolbar"><select aria-label="${t.journal}"><option value="">${t.all}</option>${[...new Set(articles.map(x=>x.category))].map(k=>`<option>${esc(k)}</option>`).join('')}</select>
 <label>${icon('search')}<input type="search" id="search" placeholder="${t.find}" aria-label="${t.find}"></label></div>
 ${zh?'':`<p class="note-lang">${t.notesLang}</p>`}<output id="total" hidden>${t.count} <b></b></output>
 ${articles.map(x=>`<article lang="zh-Hans" class="post-card row" data-category="${esc(x.category)}" data-search="${esc([x.title,x.category,x.summary].join(' '))}"><a href="${p}posts/${x.id}.html"><time datetime="${x.date}">${x.date.replaceAll('-','.')}</time><h3>${esc(x.title)}</h3><span>${esc(x.category)}</span>${icon('open')}</a></article>`).join('\n')}
 <div class="no-results" hidden>${t.empty} <button class="reset">${t.reset}</button></div></div>
 <aside id="about"><img src="${p}${avatar.src}" width="76" height="76" alt="" loading="lazy"><h2>XBBDYF</h2><p>${t.author}</p><div><a href="${github}">GitHub ${icon('open')}</a><a href="mailto:lspby@foxmail.com">${t.mail} ${icon('open')}</a></div>
 <details class="tunes"><summary>${icon('audio')} ${t.audio} ${icon('down')}</summary><select aria-label="${t.audio}">
 ${['心予報','Oh! Susanna','Montagem pitty','天天天国地獄国 (feat. ななひら & P丸様。)'].map(n=>`<option value="${p}music/${n}.mp3">${n}</option>`).join('')}</select>
 <button data-play="${t.play}" data-pause="${t.pause}">${t.play}</button><audio controls preload="none" hidden></audio><span hidden>${t.failed}</span></details></aside></div></section>`;
 const gamePage=`<section class="marquee"><div class="visual"></div>
 <div class="shell"><div class="bill">${badge}${logo}
 <p>${t.tag}</p><div class="actions"><a class="btn primary" href="#download">${icon('download')} ${download?t.download:t.get}</a>${trailer()}</div></div>
 <a class="scroll" aria-label="${t.rules}" href="#rules">SCROLL ${icon('down')}</a></div></section>
 <section id="rules" class="shell chapters">
 <div class="croupier"><div class="arc"></div><img width="820" height="814" src="${a}femme.webp" alt="" loading="lazy"></div>
 <div class="plot"><small>01 &nbsp;/&nbsp; HOW TO PLAY</small><h2>${t.rules}</h2><p>${t.intro}</p>
 ${t.mechanics.map(([name,text],i)=>`<details name="rules" ${!i?'open':''}><summary><i>0${i+1}</i>${name}${icon('down')}</summary><p>${text}</p></details>`).join('')}</div></section>
 <div class="numbers"><div class="shell">${t.stats.map((v,i)=>`<div><strong>${[11,35,15][i]}</strong>${v}</div>`).join('')}</div></div>
 <section id="gallery" class="shell"><small>02 &nbsp;/&nbsp; PSP GALLERY</small><h2>${t.gallery}</h2>
 <div class="screens">${t.galleryText.map((name,i)=>`<a href="${a}screen${i}.webp"><img src="${a}screen${i}.webp" alt="${name}" width="480" height="272" loading="lazy"><span>${name} ${icon('expand')}</span></a>`).join('')}</div></section>
 <dialog id="zoom" aria-label="${t.gallery}"><div class="dialog-top"><strong></strong><button class="tool dismiss" aria-label="${t.close}" autofocus>${icon('close')}</button></div><img alt="" width="480" height="272" loading="lazy"><div class="arrows">${arrows}</div></dialog>
 <section id="download"><div class="shell"><div class="pack"><small>03 &nbsp;/&nbsp; β0.1.9 · ZIP 287.87 MiB</small><h2>${download?t.download:t.get}</h2>
 ${download?`<a class="release-zip" href="#discussion" data-unlock>${unlock[lang]||unlock[lang.split("-")[0]]} ↓</a>
 <div hidden data-reward><a class="release-zip" data-release>${icon('github')} ${t.download} · GitHub ↗</a></div>`:`<p>${t.join}</p><div class="ticket"><div><span><a href="${community.invite}" target="_blank" rel="noopener">${t.group} ↗</a></span><strong>${community.group}</strong></div><button data-copy="${t.copy}" data-done="${t.copied}" data-manual="${t.select}">${icon('copy')}<span>${t.copy}</span></button></div><output class="copy-result"></output>`}
 <details><summary>${t.install} ${icon('down')}</summary><p>${t.setup}</p><p>${t.path}<code>PSP/GAME/SHOTTRIK/EBOOT.PBP</code></p></details>
 <details><summary>${t.languages} ${icon('down')}</summary><p>${Object.values(alphabet).join(' · ')}</p><p>${t.voice}</p></details></div>
 <div class="edition"><img width="1350" height="641" src="${a}duel.webp" alt="PSP" loading="lazy">
 <dl>${[[t.platform,'PSP-1000'],[t.size,'≈ 399 MiB'],[t.original,'Alliance Arts / WHO YOU'],[t.port,'XBBDYF · 洗不白的衣服']].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div></div></section>
 <div class="fine shell"><p>${t.warning}</p><p>© Alliance Arts Inc.</p></div>`;
 const html=head+header+'<main id="main">'+(game?gamePage:'<div class="shell">'+cover+spotlight+journal+'</div>')+'</main>'+footer+player+'</body></html>\n';
 return community.mount(ice.wrap(html),p,game?'shottrick':'board',hash);
 }
 const validate=(value,ref,key)=>{
  if(Array.isArray(ref)){if(value?.length!==ref.length)throw new Error(key);ref.forEach((v,i)=>validate(value[i],v,key+i));}
  else if(typeof value!=='string'||!value.trim())throw new Error('Missing '+key);
 };
 for (const l of locales){
   const t=strings[l];
   for(const k of Object.keys(strings.en))validate(t[k],strings.en[k],l+'.'+k);
   write(media+'sub/'+l+'.vtt','WEBVTT\n\n'+times.map((v,i)=>v.replace(' ',' --> ')+'\n'+t.caption[i]).join('\n\n')+'\n');
   for(const g of [false,true])write(page(l,g),render(l,g));
 }
}
module.exports={generate,locales,page};
