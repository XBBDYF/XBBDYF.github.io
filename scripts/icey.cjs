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
 const progress=50;
 const shots={
 'zh-Hans':'PSP 真机实拍|主菜单|成就|服装试穿','zh-Hant':'PSP 實機拍攝|主選單|成就|服裝試穿',
 en:'On PSP hardware|Main menu|Achievements|Outfit preview',ja:'PSP 実機撮影|メインメニュー|実績|衣装の試着',ko:'PSP 실기 사진|메인 메뉴|도전 과제|의상 미리보기',
 fr:'Sur PSP|Menu principal|Succès|Essayage',de:'Auf der PSP|Hauptmenü|Erfolge|Anprobe',
 es:'En una PSP real|Menú principal|Logros|Vestuario',pt:'No PSP real|Menu principal|Conquistas|Provador',
 it:'Su PSP|Menu principale|Obiettivi|Costumi',pl:'Zdjęcia z PSP|Menu główne|Osiągnięcia|Przymierzalnia',
 ru:'Фото с PSP|Главное меню|Достижения|Примерка',tr:'PSP’de çekildi|Ana menü|Başarımlar|Kıyafetler',
 th:'ภาพถ่ายจากเครื่อง PSP|เมนูหลัก|ความสำเร็จ|ลองชุด'
 };
 const gameplay={
  'zh-Hans':'房间探索|第一天对话|切蔬菜|输入名字','zh-Hant':'房間探索|第一天對話|切蔬菜|輸入名字',
  en:'Room exploration|Day 1 dialogue|Chopping vegetables|Name entry',
  ja:'部屋の探索|1日目の会話|野菜を切る|名前入力',ko:'방 탐색|첫날 대화|채소 썰기|이름 입력',
  de:'Erkundung|Dialog am Tag 1|Gemüse schneiden|Namenseingabe',
  fr:'Exploration|Dialogue du jour 1|Découpe de légumes|Saisie du nom',
  es:'Exploración|Diálogo del día 1|Cortar verduras|Elegir nombre',
  pt:'Exploração|Diálogo do dia 1|Cortar legumes|Inserir nome',
  it:'Esplorazione|Dialogo del giorno 1|Taglio delle verdure|Scelta del nome',
  pl:'Eksploracja|Rozmowa dnia 1|Krojenie warzyw|Wpisywanie imienia',
  ru:'Осмотр комнаты|Диалог в день 1|Нарезка овощей|Ввод имени',
  tr:'Odayı keşfet|İlk gün sohbeti|Sebze doğrama|İsim girişi',
  th:'สำรวจห้อง|บทสนทนาวันแรก|หั่นผัก|ตั้งชื่อ'
 };
 const latest=(gameplay[lang]||gameplay[lang.split('-')[0]]||gameplay.en).split('|');
 const [device,...shotLabels]=(shots[lang]||shots[lang.split('-')[0]]||shots.en).split('|');
 const stages={
  'zh-Hans':'主体已完成，开始测试|我正在逐段排查 Bug，调整玩起来不顺的地方。当前测试在 30 FPS 以上，部分场景超过 100 FPS。|游戏截图|房间全景|书桌',
  'zh-Hant':'主體已完成，開始測試|我正在逐段排查 Bug，調整玩起來不順的地方。目前測試在 30 FPS 以上，部分場景超過 100 FPS。|遊戲截圖|房間全景|書桌',
  en:'Main game largely complete|I’m testing for bugs and smoothing out rough spots. Current tests show 30+ FPS, with some scenes above 100 FPS.|Game screenshots|Apartment overview|Desk',
  ja:'本編はほぼ完成|テストを始め、不具合や遊びにくい部分を直しています。現在は30 FPS以上で、一部のシーンでは100 FPSを超えます。|ゲーム画面|部屋の全景|デスク',
  ko:'본편 대부분 완성|테스트를 시작해 버그와 불편한 부분을 고치고 있어요. 현재 30 FPS 이상이며 일부 장면은 100 FPS를 넘어요.|게임 화면|방 전체 모습|책상',
  de:'Hauptspiel weitgehend fertig|Ich teste jetzt das Spiel, behebe Fehler und verbessere den Spielfluss. Aktuell über 30 FPS, in manchen Szenen über 100 FPS.|Spielbilder|Wohnung|Schreibtisch',
  fr:'Jeu en grande partie terminé|Je teste le jeu et corrige les bugs et les passages maladroits. Plus de 30 FPS en test, parfois plus de 100 FPS.|Captures du jeu|Appartement|Bureau',
  es:'Juego casi completo|Estoy probando el juego, corrigiendo errores y puliendo la jugabilidad. Más de 30 FPS en pruebas y más de 100 FPS en algunas escenas.|Capturas del juego|Apartamento|Escritorio',
  pt:'Jogo quase completo|Estou testando o jogo, corrigindo bugs e ajustando a jogabilidade. Mais de 30 FPS nos testes e mais de 100 FPS em algumas cenas.|Capturas do jogo|Apartamento|Escrivaninha',
  it:'Gioco quasi completo|Sto testando il gioco, correggendo bug e migliorando la giocabilità. Oltre 30 FPS nei test e oltre 100 FPS in alcune scene.|Schermate di gioco|Appartamento|Scrivania',
  pl:'Gra w większości gotowa|Testuję grę, usuwam błędy i poprawiam rozgrywkę. W testach ponad 30 FPS, w niektórych scenach ponad 100 FPS.|Zrzuty z gry|Mieszkanie|Biurko',
  ru:'Игра в основном готова|Тестирую игру, исправляю ошибки и дорабатываю неудобные моменты. В тестах выше 30 FPS, в отдельных сценах выше 100 FPS.|Скриншоты игры|Квартира|Стол',
  tr:'Oyun büyük ölçüde hazır|Testlere başladım, hataları düzeltiyor ve oynanışı iyileştiriyorum. Testlerde 30 FPS üzeri, bazı sahnelerde 100 FPS üzeri.|Oyun görüntüleri|Daire|Masa',
  th:'ตัวเกมเกือบเสร็จแล้ว|เริ่มทดสอบ แก้บั๊กและปรับจุดที่เล่นไม่ลื่นไหล ผลทดสอบตอนนี้เกิน 30 FPS และบางฉากเกิน 100 FPS|ภาพจากเกม|ภาพรวมห้อง|โต๊ะทำงาน'
 };
 const [phase,testing,gameShots,...rooms]=(stages[lang]||stages[lang.split('-')[0]]||stages.en).split('|');
 const locale=zh?null:require('../icey/locales/'+(lang==='es-419'?'es':lang==='pt'?'pt-BR':lang)+'.json');
 const download=tw?'下載艾希':zh?'下载艾希':locale.download+' · ICEY';
 const next=tw?'我的下一個移植專案':zh?'我的下一个移植项目':ja?'次の移植プロジェクト':'NEXT PORT';
 const {group,invite}=require('./community.cjs');
 const likes={
  'zh-Hans':'感兴趣的话，在这里点个赞吧！|谢谢支持，已点赞','zh-Hant':'感興趣的話，在這裡按個讚吧！|謝謝支持，已按讚',
  en:'Interested? Leave a like!|Thanks for your like!',ja:'気になったら「いいね」！|いいね、ありがとう！',
  ko:'관심 있다면 좋아요를 눌러 주세요!|좋아요 감사합니다!',fr:'Ça vous intéresse ? Un petit cœur !|Merci pour votre soutien !',
  de:'Interessiert? Lass ein Herz da!|Danke für dein Herz!',es:'¿Te interesa? ¡Dale me gusta!|¡Gracias por tu apoyo!',
  pt:'Curtiu? Deixe um like!|Valeu pelo apoio!',it:'Ti interessa? Lascia un mi piace!|Grazie per il supporto!',
  ru:'Интересно? Ставьте лайк!|Спасибо за лайк!',pl:'Podoba Ci się? Zostaw serce!|Dzięki za wsparcie!',
  tr:'İlgini çekti mi? Beğen!|Desteğin için teşekkürler!',th:'สนใจไหม กดถูกใจได้เลย!|ขอบคุณที่กดถูกใจ!'
 };
 const [ask,thanks]=(likes[lang]||likes[lang.split('-')[0]]||likes.en).split('|');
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
 <button type="button" class="mi-like" aria-pressed="false" data-thanks="${thanks}" data-api="${require('./community.cjs').api}"><span aria-hidden="true">♡</span> <span>${ask}</span> <output></output></button>
 <div class="ice-track" style="--progress:${progress}%" role="progressbar" aria-labelledby="miside-title" aria-valuenow="${progress}" aria-valuetext="${progress}% · ${phase}"><span><i></i></span></div>
 <div class="mi-scale" aria-hidden="true">${[0,25,50,75,100].map(n=>`<span style="left:${n}%">${n}%</span>`).join('')}</div>
 <p class="mi-testing">${testing.replace(/(\d+\+?) FPS/g,'$1&nbsp;FPS')}</p>
 <section class="mi-shots mi-stage"><strong>${gameShots} · PPSSPP · 19</strong><button type="button" data-step="-1" aria-label="←">‹</button><button type="button" data-step="1" aria-label="→">›</button><div>${'meet cook apartment kitchen2 cards penguins cellar cappie dance race dummies factory little mila sleepy flat_mita guardian'.split(' ').map((name,i)=>{
 const src=url('miside-qa-'+name+'.webp');
 return `<a href="${src}"><img src="${src}" width="480" height="272" alt="" loading="lazy"><span>PPSSPP · ${String(i+1).padStart(2,'0')}</span></a>`;
 }).join('')}${rooms.map((label,i)=>{
 const src=url('miside-stage-'+i+'.png');
 return `<a href="${src}"><img src="${src}" width="${i?480:1152}" height="${i?272:256}" alt="" loading="lazy"><span>${label}</span></a>`;
 }).join('')}</div></section>
 <section class="mi-shots mi-hardware"><strong>${device}</strong><button type="button" data-step="-1" aria-label="←">‹</button><button type="button" data-step="1" aria-label="→">›</button><div>${[...latest,...shotLabels].map((label,n)=>{const i=(n+3)%7;return `<a href="${url('miside-psp-'+i+'.webp')}"><img src="${url('miside-psp-'+i+'-sm.webp')}" width="480" height="360" alt="" loading="lazy"><span>${label}</span></a>`}).join('')}</div></section>
 <div class="mi-contact"><div><a href="mailto:3415574663@qq.com">✉ 3415574663@qq.com</a><a href="${invite}" target="_blank" rel="noopener">${zh?'QQ 交流 7 群':'QQ #7'} · ${group} ↗</a></div>
 <button type="button" data-ice-close>${close} →</button></div></div></dialog>`;
 return {card,dialog:modal.slice(modal.indexOf('<dialog')),wrap:html=>require('./christmas.cjs')(html,prefix,hash,lang).replace('</head>',`<link rel="stylesheet" href="${url('icey.css')}"><script defer src="${url('icey.js')}"></script></head>`).replace('</body>',modal+'</body>')};
};
