const api='https://101.34.205.78',root='/icey/';
const language=(document.documentElement.lang||'zh-Hans').toLowerCase();
const localeKey=/^zh-(hant|tw|hk|mo)/.test(language)?'zh-Hant':language.split('-')[0];
async function applyLocale(){
 let L;
 if(localeKey==='zh')return;
 try{L=await fetch(root+'locales/'+(localeKey==='pt'? 'pt-BR':localeKey)+'.json?v=101').then(r=>r.ok?r.json():null)}catch{}
 if(!L)return;
 for(const key of ['fix','extra','test'])q('#vita-'+key).textContent=L['vita_'+key];
 q('header a[href="#download"]').textContent=L.download+' ↓';
 choices[2][1]=L.installVita;
 if(localeKey==='zh-Hant'){render();return}
 Object.assign(L,{who:L.question,combo:L.try,which:L.device,psp:L.hardware,vita:L.native,updates:L.update,pspLite:L.lite,pspFull:L.full,yourTurn:L.speak,yourText:L.share,storyText:L.intro,downloadText:L.free,comboText:L.layout,languageText:L.language});
 document.documentElement.lang=localeKey;
 const text=(s,k)=>{const e=q(s);if(e&&L[k])e.textContent=L[k]};
 document.querySelectorAll('[data-nav]').forEach(e=>e.textContent=L[e.dataset.nav]||e.textContent);
 text('header h2','who'); text('header p','voice'); text('.choice p','arrow');
 text('#back','back');text('#next','follow');text('#story h2','story');text('#story>p','storyText');
 text('.split h2','pocket');text('.split>div>p','pocketText');text('.split>div>p:nth-of-type(2)','languageText');
 text('#loop','pause');text('#keys h2','combo');text('#keys>p','comboText');
 text('#download h2','which');text('#download>p','downloadText');
 text('#gate p','gate');text('#gate a','comments');text('#faq h2','faq');text('section:last-of-type h2','yourTurn');text('section:last-of-type>p','yourText');
 const summaries=['nameQ','bridgeQ','doorQ','vitaQ'],answers=['nameA','bridgeA','doorA','vitaA'];
 document.querySelectorAll('#faq summary').forEach((e,i)=>{if(L[summaries[i]])e.textContent=L[summaries[i]]});
 document.querySelectorAll('#faq details').forEach((e,i)=>{
  if(!L[answers[i]])return;
  e.innerHTML='<summary>'+L[summaries[i]]+'</summary>'+L[answers[i]];
  if(i===2)e.innerHTML+='<br><button class="link" data-video="preview/Gate-compare.mp4">▶ '+(L.demo||'Before and after')+'</button>';
 });
 const sectionLabels=['01 / THE OTHER WAY','02 / IN YOUR POCKET','03 / CONTROLS','04 / DOWNLOAD','05 / FAQ','06 / COMMENTS'];
 document.querySelectorAll('main section:not(.choice) small').forEach((e,i)=>{if(!e.closest('#download'))e.textContent=sectionLabels[i]||e.textContent});
 document.querySelectorAll('#layouts button').forEach((e,i)=>e.textContent=[L.mobile,L.classic,L.swap][i]);
 document.querySelectorAll('#devices button').forEach((e,i)=>e.textContent=[L.hardware,'PPSSPP / Adrenaline','PS Vita 1.0.1','PSP · '+L.update][i]);
 const title=document.querySelector('title');if(title)title.textContent='ICEY · PSP v1.0.0 · PS Vita v1.0.1';
 window.iceLocale=L;
 for(const [i,key] of ['Lite','Full','Vita','Update'].entries()){
  choices[i][0]=[L.lite,L.full,L.native+' v1.0.1','PSP · '+L.update][i];
  choices[i][1]=L['install'+key];
 }
 names.splice(0,6,L.fix,'0.8.4 · '+L.lite,L.lite,'0.8.4 · '+L.full,L.full,'PS Vita v1.0.1');
 render();

}
const q=s=>document.querySelector(s),d=q('#player')||q('dialog'),v=d.querySelector('video');
const afterCopy={
 'zh-Hant':['老馬的《艾希：續》','這次換成了女旁白。要是她也讓你往右走，你還會先往左試試嗎？喜歡《艾希》的朋友，幫我個忙，去 Steam 把老馬他們的續作加入願望清單吧！','去 Steam 加願望清單','春節前我可能還會給掌機版《艾希》做點新內容。內容和日期都還沒定。你最想讓我加什麼？','來留言聊聊'],
 en:['After ICEY','This time there’s a new voice in your ear. If she tells you to go right, will you still try left first? If you enjoyed ICEY, please give Lao Ma and the team a hand by wishlisting their sequel.','Wishlist on Steam','I might make something new for my handheld port of ICEY before Lunar New Year. I haven’t settled on the details or a date yet. What would you like to see?','Tell me in the comments'],
 ja:['After ICEY','今度の語り手は女性です。彼女に「右へ」と言われたら、やっぱり左に行ってみますか？ ICEYが好きな方は、ぜひ老馬さんたちの続編をSteamのウィッシュリストに加えてください！','Steamでウィッシュリストに追加','春節前に、私の携帯機版ICEYにも何か新しい要素を加えるかもしれません。内容も日程もまだ未定です。何が欲しいですか？','コメントで教えてください'],
 ko:['After ICEY','이번엔 여성 해설자가 오른쪽으로 가라고 하면 왼쪽부터 가 볼 건가요? 라오마 팀의 후속작을 Steam 찜 목록에 추가해 주세요!','Steam에서 찜하기','설 전에 제가 이식한 휴대용 ICEY에 새 콘텐츠를 추가할지도 몰라요. 내용과 일정은 아직 미정입니다. 어떤 걸 원하세요?','댓글 남기기'],
 fr:['After ICEY','Si la nouvelle narratrice te dit d’aller à droite, essaieras-tu encore la gauche ? Soutiens Lao Ma et son équipe en ajoutant la suite à ta liste de souhaits.','Liste de souhaits Steam','Je pourrais ajouter du contenu à mon portage avant le Nouvel An lunaire. Rien n’est fixé. Des idées ?','Laisser un commentaire'],
 de:['After ICEY','Wenn die neue Erzählerin dich nach rechts schickt, gehst du zuerst nach links? Unterstütze Lao Ma und sein Team mit einem Platz auf deiner Wunschliste.','Zur Steam-Wunschliste','Vielleicht ergänze ich meinen Handheld-Port vor dem chinesischen Neujahr. Inhalt und Termin sind noch offen. Was wünschst du dir?','Kommentieren'],
 es:['After ICEY','Si la nueva narradora te dice que vayas a la derecha, ¿probarás primero la izquierda? Apoya a Lao Ma y su equipo añadiendo la secuela a tu lista de deseados.','Lista de deseados de Steam','Puede que añada contenido a mi adaptación portátil antes del Año Nuevo lunar. Aún no hay fecha ni detalles. ¿Qué te gustaría ver?','Cuéntamelo aquí'],
 pt:['After ICEY','Se a nova narradora mandar você ir à direita, vai tentar a esquerda primeiro? Apoie Lao Ma e sua equipe adicionando a sequência à sua lista de desejos.','Lista de desejos do Steam','Talvez eu adicione conteúdo à minha versão portátil antes do Ano Novo Lunar. Nada está definido. O que você gostaria de ver?','Comente aqui'],
 it:['After ICEY','Se la nuova narratrice ti dice di andare a destra, proverai prima a sinistra? Sostieni Lao Ma e il suo team aggiungendo il seguito alla lista dei desideri.','Lista dei desideri di Steam','Potrei aggiungere contenuti alla mia versione portatile prima del Capodanno lunare. Nulla è deciso. Cosa ti piacerebbe vedere?','Lascia un commento'],
 pl:['After ICEY','Jeśli nowa narratorka każe ci iść w prawo, najpierw sprawdzisz lewą stronę? Wesprzyj Lao Ma i jego zespół, dodając kontynuację do listy życzeń.','Lista życzeń Steam','Może przed chińskim Nowym Rokiem dodam coś do mojego portu na konsole przenośne. Nie ma jeszcze planu ani daty. Jakieś pomysły?','Napisz komentarz'],
 ru:['After ICEY','Если новая рассказчица попросит идти направо, сначала пойдёшь налево? Поддержи Лао Ма и его команду, добавив продолжение в список желаемого.','В желаемое в Steam','Возможно, до китайского Нового года я добавлю что-нибудь в свой порт ICEY. Пока ни даты, ни конкретных планов. Что предложишь?','Оставить комментарий'],
 tr:['After ICEY','Yeni anlatıcı sağa git derse önce solu dener misin? Devam oyununu istek listene ekleyerek Lao Ma ve ekibine destek ol.','Steam istek listesi','Çin Yeni Yılı öncesinde taşınabilir ICEY sürümüme yeni içerik ekleyebilirim. Henüz tarih ve içerik belli değil. Ne görmek istersin?','Yorum yaz'],
 th:['After ICEY','ถ้าผู้บรรยายหญิงคนใหม่บอกให้ไปทางขวา คุณจะลองไปทางซ้ายก่อนไหม ช่วยสนับสนุนทีมของเหล่าหม่าด้วยการเพิ่มภาคต่อลงในรายการสิ่งที่อยากได้','รายการสิ่งที่อยากได้บน Steam','ผมอาจเพิ่มเนื้อหาใหม่ให้ ICEY เวอร์ชันพกพาก่อนตรุษจีน ยังไม่ได้กำหนดเนื้อหาหรือวัน อยากเห็นอะไรบ้างครับ','แสดงความคิดเห็น']
};
if(q('#after-icey')){
 const copy=afterCopy[localeKey];
 if(copy)['title','copy','steam','plan','talk'].forEach((id,i)=>q('#after-'+id).textContent=copy[i]+(i===2?' ↗':i===4?' ↓':''));
 if(localeKey.startsWith('zh'))q('.after-jump').textContent=localeKey==='zh'?'艾希：续 ↘':'艾希：續 ↘';
 else q('.after-feature .outline').textContent='Lao Ma · Bilibili ↗';
}
const fileHelp=q('#file-help');
if(fileHelp&&['en','ja'].includes(localeKey)){
 const [title,reason,more,...steps]=localeKey==='ja'?[
  '起動時に「破損データ」と表示されたら',
  '解凍や転送の途中でファイルが壊れたり、一部が欠けたりした可能性があります。まずセーブデータをバックアップしてください。',
  '機種別の復旧手順',
  '空き容量を確認し、機種に合ったフルパッケージを再ダウンロードします。更新用ファイルだけでは起動できません。',
  'PSP・PPSSPP・Adrenaline：PCでZIPを空のフォルダーに解凍します。エラーが出たら転送を中止してください。PSPフォルダーをメモリースティックのルートに統合し、PSP/GAME/ICEYTEST/EBOOT.PBP を確認します。PSP/PSP と二重にならないようにしてください。',
  'PS Vitaネイティブ版：ux0:data/ICEYPSV01/ をバックアップし、VPKを解凍せずに転送します。転送完了後にVitaShellで上書きインストールしてください。',
  '転送が終わってから安全に取り外してください。再発する場合はケーブルやカードリーダーを替えて再転送し、機種名、ゲームのバージョン、エラー画面の写真を添えてご連絡ください。'
 ]:[
  '“Corrupted Data” when you start ICEY?',
  'Files may be missing or damaged after extraction or transfer. Back up your saves before reinstalling.',
  'How to reinstall on your device',
  'Check free space and download a fresh full package for your device. An update alone cannot replace a missing installation.',
  'PSP, PPSSPP or Adrenaline — Extract the ZIP into an empty folder on your computer. Stop if extraction reports an error. Merge the entire PSP folder into the memory stick root. Check for PSP/GAME/ICEYTEST/EBOOT.PBP and avoid a nested PSP/PSP folder.',
  'Native PS Vita — Back up ux0:data/ICEYPSV01/. Transfer the VPK without extracting it. Once the transfer finishes, install it over the existing version with VitaShell.',
  'Wait for copying to finish before safely ejecting the device. If the error returns, try another cable or card reader. Please email me your device model, game version and a photo of the error if you still need help.'
 ];
 fileHelp.querySelector('b').textContent=title;
 fileHelp.querySelector('p').textContent=reason;
 fileHelp.querySelector('summary').textContent=more;
 for(const step of steps){
  const li=document.createElement('li');li.textContent=step;fileHelp.querySelector('ol').append(li);
 }
 fileHelp.hidden=false;
}
const loop=q('#loop'),mini=q('.xmb video');
if(matchMedia('(prefers-reduced-motion:reduce)').matches){mini.autoplay=false;mini.pause()}
function label(){loop.textContent=mini.paused?'播放动图 ▶':'暂停动图 Ⅱ'}
mini.onplay=mini.onpause=label;label();
loop.onclick=()=>mini.paused?mini.play():mini.pause();
const trailer=q('header [data-video]');
const subs={ko:'한국어',fr:'Français',de:'Deutsch',es:'Español',pt:'Português',it:'Italiano',pl:'Polski',ru:'Русский',tr:'Türkçe',th:'ไทย','zh-Hant':'繁體中文'};
const key=/^zh-(tw|mo|hk|hant)/.test(language)?'zh-Hant':localeKey;
const caption=subs[key]?(key==='pt'?'pt-BR':key):null;
const audio=key==='en'||key==='ja'?key:'zh';
trailer.dataset.video=audio+'.mp4';
const pvLabels={en:'English trailer',ja:'日本語版トレーラー',zh:'中文宣传片','zh-Hant':'中文預告片 · 繁體字幕',ko:'중국어 예고편 · 한국어 자막',fr:'Bande-annonce · VOSTFR',de:'Trailer · Deutsche Untertitel',es:'Tráiler · Subtítulos en español',pt:'Trailer · Legendas em português',it:'Trailer · Sottotitoli italiani',pl:'Zwiastun · Polskie napisy',ru:'Трейлер · Русские субтитры',tr:'Fragman · Türkçe altyazı',th:'ตัวอย่าง · คำบรรยายไทย'};
trailer.firstChild.textContent='▶ '+(pvLabels[key]||'中文宣传片')+'　';
q('header .actions a').textContent='▶ Bilibili · '+(key==='zh'?'中文':key==='zh-Hant'?'中文':key==='ja'?'中国語':'ZH');
document.addEventListener('click',event=>{
 const b=event.target.closest('button[data-video]');
 if(!b)return;
 d.querySelector('b').textContent=b.textContent;
 v.replaceChildren();
 v.src=root+b.dataset.video;
 if(b===trailer&&caption){
  const track=document.createElement('track');
  Object.assign(track,{kind:'subtitles',label:subs[key],srclang:caption,default:true,src:root+'sub/'+caption+'.vtt'});
  v.append(track);
  track.track.mode='showing';
 }
 d.showModal();v.play().catch(()=>{});
});
d.querySelector('button').onclick=()=>d.close();d.onclose=()=>{v.pause();v.replaceChildren();v.removeAttribute('src');v.load()};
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
 ['PS Vita 原生版 v1.0.1','只需一个 VPK。预留约 3 GB，旧版用户先备份 ux0:data/ICEYPSV01/，再用 VitaShell 覆盖安装，保留原气泡和存档。启动后确认标题页显示 PS Vita V1.0.1。',[5]],
 ['只更新已有安装','旧版 V1.0.0 的 PSP 和 Adrenaline 用户用门修复包覆盖 EBOOT.PBP。0.8.4 用户按原版本选更新包，同时覆盖 EBOOT.PBP、view.bin、cover.bin。PS Vita 请用完整 VPK。更新后从标题继续，不要直接读旧即时快照。',[0,1,3]]
];
const names=['V1.0.0 · 浮桥与隐藏门修复','0.8.4 精简版更新','PSP 精简版','0.8.4 完整版更新','PSP 完整版','PS Vita v1.0.1'];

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
   const link=document.createElement('button');link.className='solid';link.textContent=(window.iceLocale?.download||'Download')+' ↓';
   link.onclick=()=>{if(unlocked&&rule.value==='en')location.assign('https://github.com/XBBDYF/XBBDYF.github.io/releases/download/'+(file.tag||'icey-v1.0.0')+'/'+encodeURIComponent(name))};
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
fetch(root+'packs.json?v=101').then(r=>r.json()).then(data=>{packs=data;render()}).catch(()=>result.textContent='安装清单读取失败');
applyLocale();
