(async()=>{
 if(location.hash&&location.hash!=='#icey')return;
 const r=await fetch('/icey/miside.json',{cache:'no-cache'});
 if(!r.ok)return;
 const {dialogs,css,js}=await r.json();
 const style=document.createElement('link');
 style.rel='stylesheet';
 style.href='/assets/icey.css?v='+css;
 style.onload=()=>{
   document.body.insertAdjacentHTML('beforeend',dialogs[document.documentElement.lang]||dialogs.en);
   const script=document.createElement('script');
   script.src='/assets/icey.js?v='+js;
   document.body.append(script);
 };
 document.head.append(style);
})().catch(()=>{});
