// Scoped to the community widget, never put recovery codes into browser storage.
window.communityTools=function(root,base,headers,refresh){
  const lang=document.documentElement.lang;
  const strings={
    de:'Nachrichten|Empfänger|Wiederherstellungscode|Passwort vergessen|Neues Passwort|Neuen Code erstellen|Aktuelles Passwort|Einmalcode separat speichern. Er ersetzt den bisherigen Code.|Passwort zurücksetzen|Senden|Melden|Moderation|Ausblenden|Einblenden|Stummschalten|Freigeben|Meldungen|Alle|Schließen|Keine Nachrichten|Gespeichert|Eingabe prüfen|Mehr|Private Nachricht|Kopieren|Gemeldet',
    es:'Mensajes|Destinatario|Código de recuperación|Olvidé mi contraseña|Nueva contraseña|Generar otro código|Contraseña actual|Guarda este código de un solo uso. Sustituye al anterior.|Restablecer contraseña|Enviar|Denunciar|Moderación|Ocultar|Restaurar|Silenciar|Reactivar|Denuncias|Todo|Descartar|Sin mensajes|Guardado|Revisa los datos|Más|Mensaje privado|Copiar|Denunciado',
    fr:'Messages|Destinataire|Code de récupération|Mot de passe oublié|Nouveau mot de passe|Générer un nouveau code|Mot de passe actuel|Conservez ce code à usage unique. Il remplace le précédent.|Réinitialiser|Envoyer|Signaler|Modération|Masquer|Restaurer|Suspendre|Réactiver|Signalements|Tous|Ignorer|Aucun message|Enregistré|Vérifiez les informations|Plus|Message privé|Copier|Signalé',
    it:'Messaggi|Destinatario|Codice di recupero|Password dimenticata|Nuova password|Genera un altro codice|Password attuale|Conserva questo codice monouso. Sostituisce il precedente.|Reimposta|Invia|Segnala|Moderazione|Nascondi|Ripristina|Silenzia|Riattiva|Segnalazioni|Tutti|Ignora|Nessun messaggio|Salvato|Controlla i dati|Altro|Messaggio privato|Copia|Segnalato',
    pt:'Mensagens|Destinatário|Código de recuperação|Esqueci a senha|Nova senha|Gerar novo código|Senha atual|Guarde este código de uso único. Ele substitui o anterior.|Redefinir senha|Enviar|Denunciar|Moderação|Ocultar|Restaurar|Silenciar|Reativar|Denúncias|Todos|Ignorar|Sem mensagens|Salvo|Confira os dados|Mais|Mensagem privada|Copiar|Denunciado',
    ru:'Сообщения|Получатель|Код восстановления|Забыли пароль?|Новый пароль|Создать новый код|Текущий пароль|Сохраните одноразовый код. Он заменяет предыдущий.|Сброс пароля|Отправить|Пожаловаться|Модерация|Скрыть|Вернуть|Запретить писать|Разрешить писать|Жалобы|Все|Отклонить|Нет сообщений|Сохранено|Проверьте данные|Ещё|Личное сообщение|Копировать|Отправлено',
    pl:'Wiadomości|Odbiorca|Kod odzyskiwania|Nie pamiętam hasła|Nowe hasło|Wygeneruj nowy kod|Obecne hasło|Zapisz kod jednorazowy. Zastępuje poprzedni.|Resetuj hasło|Wyślij|Zgłoś|Moderacja|Ukryj|Przywróć|Wycisz|Odblokuj|Zgłoszenia|Wszystkie|Odrzuć|Brak wiadomości|Zapisano|Sprawdź dane|Więcej|Prywatna wiadomość|Kopiuj|Zgłoszono',
    ko:'쪽지|받는 사람|복구 코드|비밀번호 찾기|새 비밀번호|코드 재발급|현재 비밀번호|일회용 코드를 따로 보관하세요. 기존 코드는 무효가 됩니다.|비밀번호 재설정|보내기|신고|관리|숨기기|복원|차단|해제|신고 목록|전체|무시|쪽지가 없습니다|저장됨|입력을 확인하세요|더 보기|비공개 쪽지|복사|신고됨',
    tr:'Mesajlar|Alıcı|Kurtarma kodu|Parolamı unuttum|Yeni parola|Yeni kod oluştur|Mevcut parola|Tek kullanımlık kodu saklayın. Önceki kodu geçersiz kılar.|Parolayı sıfırla|Gönder|Bildir|Yönetim|Gizle|Geri yükle|Sustur|İzin ver|Bildirimler|Tümü|Reddet|Mesaj yok|Kaydedildi|Bilgileri kontrol edin|Daha fazla|Özel mesaj|Kopyala|Bildirildi',
    th:'ข้อความ|ชื่อผู้รับ|รหัสกู้คืน|ลืมรหัสผ่าน|รหัสผ่านใหม่|สร้างรหัสใหม่|รหัสผ่านปัจจุบัน|เก็บรหัสใช้ครั้งเดียวนี้ไว้ รหัสเดิมจะใช้ไม่ได้|รีเซ็ตรหัสผ่าน|ส่ง|รายงาน|ดูแลระบบ|ซ่อน|แสดง|ปิดเสียง|เปิดเสียง|รายงาน|ทั้งหมด|ละเว้น|ไม่มีข้อความ|บันทึกแล้ว|ตรวจสอบข้อมูล|เพิ่มเติม|ข้อความส่วนตัว|คัดลอก|รายงานแล้ว',
    zh:'私信|收件人用户名|恢复码|忘记密码|新密码|生成新恢复码|当前密码|请单独保存此一次性恢复码。新码会替换旧码。|重置密码|发送|举报|站长后台|隐藏|恢复|禁言|解禁|仅看举报|全部|忽略举报|暂无消息|保存成功|请求失败，请检查输入后重试|更多|私信内容|复制|已举报',
    'zh-Hant':'私訊|收件人帳號|復原碼|忘記密碼|新密碼|產生新復原碼|目前密碼|請單獨保存這組一次性復原碼。新碼會取代舊碼。|重設密碼|傳送|檢舉|站長後台|隱藏|恢復|禁言|解除禁言|僅看檢舉|全部|忽略檢舉|尚無訊息|儲存成功|請檢查輸入並重試|更多|私訊內容|複製|已檢舉',
    en:'Messages|Recipient username|Recovery code|Forgot password|New password|Generate replacement code|Current password|Save this single-use code separately. It replaces any previous code.|Reset password|Send|Report|Moderation|Hide|Restore|Mute|Unmute|Reports|All|Dismiss report|No messages|Saved|Check your input and try again|More|Private message|Copy|Reported',
    ja:'メッセージ|宛先のユーザー名|復旧コード|パスワードを忘れた|新しいパスワード|コードを再発行|現在のパスワード|使い捨てコードを保管してください。古いコードは無効になります。|再設定|送信|通報|管理|非表示|復元|ミュート|解除|通報のみ|すべて|却下|メッセージなし|保存しました|入力を確認してください|もっと見る|個別メッセージ|コピー|通報済み'
  };
  const [dm,to,code,forgot,newPass,generate,pass,keep,reset,send,report,admin,hide,restore,mute,unmute,reports,all,dismiss,empty,saved,error,more,body,copy,reported]=(strings[lang]||strings[lang.split('-')[0]]||strings.en).split('|');
  const el=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e;};
  const button=(title,click)=>{const b=el('button',title);b.type='button';b.onclick=click;return b;};
  const area=el('div');
  area.className='community-tools';
  root.querySelector('.chat-note').before(area);
  const ownerLabel=({zh:'站长','zh-Hans':'站长','zh-Hant':'站長',ja:'管理人',ko:'운영자',fr:'Webmestre',de:'Betreiber',es:'Administrador','es-419':'Administrador','pt-BR':'Administrador',it:'Gestore',pl:'Administrator',ru:'Администратор',tr:'Yönetici',th:'ผู้ดูแลเว็บ'})[lang]||'Site owner';
  function badge(){
    const tag=el('span',ownerLabel);
    tag.className='owner-badge';
    return tag;
  }
  const note=el('div');note.setAttribute('role','status');
  const tabs=el('div'),panel=el('div'),secret=el('div');
  area.append(secret,tabs,panel,note);
  let me,version=0,mode='';
  const field=(name,label,type='text')=>{
    const input=el(type==='textarea'?'textarea':'input');
    input.name=name;input.required=true;input.placeholder=label;input.setAttribute('aria-label',label);
    input.maxLength=type==='textarea'?2000:128;
    if(type==='password'){input.type=type;input.minLength=12;input.autocomplete=name==='password'&&mode==='reset'?'new-password':'current-password';}
    return input;
  };
  async function request(route,data){
    const response=await fetch(base+'/api/'+route,{method:data?'POST':'GET',headers:headers(),body:data&&new URLSearchParams(data),cache:'no-store'});
    if(!response.ok)throw Error(response.status);
    return response.json();
  }
  function showCode(value){
    const box=el('div'),key=el('code',value);
    box.className='recovery-key';
    box.append(el('div',keep),key,button(copy,async e=>{
      try{await navigator.clipboard.writeText(value);e.target.textContent='✓';}catch{note.textContent=error;}
    }),button('×',()=>secret.replaceChildren()));
    secret.replaceChildren(box);
  }
  function close(){
    version++;mode='';panel.replaceChildren();note.textContent='';
  }
  function open(kind,title){
    close();mode=kind;
    panel.append(el('strong',title),button('×',close));
  }
  function editor(inputs,title,onSubmit){
    const f=el('form'),submit=el('button',title);
    f.method='post';f.append(...inputs,submit);panel.append(f);
    f.onsubmit=async e=>{
      e.preventDefault();submit.disabled=true;note.textContent='…';
      const v=version;
      try{await onSubmit(new FormData(f),v);if(v===version)note.textContent=saved;}
      catch{if(v===version)note.textContent=error;}
      finally{submit.disabled=false;}
    };
  }
  function security(){
    open(me?'recovery':'reset',me?generate:forgot);
    if(me)panel.append(el('small',keep));
    editor(me?[field('password',pass,'password')]:[field('name','@username'),field('code',code),field('password',newPass+' · 12–128','password')],me?generate:reset,async(data,v)=>{
      const result=await request(mode,data);
      if(v!==version)return;
      close();if(result.code)showCode(result.code);note.textContent=saved;
    });
  }
  async function history(kind,filter=false,before=0){
    const v=version,view=el('div');
    const url=kind+'?before='+before+(filter?'&reports=1':'');
    try{
      const result=await request(url);
      if(v!==version)return;
      if(!before&&!result.items.length)view.append(el('small',empty));
      for(const item of result.items){
        const row=el('div');row.className='chat-row';
        const date=new Date(item.created).toLocaleString(lang);
        if(kind==='inbox'){
          const other=item.sender===me.name?item.recipient:item.sender;
          const names=el('b',item.sender);
          if(item.senderOwner)names.append(badge());
          names.append(' → '+item.recipient);
          if(item.recipientOwner)names.append(badge());
          row.append(names,button('↩ @'+other,()=>compose(other)));
        }else{
          row.append(el('b',item.topic+' · #'+item.id+' · '+item.name+' · '+reports+' '+item.reports));
          const manage=(op,label)=>button(label,async()=>{
            try{await request('admin',{id:item.id,op});if(v===version){moderate(filter);refresh();}}
            catch{note.textContent=error;}
          });
          row.append(item.hidden?manage('restore',restore):manage('hide',hide));
          if(item.role==='admin')row.querySelector('b').append(badge());
          if(item.role!=='admin')row.append(item.role==='muted'?manage('unmute',unmute):manage('mute',mute));
          if(item.reports)row.append(manage('dismiss',dismiss));
          if(item.media&&!item.hidden){
            const link=el('a',item.media.split('.').pop().toUpperCase());
            link.href=base+'/api/media/'+encodeURIComponent(item.media);link.target='_blank';link.rel='noopener noreferrer';row.append(link);
          }
        }
        row.append(el('div',item.body),el('small',date));
        view.append(row);
      }
      if(result.more)view.append(button(more,e=>{e.target.remove();history(kind,filter,result.items.at(-1).id);}));
      panel.append(view);
      if(kind==='inbox'&&result.items.length&&!before)await request('seen',{id:result.items[0].id});
    }catch{if(v===version)note.textContent=error;}
  }
  function compose(name=''){
    open('inbox',dm);
    const who=field('name',to),text=field('body',body,'textarea');
    who.value=name;
    editor([who,text],send,async(data,v)=>{
      await request('inbox',data);
      if(v===version)compose(who.value);
    });
    history('inbox');
    if(name){panel.scrollIntoView({block:'center'});text.focus({preventScroll:true});}
  }
  const statsTitle='米塔 · 点赞统计';
  async function likeStats(before=0){
    open('miside',statsTitle);
    const v=version;
    try{
      const data=await request('admin?view=miside&before='+before);
      if(v!==version)return;
      const names=new Intl.DisplayNames(['zh-Hans'],{type:'region'});
      const region=c=>c?names.of(c):'未知';
      const time=new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',dateStyle:'short',timeStyle:'medium',hour12:false});
      const total=data.countries.reduce((s,row)=>s+row.n,0);
      panel.append(button('刷新最新',()=>likeStats()),el('h3','累计 '+total+' 赞'),
        el('p',data.countries.map(r=>region(r.country)+' '+r.n).join('　·　')),
        el('small','按服务器收到点赞时的北京时间和页面进度记录。地区根据网络出口估算。旧记录缺失的资料显示为未知。'));
      const table=el('table');
      table.style.cssText='width:100%;font-size:13px;text-align:left;line-height:1.8';
      const header=table.insertRow();
      for(const t of ['序号','收到时间','国家或地区','进度'])header.append(el('th',t));
      for(const r of data.items){
        const row=table.insertRow();
        for(const value of ['#'+r.id,r.received?time.format(r.received):'未知',region(r.country),r.stage==null?'未知':r.stage+'%'])row.insertCell().textContent=value;
      }
      panel.append(table);
      if(data.more)panel.append(button('更早的点赞',()=>likeStats(data.items.at(-1).id)));
    }catch{if(v===version)note.textContent=error}
  }
  function moderate(filter=false){
    open('admin',admin);panel.append(button(statsTitle,()=>likeStats()),button(filter?all:reports,()=>moderate(!filter)));history('admin',filter);
  }
  const inbox=button(dm,()=>compose());
  function identify(user,recovery){
    if(user?.name!==me?.name||!user){close();secret.replaceChildren();}
    me=user;
    for(const actions of root.querySelectorAll('.message-tools'))actions.hidden=actions.dataset.author===user?.name;
    tabs.replaceChildren();
    if(user){
      inbox.textContent=dm+(user.unread?' ('+user.unread+')':'');
      tabs.append(inbox,button(generate,security));
      if(user.admin)tabs.append(button(admin,()=>moderate()),button(statsTitle,()=>likeStats()));
    }else tabs.append(button(forgot,security));
    if(recovery)showCode(recovery);
    root.classList.toggle('chat-signed',!!user);
  }
  identify();
  return {identify,badge,decorate(row,m){
    const actions=el('div');actions.className='message-tools';
    actions.append(button(dm,()=>compose(m.name)),button(report,async e=>{
      try{await request('report',{id:m.id});e.target.textContent=reported;e.target.disabled=true;}
      catch{note.textContent=error;}
    }));
    actions.dataset.author=m.name;actions.hidden=m.name===me?.name;row.append(actions);
  },async poll(){
    if(!me)return;
    try{
      const current=me,{user}=await request('me');
      if(user&&current===me){
        inbox.textContent=dm+(user.unread?' ('+user.unread+')':'');
        if(mode==='inbox'&&user.unread){
          panel.querySelectorAll(':scope > div').forEach(e=>e.remove());
          version++;history('inbox');
        }
      }
    }catch{}
  }};
};
