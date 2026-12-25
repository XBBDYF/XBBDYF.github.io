const labels={
 'zh-Hans':'我的下一个移植项目|艾希|开发进度|查看游戏画面|继续浏览|非官方移植 · 开发中|连续主线均值（模拟器）',
 'zh-Hant':'我的下一個移植專案|艾希|開發進度|查看遊戲畫面|繼續瀏覽|非官方移植 · 開發中|連續主線均值（模擬器）',
 en:'My next port|ICEY|Progress|View screenshots|Continue browsing|Unofficial port in development|Campaign average in the emulator, not on hardware',
 ja:'次の移植プロジェクト|ICEY|進捗|ゲーム画面を見る|閉じる|非公式移植・開発中|メインストーリーの平均値。実機での測定ではありません',
 ko:'다음 이식 프로젝트|ICEY|진행률|게임 화면 보기|닫기|비공식 이식 개발 중|메인 스토리 평균, 실기 측정값 아님',
 fr:'Mon prochain portage|ICEY|Avancement|Voir les captures|Fermer|Portage non officiel en cours|Moyenne en campagne sur émulateur, hors console',
 de:'Mein nächster Port|ICEY|Fortschritt|Spielbilder ansehen|Schließen|Inoffizieller Port in Arbeit|Kampagnenschnitt im Emulator, kein Hardwaretest',
 es:'Mi próxima adaptación|ICEY|Progreso|Ver capturas|Cerrar|Adaptación no oficial en desarrollo|Media de la campaña en emulador, no en consola',
 pt:'Minha próxima adaptação|ICEY|Progresso|Ver capturas|Fechar|Versão não oficial em desenvolvimento|Média da campanha no emulador, não no console',
 it:'Il mio prossimo porting|ICEY|Progresso|Guarda le immagini|Chiudi|Porting non ufficiale in sviluppo|Media della campagna su emulatore, non su console',
 pl:'Mój kolejny port|ICEY|Postęp|Zobacz zrzuty ekranu|Zamknij|Nieoficjalny port w przygotowaniu|Średnia z kampanii w emulatorze, nie na konsoli',
 ru:'Мой следующий порт|ICEY|Готовность|Скриншоты|Закрыть|Неофициальный порт в разработке|Среднее по сюжету в эмуляторе, не на консоли',
 tr:'Sıradaki uyarlamam|ICEY|İlerleme|Ekran görüntüleri|Kapat|Resmî olmayan uyarlama geliştiriliyor|Hikâye ortalaması emülatörde ölçüldü, konsolda değil',
 th:'โปรเจกต์พอร์ตถัดไปของผม|ICEY|ความคืบหน้า|ดูภาพเกม|ปิด|พอร์ตไม่เป็นทางการ อยู่ระหว่างพัฒนา|ค่าเฉลี่ยโหมดเนื้อเรื่องในอีมูเลเตอร์ ไม่ใช่เครื่องจริง'
};
// PSP-1000 scene estimates reported by the developer, separate from emulator timings.
module.exports=function preview(prefix,hash,lang='zh-Hans'){
 const [,title,,,close]=(labels[lang]||labels[lang.split('-')[0]]||labels.en).split('|');
 const url=file=>prefix+'assets/'+file+'?v='+hash('assets/'+file);
 const art=url('icey/cover.webp');
 const heading=`<span class="ice-tag">PSP / PS Vita</span><span class="ice-name">${title}${title==='ICEY'?'':' <i>ICEY</i>'}</span>`;
 const zh=lang.startsWith('zh'),ja=lang==='ja',tw=lang==='zh-Hant';
 const label=tw?'艾希已發佈':zh?'艾希已发布':ja?'ICEY 配信開始':'ICEY is out';
 const href='/icey/?lang='+encodeURIComponent(lang);
 const card=`<a class="ice-card" href="${href}"><img alt="" src="${art}" width="1440" height="509" loading="lazy"><div><small>${label}</small>${heading}<div class="ice-meter">v1.0.0　/　PSP + PS Vita</div><span class="ice-more">${label} ↗</span></div></a>`;
 const modal=`<a href="${href}" id="new-ice"><img alt="" src="/icey/preview/vita-icon.png"><span><small>NEW GAME</small>${label} ↗</span></a>
 <dialog id="icey" aria-labelledby="ice-title">
 <button type="button" class="dismiss" aria-label="${close}" autofocus>×</button>
 <div class="ice-cover"><img alt="" src="${art}" width="1440" height="509"><div id="ice-title"><small>12.25　/　v1.0.0</small>${heading}</div></div>
 <div class="ice-info"><h2>${tw?'聖誕快樂，艾希來了。':zh?'圣诞快乐，艾希来了。':ja?'メリークリスマス、ICEY 登場！':'Merry Christmas. ICEY is here.'}</h2>
 <p>${tw?'從森林的第一道門，到旁白不想讓你走的那條路，現在都可以帶在身上了。':zh?'从森林的第一道门，到旁白不想让你走的那条路，现在都可以带在身上了。挑一台掌机，出发吧。':ja?'PSP と PS Vita で、ナレーターの指示に従うかどうかはあなた次第。':'Follow the narrator or find your own way on PSP and PS Vita.'}</p>
 <div class="release-links"><a href="${href}#download">${tw?'下載遊戲':zh?'下载游戏':ja?'ダウンロード':'Download'} ↓</a><a target="_blank" rel="noopener" href="https://www.bilibili.com/video/BV1YZS8zUEzg/">▶ ${tw?'B 站宣傳片':zh?'B 站宣传片':ja?'予告編':'Trailer'}</a><a href="${href}">${tw?'遊戲官網':zh?'游戏官网':ja?'ゲーム紹介':'Explore ICEY'} →</a></div></div></dialog>`;
 return {card,wrap:html=>require('./christmas.cjs')(html,prefix,hash,lang).replace('</head>',`<link rel="stylesheet" href="${url('icey.css')}"><script defer src="${url('icey.js')}"></script></head>`).replace('</body>',modal+'</body>')};
};
