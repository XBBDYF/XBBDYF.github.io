const api='https://101.34.205.78',root='/icey/';
const q=s=>document.querySelector(s),d=q('dialog'),v=q('dialog video');
const loop=q('#loop'),mini=q('.xmb video');
if(matchMedia('(prefers-reduced-motion:reduce)').matches){mini.autoplay=false;mini.pause()}
function label(){loop.textContent=mini.paused?'播放动图 ▶':'暂停动图 Ⅱ'}
mini.onplay=mini.onpause=label;label();
loop.onclick=()=>mini.paused?mini.play():mini.pause();
document.querySelectorAll('[data-video]').forEach(b=>b.onclick=()=>{
 q('dialog b').textContent=b.textContent;v.src=root+b.dataset.video;d.showModal();v.play().catch(()=>{});
});
q('dialog button').onclick=()=>d.close();d.onclose=()=>{v.pause();v.removeAttribute('src');v.load()};
let turns=0;
q('#back').onclick=()=>{q('#line').textContent=['「等等，右边。你刚才按的是左边。」','「这里真的没有隐藏结局。你怎么还按？」','「……好吧。你赢了。这次换我跟着你走。」'][turns++%3]};
q('#next').onclick=()=>q('#line').textContent='「很好。现在，把剑握紧。」';
function tabs(id,choose){
 const buttons=[...q(id).children];
 buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));choose(i)});
 buttons[0].click();
}
tabs('#layouts',i=>{
 const light=['○','□','□'][i],dash=['□','R','○'][i],use=['R','○','R'][i];
 const seq=(...keys)=>keys.join(' → ');
 const rows=[['跳跃','×'],['轻攻击 / 重攻击',light+' / △'],['闪现',dash],['交互、近闪反击',use],['震荡',seq(light,'△')],['迭影（空）',seq('×',light,light,'△','△')],['湍流','L + '+light],['流场','L + △']];
 q('#moves').innerHTML=rows.map(([name,keys])=>'<div class="move">'+name+'<kbd>'+keys+'</kbd></div>').join('');
 q('#combo').href=root+'evidence/combos-'+['mobile','classic','swap'][i]+'.png';
});
const group=q('#qq strong').textContent;
q('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(group);q('#copy').textContent='已复制 ✓'}catch{getSelection().selectAllChildren(q('#qq strong'))}};
const choices=[
 ['PSP 精简整包','推荐 PSP-1000 等实机。标准贴图，解压约 709 MiB。将 ZIP 中的 PSP 文件夹合并至记忆棒根目录，检查 PSP/GAME/ICEYTEST/EBOOT.PBP。',[2]],
 ['PSP 完整整包','支持三档贴图，展开约 1.82 GiB。合并 PSP 文件夹到模拟记忆棒根目录，避免出现 PSP/PSP。',[4]],
 ['PS Vita 原生版','预留约 3 GB，备份 ux0:data/ICEYPSV01/ 后用 VitaShell 安装一个 VPK。三者只需选一个，首次启动封面不同，均可切换三种语言。',[5,6,7]],
 ['只更新已有安装','旧版 V1.0.0 的 PSP 和 Adrenaline 用户用门修复包覆盖 EBOOT.PBP。0.8.4 用户按原版本选更新包，同时覆盖 EBOOT.PBP、view.bin、cover.bin。PS Vita 请用完整 VPK。更新后从标题继续，不要直接读旧即时快照。',[0,1,3]]
];
const names=['V1.0.0 · 浮桥与隐藏门修复','0.8.4 精简版更新','PSP 精简版','0.8.4 完整版更新','PSP 完整版','中文封面','英文封面','日文封面'];
let packs=[],device=0,unlocked=false,request=0;
const rule={value:document.documentElement.lang.startsWith('zh')?'zh':'en'},result=q('#result');
function render(){
 const direct=rule.value==='en';
 q('#qq').hidden=direct;q('#gate').hidden=!direct||unlocked;
 const [title,guide,ids]=choices[device];
 q('#guide').innerHTML='<h3>'+title+'</h3><p>'+guide+'</p>';
 for(const id of ids){
  const file=packs[id];if(!file)continue;
  const row=document.createElement('div');row.className='package';
  const name=file.name.split('/').pop();
  row.innerHTML='<div><b>'+names[id]+'</b><code>'+name+'</code></div><strong>'+(file.size/1048576).toFixed(2)+' MiB</strong>';
  if(direct&&unlocked){
   const link=document.createElement('button');link.className='solid';link.textContent='Download ↓';
   link.onclick=()=>{if(unlocked&&rule.value==='en')location.assign('https://github.com/XBBDYF/XBBDYF.github.io/releases/download/icey-v1.0.0/'+encodeURIComponent(name))};
   row.append(link);
  }
  q('#guide').append(row);
 }
}
let active='';
async function check({jump=false,member=''}={}){
 const n=++request;active=member;unlocked=false;render();
 if(rule.value!=='en'||!active)return;
 try{
  let before='';
  while(n===request){
   const r=await fetch(api+'/api/comments/post-icey'+before,{cache:'no-store'});
   if(!r.ok)throw Error();
   const {items,more}=await r.json();
   if(n!==request)return;
   if(items.some(m=>m.name===active)){
    unlocked=true;render();
    if(jump)q('#download').scrollIntoView();
    return;
   }
   if(!more||!items.length)return;
   before='?before='+items.at(-1).id;
  }
 }catch{result.textContent='暂时无法确认评论状态。'}
}
document.addEventListener('icey-access',e=>check(e.detail));
tabs('#devices',i=>{device=i;render()});
fetch(root+'packs.json').then(r=>r.json()).then(data=>{packs=data;render()}).catch(()=>result.textContent='安装清单读取失败');
