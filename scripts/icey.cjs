// ICEY 0.7.3: PIC1-master, R73FX_15-000782, R73FX_35-005192, R73I_hold-000820.
// Progress supplied by the author. Continuous campaign timing: PERFORMANCE.md, G7_V73.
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
module.exports=function preview(prefix,hash,lang='zh-Hans'){
 const [intro,title,progress,open,close,state,detail]=(labels[lang]||labels[lang.split('-')[0]]||labels.en).split('|');
 const url=file=>prefix+'assets/'+file+'?v='+hash('assets/'+file);
 const art=url('icey/cover.webp');
 const heading=`<span class="ice-tag">PSP / PS Vita</span><span class="ice-name">${title}${title==='ICEY'?'':' <i>ICEY</i>'}</span>`;
 const meter=`<div class="ice-meter"><span>${progress}</span><b>80%</b></div><div class="ice-track"><span></span></div>`;
 const card=`<a class="ice-card" href="#icey" data-ice-open><img alt="" src="${art}" width="1440" height="509" loading="lazy"><div><small>${intro}</small>${heading}${meter}<span class="ice-more"><b>PPSSPP · ≈60 FPS</b> ${open} ↗</span></div></a>`;
 const shots=[0,1,2].map(i=>`<a href="${url('icey/play-'+i+'.webp')}" target="_blank" rel="noopener" aria-label="${open} · 0${i+1}"><img loading="lazy" src="${url('icey/play-'+i+'.webp')}" width="480" height="272" alt=""></a>`).join('');
 const modal=`<dialog id="icey" aria-labelledby="ice-title">
 <button type="button" class="dismiss" aria-label="${close}" autofocus>×</button>
 <div class="ice-cover"><img alt="" src="${art}" width="1440" height="509" loading="lazy"><div id="ice-title"><small>${intro}</small>${heading}</div></div>
 <div class="ice-info">${meter}<div class="ice-frames">${shots}</div>
 <div class="ice-stats"><b>≈ 60 FPS</b><div>PPSSPP · PSP-1000 · 480 × 272<br><span>${detail} · 59.932 FPS</span></div></div>
 <div class="ice-foot"><span>${state} · v0.7.3</span><button type="button" data-ice-close>${close} →</button></div></div></dialog>`;
 return {card,wrap:html=>html.replace('</head>',`<link rel="stylesheet" href="${url('icey.css')}"><script defer src="${url('icey.js')}"></script></head>`).replace('</body>',modal+'</body>')};
};
