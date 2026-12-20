/* Static, dependency-free subset of Mermaid for the two journal editions.
 * Keep the grammar deliberately small. Never silently drop unknown steps.
 * Layout is computed at build time. Labels are plain text, including <br/>. */
'use strict';
const escape = s => String(s).replace(/[&<>"']/g, c => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[c]);
const lines = text => text.trim().replace(/^"(.*)"$/, '$1').split(/<br\s*\/?>/i).map(s => s.trim());
const width = text => Math.ceil([...text].reduce((n, c) => n + (c.charCodeAt(0) > 255 ? 16 : 9), 0));
function label(text, x, y, cls = '') {
  const parts = lines(text);
  return parts.map((s, i) => `<text class="${cls}" x="${x}" y="${y + 20 * (i - (parts.length - 1)/2)}" text-anchor="middle" dy=".35em">${escape(s)}</text>`).join('');
}
function arrow(id, d, dashed = false) {
  return `<path class="md-route" d="${d}"${dashed ? ' stroke-dasharray="5 4"' : ''} marker-end="url(#${id})"/>`;
}
function parseFlow(rows) {
  const nodes = new Map(), edges = [];
  function node(expr) {
    const m = expr.match(/^([a-zA-Z_][\w-]*)\s*(?:\[(.+)\]|\{(.+)\}|\(\((.+)\)\))?$/);
    if (!m) throw Error(`Invalid diagram node: ${expr}`);
    const [,id,box,test,round] = m;
    if (!nodes.has(id)) nodes.set(id, {id, text:id, rank:0, children:[], degree:0});
    const n = nodes.get(id);
    if (box || test || round) Object.assign(n, {text:box || test || round, test:!!test, round:!!round});
    return n;
  }
  for (const row of rows) {
    const parts = row.replace(/;$/, '').split(/\s*(-->|-\.->|==>|--\s+[^\[\]{}]+?\s+-->)\s*/);
    let from = node(parts[0]);
    for (let i=1; i<parts.length; i+=2) {
      const op = parts[i], [,branch,expr] = parts[i+1].match(/^(?:\|([^|]+)\|\s*)?(.+)$/);
      const to = node(expr), text = branch || (op.startsWith('-- ') ? op.slice(2,-3).trim() : '');
      edges.push({from, to, text, dashed: op === '-.->'});
      from.children.push(to); to.degree++; from = to;
    }
  }
  const queue = [...nodes.values()].filter(n => !n.degree);
  for (const n of queue) for (const child of n.children) {
    child.rank = Math.max(child.rank, n.rank + 1);
    if (--child.degree === 0) queue.push(child);
  }
  if (!nodes.size || nodes.size !== queue.length) throw Error('Flowcharts need at least one node and no cycles');
  const layers = [];
  for (const n of nodes.values()) (layers[n.rank] ||= []).push(n);
  return {layers, edges, nodes: [...nodes.values()]};
}
function flow(rows, direction, id) {
  const {layers, edges, nodes} = parseFlow(rows);
  const across = ['LR','RL'].includes(direction);
  if (['RL','BT'].includes(direction)) layers.reverse();
  const pad = 9, gap = across ? 24 : 13;
  const between = across ? Math.max(44,...edges.map(e => width(e.text)+30)) : (edges.some(e => e.text) ? 54 : 36);
  for (const n of nodes) {
    const parts = lines(n.text);
    n.w = Math.max(88, Math.max(...parts.map(width)) + (n.test ? 70 : 20));
    n.h = (n.test ? 54 : 28) + parts.length*20;
  }
  const along = across ? 'w' : 'h', cross = across ? 'h' : 'w';
  const lengths = layers.map(row => row.reduce((s,n) => s+n[cross],gap*(row.length-1)));
  const span = Math.max(...lengths) + 2*pad;
  let cursor = pad;
  layers.forEach((row,j) => {
    let p = (span-lengths[j])/2;
    const breadth = Math.max(...row.map(n=>n[along]));
    for (const n of row) {
      n.x = across ? cursor+breadth/2 : p+n.w/2;
      n.y = across ? p+n.h/2 : cursor+breadth/2;
      p += n[cross]+gap;
    }
    cursor += breadth+between;
  });
  const depth = cursor-between+pad;
  let svg = '', edgeText = '';
  for (const {from:a,to:b,text,dashed} of edges) {
    // Crossing an intermediate rank would draw through a node. Ask for an explicit step.
    if (Math.abs(b.rank-a.rank)!==1) throw Error(`Split the long edge ${a.id} → ${b.id} into adjacent steps`);
    const sign = ['RL','BT'].includes(direction) ? -1 : 1;
    const x1 = a.x + (across ? sign*a.w/2 : 0), y1 = a.y + (across ? 0 : sign*a.h/2);
    const x2 = b.x - (across ? sign*(b.w/2+2) : 0), y2 = b.y - (across ? 0 : sign*(b.h/2+2));
    const x = (x1+x2)/2, y = (y1+y2)/2;
    const bend = across ? `${x} ${y1} ${x} ${y2}` : `${x1} ${y} ${x2} ${y}`;
    svg += arrow(id,`M${x1} ${y1} C${bend} ${x2} ${y2}`,dashed);
    if (text) edgeText += label(text,x,y,'md-branch');
  }
  for (const n of nodes) {
    const {x,y,w,h} = n;
    svg += n.test ? `<polygon class="md-question" points="${x},${y-h/2} ${x+w/2},${y} ${x},${y+h/2} ${x-w/2},${y}"/>`
      : `<rect class="md-node" x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="${n.round?h/2:7}"/>`;
    svg += label(n.text,x,y);
  }
  return {w:across?depth:span, h:across?span:depth, svg:svg+edgeText,
    alt:edges.map(e=>`${e.from.text} → ${e.text ? e.text+' → ' : ''}${e.to.text}`).join('。')};
}
function sequence(rows, id) {
  const names = new Map(), messages = [];
  let numbered = false;
  for (const row of rows) {
    if (row==='autonumber') {numbered = true; continue;}
    const p = row.match(/^(?:participant|actor)\s+(\w+)(?:\s+as\s+(.+))?$/);
    if (p) {names.set(p[1], p[2] || p[1]); continue;}
    const m = row.match(/^(\w+)\s*(--?>>?)\s*(\w+)\s*:\s*(.+)$/);
    if (!m) throw Error(`Unsupported sequence step: ${row}`);
    const [,a,op,b,text] = m;
    for (const key of [a,b]) if (!names.has(key)) names.set(key,key);
    messages.push({a,b,text:(numbered?`${messages.length+1}. `:'')+text, dashed:op.startsWith('--')});
  }
  if (!messages.length) throw Error('Expected sequence messages');
  const keys = [...names.keys()], actorWidth = Math.max(98,...[...names.values()].map(t=>width(t)+24));
  let space = actorWidth+24, extra=0;
  for(const {a,b,text} of messages) {
    const distance = Math.abs(keys.indexOf(a)-keys.indexOf(b));
    const length = Math.max(...lines(text).map(width));
    if (!distance && keys.length===1) extra = Math.max(extra, length+36);
    else space = Math.max(space, Math.ceil((length+(distance?30:48))/(distance||1)));
  }
  const x = key => 12+actorWidth/2+keys.indexOf(key)*space;
  const w = x(keys.at(-1))+Math.max(actorWidth/2,extra)+12;
  let svg='', y=56;
  for (const {a,b,text,dashed} of messages) {
    const h = lines(text).length*20;
    if (a===b) {
      const center=y+14+h/2;
      // Point the last participant's self-loop inward on narrow screens.
      const side=keys.length>1 && a===keys.at(-1) ? -1 : 1;
      svg+=arrow(id,`M${x(a)} ${center-12} h${24*side} v24 H${x(a)+2*side}`,dashed);
      svg+=label(text,x(a)+side*(36+Math.max(...lines(text).map(width))/2),center,'md-msg');
    } else {
      svg+=label(text,(x(a)+x(b))/2,y+8+h/2,'md-msg');
      svg+=arrow(id,`M${x(a)} ${y+h+16} H${x(b)-2*Math.sign(x(b)-x(a))}`,dashed);
    }
    y+=h+30;
  }
  let people='';
  for (const [key,text] of names) {
    people+=`<path class="md-lifeline" d="M${x(key)} 50 V${y}"/><rect class="md-node" x="${x(key)-actorWidth/2}" y="10" width="${actorWidth}" height="40" rx="6"/>`;
    people+=label(text,x(key),30);
  }
  return {w,h:y+10,svg:people+svg,alt:messages.map(m=>`${names.get(m.a)} → ${names.get(m.b)}，${m.text}`).join('。')};
}
function renderMermaid(source, index) {
  const rows=source.split(/\r?\n/).map(t=>t.trim()).filter(t=>t && !t.startsWith('%%'));
  const head=rows.shift(), match=/^(?:flowchart|graph)\s+(TD|TB|LR|RL|BT)$/.exec(head);
  if (!match && head!=='sequenceDiagram') throw Error(`Unsupported Mermaid diagram: ${head}`);
  const caption=source.match(/^\s*%%\s*title\s+(.+)$/m)?.[1] || (match?'流程图':'时序图');
  const id=`md-arrow-${index}`;
  const {w,h,svg,alt}=match?flow(rows,match[1],id):sequence(rows,id);
  return `<figure class="mermaid-diagram"><figcaption id="md-caption-${index}">${escape(caption)}</figcaption>`+
    `<div class="md-scroll" tabindex="0" role="group" aria-labelledby="md-caption-${index}"><svg role="img" aria-labelledby="md-caption-${index} md-desc-${index}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="min-width:${Math.ceil(w*.92)}px">`+
    `<desc id="md-desc-${index}">${escape(alt.replace(/<br\s*\/?>/gi,' '))}</desc><defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10Z"/></marker></defs>${svg}</svg></div></figure>\n`;
}
module.exports = {renderMermaid};
