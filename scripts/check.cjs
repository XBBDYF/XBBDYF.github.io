// Build-output checks: node scripts/check.cjs
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8').replace(/^\uFEFF/,'');
const {locales,page}=require('./studio.cjs');
const posts=JSON.parse(read('articles/list.json')).map(a=>`posts/${a.id}.html`);
const files=[...locales.flatMap(l=>[page(l,false),page(l,true)]), ...posts];
let references=0;
for(const file of files){
 const html=read(file);
 assert.equal((html.match(/<h1\b/g)||[]).length,1,`${file}: one main heading`);
 assert.ok(!/cdnjs|<script[^>]+(?:marked|highlight|particles)/.test(html),`${file}: no runtime CDN or Markdown dependency`);
 for(const [,url] of html.matchAll(/(?:href|src|poster)="([^"]+)"/g)){
  if(/^(?:https?:|mailto:|data:|tel:)/.test(url))continue;
  const [pathname,fragment]=url.split('#');
  const target=path.resolve(root,pathname.startsWith('/')?'.':path.dirname(file),decodeURIComponent(pathname.split('?')[0].replace(/^\//,'')||(pathname==='/'?'.':path.basename(file))));
  assert.ok(target===root||target.startsWith(root+path.sep),`Outside root: ${url}`);
  assert.ok(fs.existsSync(target),`${file}: missing ${url}`);
  if(fragment){
   let anchorTarget=target;
   if(fs.statSync(target).isDirectory())anchorTarget=path.join(target,'index.html');
   if(anchorTarget===path.join(root,'icey','index.html'))anchorTarget=path.join(root,'icey','launch.html');
   const contents=fs.readFileSync(anchorTarget,'utf8');
   assert.ok(contents.includes(`id="${fragment}"`),`${file}: missing anchor ${url}`);
  }
  references++;
 }
 for(const [,attrs] of html.matchAll(/<img\b([^>]+)>/g)){
  assert.ok(/\bwidth="\d+"/.test(attrs)&&/\bheight="\d+"/.test(attrs),`${file}: image dimensions`);
  const title=/src="[^"]*shottrick\/title-[a-z]+\.webp"/.test(attrs);
  if(title) assert.ok(attrs.includes('fetchpriority="high"'), 'Prioritize the cover logo');
  else assert.ok(/loading="lazy"/.test(attrs),`${file}: lazy image loading`);
 }
 for(const [,attrs] of html.matchAll(/<video\b([^>]+)>/g))assert.ok(/preload="none"/.test(attrs),`${file}: video downloads are opt-in`);
}
const homepage=read('index.html');
assert.equal((homepage.match(/class="post-card /g)||[]).length,posts.length,'Static article cards exist without JS');
assert.ok(!/<audio[^>]+src=/.test(homepage),'Audio is not loaded until Play');
assert.ok(!read('assets/site.js').includes('fetch('),'Interactions require no API requests');
assert.ok(!/url\(https?:/.test(read('assets/site.css')),'No remote fonts or backgrounds');
assert.ok(read('posts/5.html').includes('-body.webp'),'Chinese-named article JPEG uses optimized WebP');
assert.ok(read('posts/5.html').includes('width="1400" height="884"'),'Chinese-named images have intrinsic dimensions');
const feed=read('feed.xml');
assert.equal((feed.match(/<item>/g)||[]).length,posts.length,'RSS includes every article');
assert.ok(!/<link>(?!https?:)/.test(feed),'RSS links are absolute');
function cache(file,html){
 const expected=require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex').slice(0,10);
 assert.ok(html.includes(`${file}?v=${expected}`),`${file}: cache version is current; rebuild if stale`);
}
for(const file of posts)for(const f of ['site.css','site.js','reading.css'])cache('assets/'+f,read(file));
for(const l of locales){
 const cues=read('assets/shottrick/sub/'+l+'.vtt');
 assert.ok(cues.startsWith('WEBVTT'));
 assert.equal(cues.split(' --> ').length-1,13,'All dialogue is subtitled');
 for(const isGame of [false,true]){
  const html=read(page(l,isGame));
  assert.equal((html.match(/<dialog id="icey"/g)||[]).length,1,page(l,isGame));
  assert.ok(html.includes('data-api="'+require('./community.cjs').api+'"><span aria-hidden="true">♡'),page(l,isGame));
  for(const f of ['icey.js','icey.css'])cache('assets/'+f,html);
  assert.ok(html.includes('<html lang="'+l+'">'));
  for(const f of ['studio.js','studio.css'])cache('assets/'+f,html);
  if(isGame){
   cache('assets/shottrick.css',html);
   const release=require('./community.cjs').release;
   const direct=!!release&&!l.startsWith('zh');
   assert.equal(html.includes('data-unlock'),direct);
   assert.equal(html.includes('data-reward'),direct);
   assert.equal(html.includes('<strong>909559207</strong>'),!direct);
   if(release)assert.ok(!html.includes(release));
   if(direct)assert.ok(html.includes('data-release')&&!html.includes('class="ticket"'),l+' GitHub download text');
   assert.ok(!html.includes('1103558445'));
   assert.ok(html.includes('PSP/GAME/SHOTTRIK/EBOOT.PBP'));
  }else{
   assert.equal((html.match(/class="post-card /g)||[]).length,posts.length);
   assert.ok(!/<audio[^>]+src=/.test(html));
  }
  const pv=l.startsWith('zh')?'shottrick-540p.mp4':l==='ja'?'shottrick-ja-540p.mp4':'shottrick-en-540p.mp4';
  const videos=html.match(/shottrick(?:-en|-ja)?-540p\.mp4/g);
  assert.ok(videos?.length>=3 && videos.every(file=>file===pv),l+' trailer links');
  assert.equal((html.match(/<track /g)||[]).length,locales.length);
  for(const k of locales)assert.ok(html.includes('srclang="'+k+'"'));
 }
}
for(const f of ['studio.css','shottrick.css','reading.css']){
 for(const match of read('assets/'+f).matchAll(/url\(([^)]+)\)/g))assert.ok(fs.existsSync(path.join(root,'assets',match[1])),match[1]);
}
if (fs.existsSync(path.join(root,'scripts/markdown.cjs'))) {
  const { renderMarkdown }=require('./markdown.cjs');
  const fixture=renderMarkdown('![a](a.webp "A") ![b](b.webp "B")\n\n~~~mermaid\nflowchart LR\n A --> B\n~~~');
  assert.ok(fixture.includes('md-pair') && fixture.includes('<figcaption>') && fixture.includes('mermaid-diagram'),'Article captions and flowcharts');
  const formulas=renderMarkdown('$x^2$\n\n$$\n\\frac{1}{2}\n$$\n\n~~~c\nint i = 1; // $x$\n~~~');
  assert.equal((formulas.match(/<math\b/g)||[]).length,2);
  assert.ok(formulas.includes('<mfrac>') && formulas.includes('hljs-type') && formulas.includes('// $x$'));
  assert.ok(renderMarkdown('~~~mermaid\nsequenceDiagram\nA->>B: test\n~~~').includes('md-lifeline'));
  assert.throws(()=>renderMarkdown('~~~mermaid\ngraph TD\nA --> B --> A\n~~~'),/cycles/);
}
console.log(`PASS: ${files.length} generated pages, ${references} local references, image dimensions, opt-in media, static content, RSS, cache versions.`);
