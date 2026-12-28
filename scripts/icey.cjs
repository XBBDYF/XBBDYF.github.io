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
 const card=`<a class="ice-card" href="${href}"><img alt="" src="${art}" width="1440" height="509" loading="lazy"><div><small>${label}</small>${heading}<div class="ice-meter">PSP v1.0.0 · PS Vita v1.0.1</div><span class="ice-more">${label} ↗</span></div></a>`;
 const progress=7;
 const updates={
  'zh-Hans':['测试程序','我试了一种新的 3D 优化方案，帧率一下子冲到了原来的六倍多！这对我来说是史诗级的进展。现在我正琢磨，怎么把它用到《米塔》和以后的移植里。'],
  'zh-Hant':['測試程式','我試了一種新的 3D 最佳化方案，幀率一下子衝到原本的六倍多！這對我來說是史詩級的進展。現在我正研究怎麼把它用在《米塔》和之後的移植上。'],
  en:['Test program','My new 3D optimization pushed the test program to over six times its original frame rate! That’s huge for me. I’m figuring out how to use it in MiSide and future ports.'],
  ja:['テスト用プログラム','新しい3D最適化を試したら、フレームレートが一気に6倍以上に！ 自分にとっては大きな突破口です。今は『MiSide』や今後の移植にどう生かせるか考えています。'],
  ko:['테스트 프로그램','새로운 3D 최적화 방법을 적용해 보니 프레임률이 6배 넘게 올랐어요! 제겐 엄청난 진전이에요. 미사이드와 앞으로의 이식 작업에 어떻게 활용할지 고민 중입니다.'],
  de:['Testprogramm','Mit meiner neuen 3D-Optimierung lief das Testprogramm mit mehr als der sechsfachen Bildrate! Ein riesiger Schritt für mich. Jetzt tüftle ich daran, wie ich das für MiSide und weitere Portierungen nutzen kann.'],
  fr:['Programme de test','Ma nouvelle optimisation 3D a plus que sextuplé la fréquence d’images du test ! C’est énorme pour moi. Je cherche comment l’appliquer à MiSide et à mes prochains portages.'],
  es:['Programa de prueba','¡Mi nueva optimización 3D multiplicó por más de seis los FPS de la prueba! Para mí es un avance enorme. Estoy viendo cómo aplicarla a MiSide y a futuros ports.'],
  pt:['Programa de teste','Com a nova otimização 3D, a taxa de quadros no teste passou de seis vezes a original! É um avanço enorme para mim. Estou estudando como usar isso em MiSide e nos próximos ports.'],
  it:['Programma di test','Con la nuova ottimizzazione 3D ho più che sestuplicato gli FPS del test! Per me è un enorme passo avanti. Sto cercando di applicarla a MiSide e ai prossimi porting.'],
  ru:['Тестовая программа','С новой оптимизацией 3D частота кадров в тесте выросла более чем в шесть раз! Для меня это огромный прорыв. Думаю, как применить этот метод в MiSide и будущих портах.'],
  pl:['Program testowy','Dzięki nowej optymalizacji 3D liczba klatek w teście wzrosła ponad sześciokrotnie! To dla mnie wielki przełom. Pracuję nad tym, jak wykorzystać tę metodę w MiSide i kolejnych portach.'],
  tr:['Test programı','Yeni 3D optimizasyonuyla testte kare hızı altı katın üzerine çıktı! Bu benim için dev bir adım. Şimdi bunu MiSide ve gelecek portlarda nasıl kullanabileceğimi araştırıyorum.'],
  th:['โปรแกรมทดสอบ','ผมลองวิธีปรับแต่ง 3D แบบใหม่ เฟรมเรตในการทดสอบพุ่งเป็นกว่า 6 เท่าของเดิม! นี่เป็นก้าวสำคัญมากสำหรับผม ตอนนี้กำลังหาวิธีนำไปใช้กับ MiSide และเกมที่จะพอร์ตต่อไป']
 };
 const [test,note]=updates[lang]||updates[lang.split('-')[0]]||updates.en;
 const phase=test+' · 20 → 133 FPS';
 const locale=zh?null:require('../icey/locales/'+(lang==='es-419'?'es':lang==='pt'?'pt-BR':lang)+'.json');
 const download=tw?'下載艾希':zh?'下载艾希':locale.download+' · ICEY';
 const next=tw?'我的下一個移植專案':zh?'我的下一个移植项目':ja?'次の移植プロジェクト':'NEXT PORT';
 const {group,invite}=require('./community.cjs');
 const modal=`<a href="${href}" id="new-ice"><img width="48" height="48" loading="lazy" alt="" src="/icey/preview/vita-icon.png"><span><small>NEW GAME</small>${label} ↗</span></a>
 <dialog id="icey" class="mi-room" aria-labelledby="miside-title">
 <div class="mi-top"><a href="${href}#download"><img width="48" height="48" loading="lazy" alt="" src="/icey/preview/vita-icon.png"><b>${download} ↗</b><small>PSP v1.0.0 · PS Vita v1.0.1</small></a><button type="button" class="dismiss" aria-label="${close}" autofocus>×</button></div>
 <div class="mi-scene">
 <img width="1280" height="720" loading="lazy" class="mi-photo" src="${url('miside-room.webp')}" alt=""><img width="1280" height="720" loading="lazy" class="mi-photo mi-night" src="${url('miside-dark.webp')}" alt="">
 <div class="mi-brand"><small>♥　${next}</small><h2 id="miside-title">MiSide</h2><b>${zh?'米塔　/　':''}PSP + PS Vita</b></div>
 <button class="mi-light" type="button" aria-pressed="false" data-light="${tw?'開燈':zh?'开灯':ja?'点灯':'Light on'}"><span aria-hidden="true">☾</span> ${tw?'關燈':zh?'关灯':ja?'消灯':'Light off'}</button>
 <a class="mi-source" href="https://store.steampowered.com/app/2527500/MiSide/" target="_blank" rel="noopener">${tw?'原作畫面':zh?'原作画面':ja?'原作画面':'PC'} · Steam ↗</a></div>
 <div class="ice-info miside">
 <div class="mi-head"><strong><span aria-hidden="true">♥</span> ${phase}</strong><b>${progress}%</b></div>
 <p>${note}</p>
 <div class="ice-track" style="--progress:${progress}%" role="progressbar" aria-labelledby="miside-title" aria-valuenow="${progress}" aria-valuetext="${progress}% · ${phase}"><span><i></i></span></div>
 <div class="mi-scale" aria-hidden="true">${[0,25,50,75,100].map(n=>`<span style="left:${n}%">${n}%</span>`).join('')}</div>
 <div class="mi-contact"><div><a href="mailto:3415574663@qq.com">✉ 3415574663@qq.com</a><a href="${invite}" target="_blank" rel="noopener">${zh?'QQ 交流 7 群':'QQ #7'} · ${group} ↗</a></div>
 <button type="button" data-ice-close>${close} →</button></div></div></dialog>`;
 return {card,dialog:modal.slice(modal.indexOf('<dialog')),wrap:html=>require('./christmas.cjs')(html,prefix,hash,lang).replace('</head>',`<link rel="stylesheet" href="${url('icey.css')}"><script defer src="${url('icey.js')}"></script></head>`).replace('</body>',modal+'</body>')};
};
