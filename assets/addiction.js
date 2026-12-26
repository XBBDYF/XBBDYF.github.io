(()=>{
const copy={
'zh-Hans':'简体中文|PSP 的画质，究竟能推到哪一步？|我把符华的整支舞搬进了 PSP-1000。头发随转身甩动，表情跟着节拍变，脚下还有舞台的倒影。掌机在实时画这一切。|开发手记|登录后在下方评论，即可下载安装包|下载|模拟器离线渲染|真机实测|谢谢你看到最后！如果这段演出也让你想翻出自己的 PSP，帮我把这个页面分享给朋友吧。也欢迎告诉我，你用的是什么机型？|解压到记忆棒根目录，合并 PSP 文件夹。更新前请备份。|站长置顶',
'zh-Hant':'繁體中文|PSP 的畫質，究竟能推到哪一步？|我把符華的整支舞搬進了 PSP-1000。髮絲、表情和舞台倒影都由掌機即時繪製。|開發手記|登入後在下方留言，即可下載安裝包|下載|模擬器離線算圖|實機測試|謝謝你看到最後！如果你也想翻出自己的 PSP，請把這個頁面分享給朋友。也歡迎留言告訴我你的機型！|解壓縮到記憶卡根目錄，合併 PSP 資料夾。更新前請備份。|站長置頂',
en:'English|How far can you push PSP graphics?|I brought Fu Hua’s entire dance to the original PSP. Watch her hair swing as she turns, the changes in her expression and the reflections under her feet. The handheld draws it all in real time.|Making of|Sign in and comment below to download the PSP build|Download|Offline emulator render|Real hardware|Thanks for watching! If this made you want to dig out your PSP, please share this page with a friend. And tell me which model you tried it on!|Back up first. Extract to the root of your Memory Stick and merge the PSP folders.|Pinned by the developer',
ja:'日本語|PSPの画質、どこまで引き出せる？|フカのダンスを丸ごと初代PSPに移植しました。振り向いたときの髪の揺れ、表情、足元の映り込みまでリアルタイムで描画しています。|開発手記|ログインして下のコメント欄に投稿するとダウンロードできます|ダウンロード|エミュレーターでのオフラインレンダリング|実機計測|最後まで見てくれてありがとう！久々にPSPを手に取りたくなったら、ぜひ友達にもこのページを紹介してください。試した機種も教えてね！|バックアップ後、メモリースティック直下に展開し、PSPフォルダーを統合してください。|作者の固定コメント',
ko:'한국어|PSP 그래픽의 한계는 어디일까요?|후카의 춤을 초대 PSP로 옮겼습니다. 머리카락의 움직임과 표정, 바닥에 비친 모습까지 실시간으로 그립니다.|개발기|로그인 후 아래에 댓글을 남기면 다운로드할 수 있습니다|다운로드|에뮬레이터 오프라인 렌더링|실기 측정|시청해 주셔서 감사합니다! PSP를 다시 꺼내고 싶어졌다면 친구들에게도 이 페이지를 공유해 주세요. 사용한 기종도 궁금해요!|백업 후 메모리 스틱 최상위에 압축을 풀고 PSP 폴더를 병합하세요.|개발자 고정 댓글',
fr:'Français|Jusqu’où pousser les graphismes de la PSP ?|J’ai porté toute la danse de Fu Hua sur la première PSP. Cheveux, expressions et reflets au sol sont calculés en temps réel.|Carnet de développement|Connectez-vous et commentez ci-dessous pour télécharger|Télécharger|Rendu hors ligne sur émulateur|Sur console|Merci d’avoir regardé ! Envie de ressortir votre PSP ? Partagez cette page avec vos amis et dites-moi quel modèle vous utilisez !|Après sauvegarde, décompressez à la racine du Memory Stick et fusionnez les dossiers PSP.|Épinglé par l’auteur',
de:'Deutsch|Wie viel Grafik steckt in der PSP?|Ich habe Fu Huas ganzen Tanz auf die erste PSP portiert. Haare, Mimik und Spiegelungen am Boden entstehen in Echtzeit.|Entwicklertagebuch|Zum Download anmelden und unten kommentieren|Download|Offline im Emulator gerendert|Auf der Konsole|Danke fürs Zuschauen! Lust, die PSP wieder auszupacken? Teile die Seite mit Freunden und sag mir, welches Modell du benutzt!|Erst sichern, dann ins Stammverzeichnis des Memory Sticks entpacken und die PSP-Ordner zusammenführen.|Vom Entwickler angepinnt',
es:'Español|¿Hasta dónde llegan los gráficos de PSP?|Llevé todo el baile de Fu Hua a la primera PSP. El pelo, las expresiones y los reflejos en el suelo se dibujan en tiempo real.|Diario de desarrollo|Inicia sesión y comenta abajo para descargar|Descargar|Renderizado sin conexión en emulador|Consola real|¡Gracias por ver el vídeo! Si te dieron ganas de sacar tu PSP, comparte esta página con tus amigos y cuéntame qué modelo usas.|Haz una copia de seguridad, extrae en la raíz de la Memory Stick y combina las carpetas PSP.|Fijado por el autor',
'pt-BR':'Português|Até onde vão os gráficos do PSP?|Levei a dança inteira da Fu Hua para o primeiro PSP. Cabelo, expressões e reflexos no chão são renderizados em tempo real.|Diário de desenvolvimento|Entre e comente abaixo para baixar|Baixar|Renderização offline no emulador|Console real|Valeu por assistir! Deu vontade de tirar o PSP da gaveta? Compartilhe a página com os amigos e me conte qual modelo você usa!|Faça backup, extraia na raiz do Memory Stick e mescle as pastas PSP.|Fixado pelo autor',
it:'Italiano|Fin dove può spingersi la grafica di PSP?|Ho portato tutto il ballo di Fu Hua sulla prima PSP. Capelli, espressioni e riflessi sul pavimento sono calcolati in tempo reale.|Diario di sviluppo|Accedi e commenta qui sotto per scaricare|Scarica|Rendering offline su emulatore|Console reale|Grazie per la visione! Voglia di rispolverare la PSP? Condividi questa pagina con gli amici e dimmi che modello usi!|Fai un backup, estrai nella radice della Memory Stick e unisci le cartelle PSP.|Fissato dall’autore',
pl:'Polski|Ile można wycisnąć z grafiki PSP?|Na pierwsze PSP przeniosłem cały taniec Fu Hua. Włosy, mimika i odbicia na podłodze powstają w czasie rzeczywistym.|Dziennik prac|Zaloguj się i dodaj komentarz poniżej, aby pobrać|Pobierz|Renderowanie offline w emulatorze|Na konsoli|Dzięki za obejrzenie! Masz ochotę odkurzyć PSP? Podziel się stroną ze znajomymi i napisz, jaki masz model!|Zrób kopię zapasową, rozpakuj do katalogu głównego Memory Stick i scal foldery PSP.|Przypięte przez autora',
ru:'Русский|На что способна графика PSP?|Я перенёс весь танец Фу Хуа на первую PSP. Волосы, мимика и отражения на полу отрисовываются в реальном времени.|Дневник разработки|Войдите и оставьте комментарий ниже для скачивания|Скачать|Офлайн-рендер в эмуляторе|На консоли|Спасибо за просмотр! Захотелось достать PSP? Поделитесь страницей с друзьями и расскажите, какая у вас модель!|Сделайте резервную копию, распакуйте в корень Memory Stick и объедините папки PSP.|Закреплено автором',
tr:'Türkçe|PSP grafikleri ne kadar ileri gidebilir?|Fu Hua’nın tüm dansını ilk PSP’ye taşıdım. Saçlar, mimikler ve zemindeki yansımalar gerçek zamanlı çiziliyor.|Geliştirme günlüğü|İndirmek için giriş yapıp aşağıya yorum yazın|İndir|Emülatörde çevrimdışı işleme|Gerçek cihaz|İzlediğin için teşekkürler! PSP’ni tekrar çıkarmak istiyorsan sayfayı arkadaşlarınla paylaş ve hangi modeli kullandığını yaz!|Yedek alın, Memory Stick kök dizinine çıkarın ve PSP klasörlerini birleştirin.|Geliştirici sabitledi',
th:'ไทย|กราฟิก PSP ไปได้ไกลแค่ไหน？|ผมย้ายการเต้นทั้งชุดของฟูหัวมาลง PSP รุ่นแรก ทั้งเส้นผม สีหน้า และเงาสะท้อนบนพื้นล้วนแสดงผลแบบเรียลไทม์|บันทึกการพัฒนา|เข้าสู่ระบบแล้วแสดงความคิดเห็นด้านล่างเพื่อดาวน์โหลด|ดาวน์โหลด|เรนเดอร์ออฟไลน์ด้วยอีมูเลเตอร์|ทดสอบบนเครื่องจริง|ขอบคุณที่รับชม! ถ้าอยากหยิบ PSP มาเล่นอีก ช่วยแชร์หน้านี้ให้เพื่อนและบอกผมด้วยว่าใช้รุ่นไหนครับ|สำรองข้อมูล แตกไฟล์ที่รากของ Memory Stick แล้วรวมโฟลเดอร์ PSP|ผู้พัฒนาปักหมุด'
};
copy['es-419']=copy.es.replace('Español','Español (LatAm)').replace('vídeo','video');
const root=document.querySelector('#discussion'),project=document.querySelector('#fu'),article=root?.dataset.topic==='post-10';
let pref;
try{pref=localStorage.getItem('xb-language')}catch{}
const wanted=new URLSearchParams(location.search).get('lang')||pref||navigator.language;
const lang=[...(!article?[document.documentElement.lang]:[]),wanted,/^zh/i.test(wanted)?(/tw|hk|hant|mo/i.test(wanted)?'zh-Hant':'zh-Hans'):wanted.split('-')[0]==='pt'?'pt-BR':wanted.split('-')[0]].find(x=>Object.hasOwn(copy,x))||'en';
const [,hook,intro,note,lock,get,offline,real,thanks,install,pin]=copy[lang].split('|');
const url='/addiction/?lang='+lang,post='/posts/10.html?lang='+lang;
if(!article){
 const key='fu-dismiss:'+location.pathname;
 try{if(sessionStorage.getItem(key))return}catch{}
 const box=document.createElement('aside');
 box.className='fu-pop';box.lang=lang;
 box.innerHTML=`<video muted loop playsinline preload="none" aria-hidden="true" poster="/addiction/cover.webp"></video><a href="${url}"><small>PSP-1000　/　[A]ddiction</small>${hook} ↗</a><button aria-label="×">×</button>`;
 document.body.append(box);
 const clip=box.querySelector('video'),motion=matchMedia('(prefers-reduced-motion: reduce)');
 clip.muted=true;
 function update(){
   if(document.hidden||motion.matches||navigator.connection?.saveData||!box.offsetWidth){clip.pause();return}
   if(!clip.src)clip.src='/addiction/loop.mp4';
   clip.play().catch(()=>{});
 }
 const observer=new ResizeObserver(update);
 observer.observe(box);
 // ICEY may insert its launch link asynchronously after loading the dialog.
 const dock=new ResizeObserver(align);
 let ice;
 function align(){
   const next=document.getElementById('new-ice');
   if(next!==ice){
     if(ice)dock.unobserve(ice);
     ice=next;
     if(ice)dock.observe(ice);
   }
   if(ice?.offsetHeight){
     box.style.bottom='calc('+getComputedStyle(ice).bottom+' + '+(ice.offsetHeight+12)+'px)';
   }else box.style.removeProperty('bottom');
 }
 const changes=new MutationObserver(align);
 changes.observe(document.body,{childList:true});
 dock.observe(document.documentElement);
 align();
 document.addEventListener('visibilitychange',update);
 motion.addEventListener('change',update);
 box.querySelector('button').onclick=()=>{
   changes.disconnect();dock.disconnect();observer.disconnect();clip.pause();box.remove();
   document.removeEventListener('visibilitychange',update);
   motion.removeEventListener('change',update);
   try{sessionStorage.setItem(key,'1')}catch{}
 };
 return;
}
root.dataset.lang=lang;
const gate=document.createElement('div');
gate.className='fu-gate';gate.lang=lang;
gate.innerHTML=`<a href="#discussion">${lock} ↓</a><small hidden>${install}<br>PSP/GAME/ADDICTION/EBOOT.PBP</small>`;
root.before(gate);
if(project){
 document.documentElement.lang=lang;
 project.innerHTML=`<nav><a href="/${lang==='zh-Hans'?'':lang.toLowerCase()+'/'}index.html?lang=${lang}">← XBBDYF</a><select aria-label="Language">${Object.keys(copy).map(k=>'<option value="'+k+'" '+(k===lang?'selected':'')+'>'+copy[k].split('|')[0]+'</option>').join('')}</select></nav>
 <header><small>FU HUA　 /　PSP-1000　 •　v0.3.5</small><h1><i>[A]</i>ddiction</h1><h2>${hook}</h2><p>${intro}</p><a href="#film">▶ 540p</a>　<a href="${post}">${note} (中文) ↗</a>　<a href="#build">${get} ↓</a></header>
 <section><small>01　/　${real}　 •　PSP-1000　 •　2.736 – 196.397 s</small>
 <div class="fu-bars"><div>v0.3.2　16.24 FPS</div><div>v0.3.4　21.92 FPS</div></div></section>
 <section id="film"><small>02　/　${offline}　 •　540p60</small> <a href="https://www.bilibili.com/video/BV1ymUrzwEqR/">Bilibili 1080p ↗</a>
 <video controls playsinline preload="none" poster="cover.webp" src="preview.mp4"></video></section>
 <section id="build"><small>📌　XBBDYF　 /　${pin}</small><p>${thanks}</p><button id="fu-share">↗　XBBDYF.github.io/addiction/</button></section>`;
 const share=project.querySelector('#fu-share');
 share.onclick=async()=>{
 const link=new URL(url,location.origin).href;
 try{
 if(navigator.share)await navigator.share({title:document.title,url:link});
 else {await navigator.clipboard.writeText(link);share.textContent='✓ '+link}
 }catch(e){if(e.name!=='AbortError')window.prompt('URL',link)}
 };
 project.querySelector('select').onchange=e=>location.assign('/addiction/?lang='+e.target.value);
}else{
 const top=document.createElement('div');top.className='fu-gate';top.lang=lang;
 top.innerHTML=`<a href="#fu-download">${lock} ↓</a><a href="${url}">▶ [A]ddiction　540p ↗</a>`;
 document.querySelector('.prose,.article-content').prepend(top);
}
gate.id='fu-download';
let seq=0;
document.addEventListener('addiction-access',async({detail:{member,jump}})=>{
 const id=++seq,a=gate.querySelector('a'),info=gate.querySelector('small');
 a.href='#discussion';a.textContent=lock+' ↓';info.hidden=true;
 if(!member)return;
 try{
 let before='';
 while(id===seq){
 const r=await fetch((location.hostname==='127.0.0.1'?'':root.dataset.api)+'/api/comments/post-10'+before,{cache:'no-store'});
 if(!r.ok)throw Error();
 const {items,more}=await r.json();
 if(id!==seq)return;
 if(items.some(m=>m.name===member)){
 a.href='/addiction/PSP-Addiction-v0.3.5-signed.zip';a.textContent=get+' ↓　v0.3.5 · ZIP · 52.4 MiB';info.hidden=false;
 if(jump)gate.scrollIntoView({block:'center'});
 return;
 }
 if(!more||!items.length)return;
 before='?before='+items.at(-1).id;
 }
 }catch{if(id===seq)a.textContent=lock+' · ⚠ ↻'}
});
})();
