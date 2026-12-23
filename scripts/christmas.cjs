const messages={
 'zh-Hans':'祝大家圣诞快乐！|平安夜 × 疯狂星期四|12 月 24 日，平安夜，也是疯狂星期四。领域展开——无限续杯！|关闭圣诞装饰',
 'zh-Hant':'祝大家聖誕快樂！|平安夜 × 瘋狂星期四|12 月 24 日，平安夜，也是瘋狂星期四。領域展開——無限續杯！|關閉聖誕裝飾',
 en:'Merry Christmas, everyone!|Christmas Eve × Crazy Thursday|Christmas Eve falls on KFC’s Crazy Thursday. Domain Expansion: Unlimited Refills!|Hide Christmas decorations',
 ja:'みんな、メリークリスマス！|聖夜 × クレイジーサーズデー|12月24日はクリスマスイブ、そしてケンタッキーの木曜日。領域展開「無限おかわり」！|クリスマスの飾りを非表示',
 ko:'모두 메리 크리스마스!|크리스마스 이브 × 미친 목요일|12월 24일은 KFC의 미친 목요일! 영역 전개, 무한 리필!|크리스마스 장식 숨기기',
 fr:'Joyeux Noël à tous !|Réveillon × Jeudi fou|Le réveillon tombe le jeudi fou de KFC. Extension du territoire : boissons à volonté !|Masquer les décorations',
 de:'Frohe Weihnachten euch allen!|Heiligabend × Crazy Thursday|Heiligabend fällt auf den Crazy Thursday von KFC. Domänenerweiterung – endlos nachfüllen!|Weihnachtsdeko ausblenden',
 es:'¡Feliz Navidad a todos!|Nochebuena × Jueves Loco|¡Nochebuena coincide con el Jueves Loco de KFC! Expansión de dominio: ¡recargas infinitas!|Ocultar adornos navideños',
 pt:'Feliz Natal, pessoal!|Véspera de Natal × Quinta Maluca|A véspera de Natal caiu na Quinta Maluca do KFC. Expansão de domínio: refil infinito!|Ocultar decoração de Natal',
 it:'Buon Natale a tutti!|Vigilia × Giovedì folle|La vigilia cade nel giovedì folle di KFC. Espansione del dominio: bibite illimitate!|Nascondi le decorazioni',
 pl:'Wesołych Świąt wszystkim!|Wigilia × Szalony Czwartek|Wigilia wypada w Szalony Czwartek w KFC. Rozszerzenie domeny: dolewki bez końca!|Ukryj dekoracje',
 ru:'Всех с Рождеством!|Сочельник × Безумный четверг|Сочельник совпал с безумным четвергом KFC. Расширение территории — бесконечная добавка!|Скрыть украшения',
 tr:'Herkese mutlu Noeller!|Noel arifesi × Çılgın Perşembe|Noel arifesi KFC’nin Çılgın Perşembe gününe denk geldi. Alan genişletme: sınırsız içecek!|Süsleri gizle',
 th:'สุขสันต์วันคริสต์มาสทุกคน!|คริสต์มาสอีฟ × พฤหัสสุดเพี้ยน|คริสต์มาสอีฟตรงกับวันพฤหัสสุดเพี้ยนของ KFC กางอาณาเขต เติมน้ำไม่อั้น!|ซ่อนของตกแต่ง'
};

function initChristmas(){
 const bar=document.getElementById('xb-xmas');
 const key='xb-christmas-2026-hidden';
 try{if(localStorage.getItem(key))return;}catch{}
 bar.hidden=false;
 bar.querySelector('button').onclick=()=>{
   bar.hidden=true;
   try{localStorage.setItem(key,'1');}catch{}
 };
 const card=bar.querySelector('details');
 card.addEventListener('toggle',()=>{
   const pic=card.querySelector('img[data-full]');
   if(card.open&&pic&&!pic.hasAttribute('src'))pic.src=pic.dataset.full;
 });
}

module.exports=function decorate(html,prefix,hash,lang){
 if(!require('./christmas.json').enabled)return html;
 const [wish,label,joke,close]=(messages[lang]||messages[lang.split('-')[0]]||messages.en).split('|');
 const asset=name=>prefix+'assets/christmas'+name+'?v='+hash('assets/christmas'+name);
 const bar=`<div id="xb-xmas" hidden>
 <details><summary>
 <img loading="lazy" decoding="async" src="${asset('-thumb.webp')}" width="106" height="56" alt="">
 <span><b>${wish}</b><small><time datetime="2026-12-24">12.24</time> ${label} <i aria-hidden="true">⌄</i></small></span>
 </summary>
 <div class="xb-card"><p>${joke}</p><a href="${asset('.webp')}" target="_blank" rel="noopener"><img loading="lazy" decoding="async" width="1280" height="1024" data-full="${asset('.webp')}" alt="五条悟 × 宿傩 · Gojo × Sukuna · KFC"></a></div></details>
 <button type="button" title="${close}" aria-label="${close}">×</button></div><script>(${initChristmas})()</script>`;
 return html.replace('</head>',`<link rel="stylesheet" href="${asset('.css')}"></head>`).replace('<header',bar+'<header');
};
