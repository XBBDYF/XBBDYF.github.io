(() => {
  const root=document.querySelector('#discussion');
  if(!root)return;
  const {api,topic}=root.dataset;
  const local=location.hostname==='127.0.0.1';
  if(!api&&!local)return;
  const lang=root.dataset.lang||document.documentElement.lang;
  const labels={
    zh:'留言板|评论区|昵称|说点什么吧…|图片或视频|发送|回复|更多|暂时没有留言，来打个招呼吧。|操作失败，请重试',
    'zh-Hant':'留言板|留言區|暱稱|想說點什麼？|圖片或影片|傳送|回覆|更多|還沒有留言，來打聲招呼吧。|操作失敗，請重試',
    en:'Guestbook|Discussion|Nickname|Write a message…|Photo or video|Post|Reply|More|Be the first to say hello.|Try again',
    ja:'掲示板|コメント|ニックネーム|メッセージを書く…|画像・動画|投稿|返信|もっと見る|最初のコメントを書きませんか？|再試行してください',
    ko:'방명록|댓글|닉네임|메시지 작성…|사진 또는 동영상|등록|답글|더 보기|첫 댓글을 남겨 보세요.|다시 시도하세요',
    de:'Gästebuch|Kommentare|Spitzname|Nachricht schreiben…|Bild oder Video|Senden|Antworten|Mehr|Schreib den ersten Beitrag.|Erneut versuchen',
    fr:'Livre d’or|Discussion|Pseudo|Votre message…|Photo ou vidéo|Publier|Répondre|Plus|Laissez le premier message.|Réessayez',
    es:'Libro de visitas|Comentarios|Apodo|Escribe un mensaje…|Foto o vídeo|Enviar|Responder|Más|Deja el primer comentario.|Reintentar',
    it:'Libro degli ospiti|Commenti|Nome|Scrivi un messaggio…|Foto o video|Invia|Rispondi|Altro|Scrivi il primo messaggio.|Riprova',
    pt:'Mural|Comentários|Apelido|Escreva uma mensagem…|Foto ou vídeo|Enviar|Responder|Mais|Deixe a primeira mensagem.|Tente novamente',
    ru:'Гостевая книга|Комментарии|Имя|Ваше сообщение…|Фото или видео|Отправить|Ответить|Ещё|Оставьте первое сообщение.|Повторите попытку',
    pl:'Księga gości|Komentarze|Pseudonim|Wpisz wiadomość…|Zdjęcie lub film|Wyślij|Odpowiedz|Więcej|Dodaj pierwszy wpis.|Spróbuj ponownie',
    th:'สมุดเยี่ยม|ความคิดเห็น|ชื่อเล่น|เขียนข้อความ…|รูปภาพหรือวิดีโอ|ส่ง|ตอบกลับ|เพิ่มเติม|ทักทายเป็นคนแรก|ลองอีกครั้ง',
    tr:'Ziyaretçi defteri|Yorumlar|Takma ad|Mesaj yaz…|Fotoğraf veya video|Gönder|Yanıtla|Daha fazla|İlk mesajı yaz.|Tekrar dene'
  };
  const [board,title,name,body,attach,post,reply,more,empty,error]=(labels[lang]||labels[lang.split('-')[0]]||labels.en).split('|');
  const base=local?'':api;
  const endpoint=base+'/api/comments/'+encodeURIComponent(topic);
  const accounts={
    zh:'本页公开 · 所有语言共享|登录|注册|密码|退出|公开联系方式（选填）|保存|账号已被占用|账号或密码有误',
    'zh-Hant':'本頁公開 · 所有語言共享|登入|註冊|密碼|登出|公開聯絡方式（選填）|儲存|帳號已被使用|帳號或密碼有誤',
    en:'Public · All languages|Sign in|Register|Password|Sign out|Public contact (optional)|Save|Name unavailable|Invalid name or password',
    ja:'全言語共通・公開|ログイン|登録|パスワード|ログアウト|公開連絡先（任意）|保存|使用できない名前です|名前またはパスワードが無効です',
    ko:'모든 언어 공개|로그인|가입|비밀번호|로그아웃|공개 연락처 (선택)|저장|사용할 수 없는 이름|이름 또는 비밀번호 오류',
    de:'Öffentlich · Alle Sprachen|Anmelden|Registrieren|Passwort|Abmelden|Öffentlicher Kontakt (optional)|Speichern|Name vergeben|Name oder Passwort ungültig',
    es:'Público · Todos los idiomas|Entrar|Registrarse|Contraseña|Salir|Contacto público (opcional)|Guardar|Nombre no disponible|Nombre o contraseña no válidos',
    fr:'Public · Toutes les langues|Connexion|Inscription|Mot de passe|Déconnexion|Contact public (facultatif)|Enregistrer|Nom indisponible|Identifiants invalides',
    it:'Pubblico · Tutte le lingue|Accedi|Registrati|Password|Esci|Contatto pubblico (opzionale)|Salva|Nome non disponibile|Credenziali non valide',
    pt:'Público · Todos os idiomas|Entrar|Cadastrar|Senha|Sair|Contato público (opcional)|Salvar|Nome indisponível|Dados inválidos',
    ru:'Публично · Все языки|Войти|Регистрация|Пароль|Выйти|Открытый контакт (необязательно)|Сохранить|Имя занято|Неверное имя или пароль',
    tr:'Herkese açık · Tüm diller|Giriş|Kayıt ol|Parola|Çıkış|Açık iletişim (isteğe bağlı)|Kaydet|İsim kullanılamıyor|Geçersiz ad veya parola',
    th:'สาธารณะ · ทุกภาษา|เข้าสู่ระบบ|ลงทะเบียน|รหัสผ่าน|ออกจากระบบ|ช่องทางติดต่อสาธารณะ (ไม่บังคับ)|บันทึก|ชื่อนี้ไม่ว่าง|ชื่อหรือรหัสผ่านไม่ถูกต้อง',
    pl:'Publiczne · Wszystkie języki|Zaloguj|Rejestracja|Hasło|Wyloguj|Kontakt publiczny (opcjonalny)|Zapisz|Nazwa zajęta|Błędna nazwa lub hasło'
  };
  const [scope,login,register,password,logout,contact,save,taken,invalid]=(accounts[lang]||accounts[lang.split('-')[0]]||accounts.en).split('|');
  root.innerHTML=`<div class="chat-top"><strong>${topic==='board'?board:title}</strong><small>${local?'LOCAL · ':''}${scope}</small></div>
    <form class="chat-auth" method="post">
      <label>${name} · 2–24 <input name="name" autocomplete="username" minlength="2" maxlength="24" required></label>
      <label>${password} · 12–128 <input name="password" type="password" autocomplete="current-password" minlength="12" maxlength="128" required></label>
      <div><button value="login">${login}</button><button class="chat-send" value="register">${register}</button></div>
    </form>
    <div class="chat-member" hidden><b></b> <button type="button">${logout}</button>
      <details><summary>${contact}</summary><form><input name="contact" aria-label="${contact}" maxlength="100"><button>${save}</button></form></details>
    </div>
    <div class="chat-note" role="alert"></div>
    <form class="chat-write" hidden>
    <button hidden type="button" class="chat-target"></button>
    <textarea name="body" maxlength="2000" rows="3" aria-label="${body}" placeholder="${body}"></textarea>
    <div class="chat-tools"><input hidden name="file" type="file" accept="image/png,image/jpeg,image/webp,video/mp4,video/webm">
    <button type="button" class="chat-attach">＋ ${attach}</button><small>JPG / PNG / WebP ≤ 8 MiB · MP4 / WebM ≤ 32 MiB</small>
    <button class="chat-send">${post} ↗</button></div></form>
    <div role="status"></div><button class="chat-new" hidden></button><div class="chat-pages" tabindex="-1"></div><div class="chat-list"></div><div class="chat-pages"></div>`;
  root.hidden=false;
  const $=s=>root.querySelector(s), form=$('.chat-write'), fields=form.elements;
  const file=fields.file, target=$('.chat-target'), status=$('[role=status]'), list=$('.chat-list');
  const pick=$('.chat-attach'), label=pick.textContent;
  let parent=0,page=1,anchor=0,requestId=0,sending=false;
  const [expand,collapse,previous,next,newText]=({
    zh:'展开|收起|上一页|下一页|新评论','zh-Hant':'展開|收起|上一頁|下一頁|新留言',
    ja:'続きを読む|閉じる|前へ|次へ|新着',ko:'더 보기|접기|이전|다음|새 댓글',
    fr:'Lire la suite|Réduire|Précédent|Suivant|Nouveaux commentaires',
    de:'Mehr lesen|Weniger|Zurück|Weiter|Neue Kommentare',
    es:'Leer más|Ver menos|Anterior|Siguiente|Nuevos comentarios',
    pt:'Ler mais|Recolher|Anterior|Próxima|Novos comentários',
    it:'Leggi tutto|Riduci|Indietro|Avanti|Nuovi commenti',
    pl:'Rozwiń|Zwiń|Wstecz|Dalej|Nowe komentarze',
    ru:'Читать далее|Свернуть|Назад|Далее|Новые комментарии',
    tr:'Devamı|Daralt|Önceki|Sonraki|Yeni yorumlar',
    th:'อ่านต่อ|ย่อ|ก่อนหน้า|ถัดไป|ความคิดเห็นใหม่'
  }[lang==='zh-Hant'?lang:lang.split('-')[0]]||'Read more|Show less|Previous|Next|New comments').split('|');
  const bars=[...root.querySelectorAll('.chat-pages')],notice=$('.chat-new');
  function navigate(pages,total){
    bars.forEach((bar,i)=>{
      bar.hidden=!total;
      bar.replaceChildren();
      function control(label,go,help,disabled=false){
        const b=document.createElement('button');
        b.type='button';b.textContent=label;b.disabled=disabled;b.setAttribute('aria-label',help);
        b.onclick=go;bar.append(b);
      }
      control('‹',()=>load(page-1,true),previous,page===1);
      const select=document.createElement('select');
      select.setAttribute('aria-label',title+' · '+total);
      for(let n=1;n<=pages;n++)select.add(new Option(n+' / '+pages,n,false,n===page));
      select.onchange=()=>load(Number(select.value),true);
      bar.append(select);
      control('›',()=>load(page+1,true),next,page===pages);
      if(i)control('↑ '+post,()=>{root.scrollIntoView();(token?fields.body:auth.elements.namedItem('name')).focus({preventScroll:true});},post);
      else{
        const count=document.createElement('small');count.textContent=title+' · '+total;bar.prepend(count);
      }
    });
  }
  notice.onclick=()=>load(1,true);
  const auth=$('.chat-auth'),member=$('.chat-member'),note=$('.chat-note');
  let token='';
  try{token=sessionStorage.getItem('communitySession')||'';}catch{}
  const headers=()=>token?{Authorization:'Bearer '+token}:{};
  const gate=document.querySelector('[data-unlock]');
  const reward=document.querySelector('[data-reward]');
  let attempt=0;
  async function checkDownload(jump=false){
    if(topic==='post-puregirl')document.dispatchEvent(new CustomEvent('puregirl-access',{detail:{jump,member:token?member.dataset.name:''}}));
    if(topic==='post-10')document.dispatchEvent(new CustomEvent('addiction-access',{detail:{jump,member:token?member.dataset.name:''}}));
    if(topic==='icey'||topic==='post-icey')document.dispatchEvent(new CustomEvent('icey-access',{detail:{jump,member:token?member.dataset.name:''}}));
    if(!gate||!reward||topic!=='shottrick')return;
    const seq=++attempt,link=reward.querySelector('[data-release]');
    const group=reward.querySelector('.ticket strong');
    function lock(){
      reward.hidden=true;gate.hidden=false;
      link?.removeAttribute('href');
      if(group)group.textContent='';
    }
    if(!token)return lock();
    try{
      const response=await fetch(base+'/api/download/'+topic,{headers:headers(),cache:'no-store'});
      if(seq!==attempt)return;
      if(response.status===401)return identify();
      if(!response.ok)return lock();
      const data=await response.json();
      if(seq!==attempt)return;
      if(link){
        if(!data.release)return lock();
        link.href=data.release;
      }else group.textContent=data.group;
      reward.hidden=false;gate.hidden=true;
      if(jump){
        const back=document.createElement('a');
        back.href='#download';back.textContent=document.querySelector('#download h2').textContent+' ↑';
        status.replaceChildren(back);
      }
    }catch{if(seq===attempt)lock();}
  }
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkDownload();});
  let revision;
  function refresh(){revision=undefined;load(page);}
  const tools=window.communityTools(root,base,headers,refresh);
  function identify(user,next='',code){
    token=next;
    member.dataset.name=user?.name||'';
    checkDownload();
    try{sessionStorage.setItem('communitySession',token);}catch{}
    auth.hidden=!!user;
    member.hidden=form.hidden=!user;
    member.querySelector('b').textContent=user?'@'+user.name:'';
    if(user?.admin)member.querySelector('b').append(tools.badge());
    member.querySelector('input').value=user?.contact||'';
    auth.reset();
    tools.identify(user,code);
    if(!user){form.reset();target.hidden=true;parent=0;pick.textContent=label;}
  }
  async function account(action,data){
    note.textContent='…';
    try{
      const response=await fetch(base+'/api/'+action,{headers:headers(),method:data?'POST':'GET',body:data});
      if(!response.ok){
        note.textContent=response.status===409?taken:[401,400].includes(response.status)?invalid:error;
        if(response.status===401)identify();
        return;
      }
      const result=await response.json();
      identify(result.user,result.user?(result.token||token):'',result.code);
      note.textContent='';
      if(action==='contact'){
        member.querySelector('details').open=false;
        for(const el of list.querySelectorAll('[data-member]')){
          if(el.dataset.member===result.user.name)el.textContent=result.user.contact;
        }
      }
    }catch{note.textContent=error;}
  }
  auth.onsubmit=e=>{e.preventDefault();account(e.submitter?.value||'login',new FormData(auth));};
  member.querySelector('button').onclick=()=>account('logout',new URLSearchParams({logout:'1'}));
  member.querySelector('form').onsubmit=e=>{e.preventDefault();account('contact',new FormData(e.target));};
  if(token)account('me');
  target.onclick=()=>{parent=0;target.hidden=true;};
  pick.onclick=()=>{if(file.value){file.value='';pick.textContent=label;}else file.click();};
  file.onchange=()=>{pick.textContent=file.value?file.files[0].name+' ×':label;};
  // Only show the published announcement while it is public and owned by the site admin.
  const pinnedId=topic==='shottrick'?39:topic==='post-icey'?272:null;
  function shareNote(){
    const ice=topic==='post-icey';
    const note=document.createElement('div');
    note.className='owner-share';
    const en=document.createElement('p'),ja=document.createElement('p');
    en.lang='en';ja.lang='ja';
    en.textContent=ice
      ? 'I’m still figuring out how to reach players outside China. If you enjoyed ICEY, would you share this page with a friend who still plays on PSP or Vita? I’d love to see a clip of the moment you decided to ignore the narrator. Thanks for helping more people find the game!'
      : 'I’m still learning how to get the word out outside China. If this game made you laugh, please show it to a friend or share a clip in your local PSP community. A link to this page helps people find the latest build. Thank you!';
    ja.textContent=ice
      ? '中国以外の皆さんにこの移植版をどう知ってもらえばいいのか、まだ手探りです。ICEYを楽しんでいただけたら、今もPSPやVitaで遊んでいるお友達にこのページを紹介してもらえるとうれしいです。ナレーターの指示を初めて無視した瞬間の動画も、ぜひ見せてください！ いつも応援ありがとうございます。'
      : '中国以外の皆さんにこのゲームをどう届ければいいのか、まだ手探りです。遊んでいて思わず笑った場面があったら、ぜひお友達やPSP仲間に動画を見せてあげてください。最新版が見つかるように、このページも一緒に紹介していただけると助かります。いつもありがとうございます！';
    const copy=document.createElement('button');
    copy.type='button';
    const japanese=lang.startsWith('ja');
    copy.textContent=japanese?'紹介用リンクをコピー':'Copy game link';
    const url=new URL(ice?'/icey/':'/shottrick/',location.origin).href;
    copy.onclick=async()=>{
      try{
        await navigator.clipboard.writeText(url);
        copy.textContent=japanese?'コピーしました ✓':'Copied ✓';
      }catch{
        const input=document.createElement('input');
        input.value=url;input.readOnly=true;input.setAttribute('aria-label',copy.textContent);
        copy.replaceWith(input);input.select();
      }
    };
    note.append(...(japanese?[ja,en]:[en,ja]),copy);
    return note;
  }
  function message(m){
    const row=document.createElement('div');
    row.className='chat-row';
    row.innerHTML='<div class="chat-by"><b></b><time></time><button></button></div><div dir="auto"></div>';
    const author=row.querySelector('b');
    author.textContent=m.name;
    if(m.owner)author.append(tools.badge());
    if(m.owner&&m.id===pinnedId){
      row.classList.add('chat-pinned');
      const pin=document.createElement('span');
      pin.textContent='📌 '+({zh:'置顶','zh-Hant':'置頂',ja:'固定',ko:'고정',fr:'Épinglé',de:'Angeheftet',es:'Fijado',pt:'Fixado',it:'In evidenza',pl:'Przypięto',ru:'Закреплено',tr:'Sabitlendi',th:'ปักหมุด'}[lang==='zh-Hant'?lang:lang.split('-')[0]]||'Pinned');
      row.prepend(pin);
    }
    if(m.replying)author.append(' → @'+m.replying);
    if(m.replyingOwner)author.append(tools.badge());
    row.querySelector('time').textContent=new Date(m.created).toLocaleString(lang,{dateStyle:'short',timeStyle:'short'});
    const content=row.lastChild;
    content.textContent=m.body;
    content.className=m.owner&&m.id===pinnedId&&topic==='post-icey'?'chat-text':'chat-text clipped';
    const fold=document.createElement('button');
    fold.className='chat-fold';fold.hidden=true;fold.textContent=expand;
    fold.setAttribute('aria-expanded','false');
    fold.onclick=()=>{
      const short=content.classList.toggle('clipped');
      fold.textContent=short?expand:collapse;
      fold.setAttribute('aria-expanded',String(!short));
      if(short&&row.getBoundingClientRect().top<0)row.scrollIntoView();
    };
    row.append(fold);
    if(m.owner&&m.id===pinnedId)row.append(shareNote());
    requestAnimationFrame(()=>{fold.hidden=content.scrollHeight<=content.clientHeight+1;});
    const address=document.createElement('small');
    address.dataset.member=m.name;
    address.textContent=m.contact||'';
    row.append(address);
    const respond=row.querySelector('button');
    respond.textContent=reply;
    respond.onclick=()=>{
      parent=m.id;target.hidden=false;target.textContent=reply+' @'+m.name+' ×';
      (token?fields.body:auth.elements.namedItem('name')).focus();
    };
    if(m.media){
      const video=/\.(mp4|webm)$/.test(m.media);
      const el=document.createElement(video?'video':'img');
      if(video){el.controls=true;el.preload='none';el.playsInline=true;}
      else {el.loading='lazy';el.alt=m.name;}
      el.src=base+'/api/media/'+encodeURIComponent(m.media);
      row.append(el);
    }
    tools.decorate(row,m);
    return row;
  }
  let loading=false;
  async function load(want=1,jump=false,poll=false){
    if(poll&&loading)return;
    const seq=++requestId;
    loading=true;
    try{
      const url=endpoint+'?page='+want+(want>1&&anchor?'&anchor='+anchor:'');
      const res=await fetch(url);
      if(!res.ok)throw Error();
      const data=await res.json();
      if(seq!==requestId)return;
      if(poll&&revision===data.revision&&anchor){
        notice.hidden=!(data.anchor>anchor);
        notice.textContent=newText+' ↑';
        return;
      }
      if(poll&&page>1)return load(page);
      page=data.page;anchor=data.anchor;revision=data.revision;
      notice.hidden=true;
      let pinned=data.items.find(m=>m.id===pinnedId&&m.owner);
      if(pinnedId&&!pinned){
        try{
          const result=await fetch(endpoint+'?before='+(pinnedId+1));
          if(result.ok)pinned=(await result.json()).items.find(m=>m.id===pinnedId&&m.owner);
        }catch{/* Keep regular comments available if the announcement cannot load. */}
        if(seq!==requestId)return;
      }
      list.replaceChildren(...(pinned?[pinned,...data.items.filter(m=>m.id!==pinnedId)]:data.items).map(message));
      navigate(data.pages,data.total);
      if(!data.total)status.textContent=empty;
      else if([empty,error].includes(status.textContent))status.textContent='';
      if(jump){bars[0].scrollIntoView();bars[0].focus({preventScroll:true});}
    }catch{if(seq===requestId&&!poll)status.textContent=error;}
    finally{if(seq===requestId)loading=false;}
  }
  form.onsubmit=async e=>{
    e.preventDefault();
    if(sending)return;
    const data=new FormData(form);
    const f=file.files[0];
    if(!fields.body.value.trim()&&!f){fields.body.focus();return;}
    if(f && f.size>(f.type.startsWith('video/')?32:8)*1048576){status.textContent=$('.chat-tools small').textContent;return;}
    if(parent)data.set('parent',parent);
    const send=form.querySelector('.chat-send');
    sending=true;fields.body.readOnly=true;pick.disabled=true;
    send.disabled=true;status.textContent='…';
    try{
      const res=await fetch(endpoint,{method:'POST',headers:headers(),body:data});
      if(res.status===401)identify();
      if(!res.ok)throw Error();
      fields.body.value='';file.value='';pick.textContent=label;target.click();
      status.textContent='';await load();checkDownload(true);
    }catch{status.textContent=error;}
    finally{sending=false;send.disabled=false;fields.body.readOnly=false;pick.disabled=false;}
  };
  load();
  setInterval(()=>{
    const box=root.getBoundingClientRect();
    if(!document.hidden && box.top<innerHeight && box.bottom>0){load(1,false,true);tools.poll();}
  },15000);
})();
