/* Shared static Markdown pipeline for both blog editions. */
'use strict';
const {marked,Marked}=require('../js/marked.min.js');
const {renderMermaid}=require('./mermaid.cjs');
const highlight=require('../js/highlight.min.js');
const katex=require('./katex.min.js'); // KaTeX 0.16.22, MIT. Emit native MathML only.
const math=(source,displayMode)=>katex.renderToString(source,{
  displayMode,output:'mathml',trust:false,strict:'error'
});
const parser=new Marked({extensions:[{
  name:'inlineFormula',level:'inline',
  start(src){return src.indexOf('$');},
  tokenizer(src){
    const m=/^\$(?![\s$])((?:\\.|[^$\\\n])+?)(?<!\s)\$(?!\d)/.exec(src);
    if(m)return {type:'inlineFormula',raw:m[0],text:m[1]};
  },
  renderer(token){return math(token.text,false);}
},{
  name:'displayFormula',level:'block',
  start(src){return src.indexOf('\n$$');},
  tokenizer(src){
    const m=/^\$\$[ \t]*\n([\s\S]+?)\n\$\$[ \t]*(?:\n|$)/.exec(src);
    if(m)return {type:'displayFormula',raw:m[0],text:m[1]};
  },
  renderer(token){return '<div class="md-math" tabindex="0">'+math(token.text,true)+'</div>\n';}
}]});
function renderMarkdown(source) {
  const renderer = new marked.Renderer();
  const code = renderer.code, paragraph = renderer.paragraph;
  let index = 0;
  renderer.code = function(token) {
    const lang=token.lang?.trim().split(/\s+/)[0];
    if(lang==='mermaid')return renderMermaid(token.text, ++index);
    if(!lang || !/^[\w+-]+$/.test(lang) || !highlight.getLanguage(lang))return code.call(this,token);
    const body=highlight.highlight(token.text,{language:lang}).value;
    return '<pre class="md-code" tabindex="0"><code class="language-'+lang+'">'+body+'</code></pre>\n';
  };
  // A standalone titled image gets a permanent caption. Preserve inline images,
  // links, and paragraphs in the original posts exactly as marked produces them.
  renderer.paragraph = function(token) {
    const items = token.tokens.filter(t => t.type !== 'text' || t.text.trim());
    if (items.length && items.every(t => t.type === 'image' && t.title)) {
      const images = items.map(item => `<figure class="md-photo">${this.image(item)}<figcaption>${marked.parseInline(item.title.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'))}</figcaption></figure>`);
      return (images.length===1 ? images[0] : `<div class="md-pair">${images.join('')}</div>`)+'\n';
    }
    return paragraph.call(this, token);
  };
  return parser.parse(source, {gfm:true, renderer});
}
function readingTools(html,toc,prefix,hash){
  if(!/mermaid-diagram|md-photo|md-code|<math|<table/.test(html))return ['',''];
  const css='<link rel="stylesheet" href="'+prefix+'assets/diagrams.css?v='+hash('assets/diagrams.css')+'">';
  const js='<script defer src="'+prefix+'assets/reader.js?v='+hash('assets/reader.js')+'"></script>';
  const links=toc.map(t=>'<a href="#'+t.id+'">'+t.text+'</a>').join('');
  return [css+js,toc.length>3?'<details class="md-nav"><summary>文章目录</summary>'+links+'</details>':''];
}
// Screenshots can keep their original pixels without going through the photo optimizer.
function pngSize(file){
  if(!/\.png$/i.test(file))return;
  const fs=require('node:fs'), header=Buffer.alloc(24);
  const fd=fs.openSync(file,'r');
  try {
    if(fs.readSync(fd,header,0,24,0)===24 && header.readUInt32BE(0)===0x89504e47)
      return {width:header.readUInt32BE(16),height:header.readUInt32BE(20)};
  } finally {fs.closeSync(fd);}
}
module.exports={renderMarkdown,readingTools,pngSize};
