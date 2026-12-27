(()=>{
 const ja=document.documentElement.lang==='ja';
 if(!ja){
   const pref=new URLSearchParams(location.search).get('lang');
   let saved;
   try{saved=localStorage.getItem('xb-language')}catch{}
   if(/^ja/i.test(pref||saved||navigator.language))location.replace('ja.html'+location.hash);
   return;
 }
 const link=document.getElementById('package'),unlock=document.getElementById('unlock');
 const status=document.getElementById('status'),initial=status.textContent;
 const api=location.hostname==='127.0.0.1'?'':document.getElementById('discussion').dataset.api;
 let sequence=0;
 document.addEventListener('puregirl-access',async({detail:{member,jump}})=>{
   const id=++sequence;
   link.hidden=true;link.removeAttribute('href');unlock.hidden=false;
   status.textContent=initial;
   if(!member)return;
   try{
     let cursor='';
     while(sequence===id){
       const response=await fetch(api+'/api/comments/post-puregirl'+cursor,{cache:'no-store'});
       if(!response.ok)throw Error();
       const {items,more}=await response.json();
       if(id!==sequence)return;
       if(items.some(item=>item.name===member)){
         const v=link.dataset.version;
         link.href='https://github.com/XBBDYF/XBBDYF.github.io/releases/download/puregirl-v'+v+'/PureGirl-PSP-v'+v+'.zip';
         link.hidden=false;unlock.hidden=true;
         status.textContent='コメントありがとうございます！ 日本語原文を収録した最新版です。';
         if(jump)link.scrollIntoView({block:'center'});
         return;
       }
       if(!more||!items.length)return;
       cursor='?before='+encodeURIComponent(items.at(-1).id);
     }
   }catch{
     if(id===sequence)status.textContent='コメントを確認できませんでした。ページを再読み込みしてください。';
   }
 });
})();
