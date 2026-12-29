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
 const progress=25;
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
  'zh-Hans':'准备重构整个项目|抱歉，让大家久等了。为了让掌机版玩起来更接近 PC 原版，我决定重构整个项目。要做的工作比原计划多了很多，所以我把整体进度从 50% 调回了 25%。谢谢大家一直等我。|游戏截图|房间全景|书桌',
  'zh-Hant':'準備重構整個專案|抱歉，讓大家久等了。為了讓掌機版玩起來更接近 PC 原版，我決定重構整個專案。工作量比原先預估多了很多，所以我把整體進度從 50% 調回了 25%。謝謝大家的耐心。|遊戲截圖|房間全景|書桌',
  en:'Planning a full rebuild|I’m sorry for the extra wait. I’ve decided to rework the entire port to bring it closer to the PC original. That adds a lot of work, so I’ve revised my progress estimate from 50% to 25%. Thanks for sticking with me.|Game screenshots|Apartment overview|Desk',
  ja:'全面改修に向けて|お待たせしてすみません。PC 版の遊び心地にもっと近づけるため、移植版全体を作り直すことにしました。作業量が大幅に増えるため、進捗を 50% から 25% に見直しました。いつも応援ありがとうございます。|ゲーム画面|部屋の全景|デスク',
  ko:'전면 개편 준비 중|더 기다리게 해 드려 죄송합니다. PC 원작의 플레이 감각에 더 가까워지도록 이식판 전체를 다시 손보기로 했습니다. 작업량이 크게 늘어 진행률을 50%에서 25%로 조정했습니다. 기다려 주셔서 감사합니다.|게임 화면|방 전체 모습|책상',
  de:'Umfassende Überarbeitung geplant|Tut mir leid, dass ihr länger warten müsst. Ich werde die gesamte Portierung überarbeiten, damit sie sich mehr wie das PC-Original spielt. Das bedeutet viel mehr Arbeit, daher habe ich den Fortschritt von 50% auf 25% korrigiert. Danke für eure Geduld!|Spielbilder|Wohnung|Schreibtisch',
  fr:'Refonte complète prévue|Désolé de vous faire attendre. J’ai décidé de revoir tout le portage pour me rapprocher des sensations de la version PC. Cela représente beaucoup plus de travail, donc je réévalue l’avancement de 50% à 25%. Merci pour votre patience !|Captures du jeu|Appartement|Bureau',
  es:'Revisión completa prevista|Perdón por la espera. He decidido rehacer toda la adaptación para que se juegue más como el original de PC. Eso supone mucho más trabajo, así que he revisado el progreso del 50% al 25%. Gracias por la paciencia.|Capturas del juego|Apartamento|Escritorio',
  pt:'Reformulação completa planejada|Desculpem pela espera. Decidi refazer toda a adaptação para aproximar a jogabilidade da versão de PC. Isso aumenta bastante o trabalho, então reajustei o progresso de 50% para 25%. Obrigado pela paciência!|Capturas do jogo|Apartamento|Escrivaninha',
  it:'Revisione completa in programma|Scusate per l’attesa. Ho deciso di rielaborare l’intera conversione per avvicinarla all’esperienza su PC. Il lavoro aumenta parecchio, quindi ho rivisto la stima dei progressi dal 50% al 25%. Grazie per la pazienza!|Schermate di gioco|Appartamento|Scrivania',
  pl:'Planuję gruntowną przebudowę|Przepraszam, że musicie dłużej czekać. Chcę przebudować cały port, by grało się jak na PC. To oznacza znacznie więcej pracy, więc zmieniam ocenę postępu z 50% na 25%. Dziękuję za cierpliwość!|Zrzuty z gry|Mieszkanie|Biurko',
  ru:'Планирую переработать весь порт|Простите, что придётся ждать дольше. Я решил переработать весь порт, чтобы игра ощущалась ближе к оригиналу на ПК. Работы станет гораздо больше, поэтому я пересмотрел оценку готовности с 50% до 25%. Спасибо за терпение!|Скриншоты игры|Квартира|Стол',
  tr:'Kapsamlı yenileme planı|Sizi daha fazla bekleteceğim için özür dilerim. PC sürümündeki oynanışa yaklaşmak için tüm projeyi yeniden ele almaya karar verdim. İş yükü çok artacağı için ilerleme tahminimi %50’den %25’e çektim. Sabrınız için teşekkürler!|Oyun görüntüleri|Daire|Masa',
  th:'เตรียมปรับโครงสร้างทั้งโครงการ|ขอโทษที่ทำให้รอนานขึ้นครับ ผมตัดสินใจปรับโครงสร้างทั้งโครงการเพื่อให้เล่นได้ใกล้เคียงกับต้นฉบับบน PC มากขึ้น งานจึงเพิ่มขึ้นมาก ผมเลยปรับความคืบหน้าจาก 50% เป็น 25% ขอบคุณที่รอกันนะครับ|ภาพจากเกม|ภาพรวมห้อง|โต๊ะทำงาน'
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
 <div class="ice-track" style="--progress:${progress}%;--offset:${10-progress/5}px" role="progressbar" aria-labelledby="miside-title" aria-valuenow="${progress}" aria-valuetext="${progress}% · ${phase}"><span><i></i></span></div>
 <div class="mi-scale" aria-hidden="true">${[0,25,50,75,100].map(n=>`<span style="left:${n}%"${n===progress?' class="mi-current"':''}>${n}%</span>`).join('')}</div>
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
