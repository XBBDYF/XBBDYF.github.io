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
// PSP-1000 scene estimates reported by the developer, separate from emulator timings.
const hardware={
 'zh-Hans':'我在 PSP-1000 真机上测试，约 90% 的场景能跑到 60 FPS，偶尔会降到 40 FPS。',
 'zh-Hant':'我在 PSP-1000 實機上測試，約 90% 的場景能跑到 60 FPS，偶爾會降到 40 FPS。',
 en:'On my PSP-1000, about 90% of scenes ran at 60 FPS, with occasional dips to 40 FPS.',
 ja:'PSP-1000 実機では約90%のシーンで60 FPS、時折40 FPSまで低下しました。',
 ko:'PSP-1000 실기에서 약 90%의 장면이 60 FPS로 실행됐고 가끔 40 FPS까지 떨어졌습니다.',
 fr:'Sur ma PSP-1000, environ 90 % des scènes tournent à 60 FPS, avec quelques baisses à 40 FPS.',
 de:'Auf meiner PSP-1000 liefen rund 90 % der Szenen mit 60 FPS, gelegentlich sank die Bildrate auf 40 FPS.',
 es:'En mi PSP-1000, cerca del 90 % de las escenas alcanzaron 60 FPS, con bajadas ocasionales a 40 FPS.',
 pt:'No meu PSP-1000, cerca de 90% das cenas rodaram a 60 FPS, com quedas ocasionais para 40 FPS.',
 it:'Sulla mia PSP-1000 circa il 90% delle scene gira a 60 FPS, con cali occasionali a 40 FPS.',
 pl:'Na moim PSP-1000 około 90% scen działało w 60 FPS, czasami z wartościami spadającymi do 40 FPS.',
 ru:'На моей PSP-1000 около 90 % сцен шли при 60 FPS, иногда частота падала до 40 FPS.',
 tr:'PSP-1000 cihazımda sahnelerin yaklaşık %90’ı 60 FPS ile çalıştı, ara sıra 40 FPS’ye düştü.',
 th:'บนเครื่อง PSP-1000 ของผม ประมาณ 90% ของฉากทำได้ 60 FPS และบางครั้งลดลงเหลือ 40 FPS'
};
const stages={
 'zh-Hans':'移植启动|战斗与关卡搭建|主线贯通|PSP 版和 PS Vita 原生版的测试已全部完成。|预计完成|英日文宣传片制作中|旧版实测|《艾希》中文版宣传片已完成，英文版和日文版正在制作中。|北京时间|宣传片将在 B 站发布',
 'zh-Hant':'移植啟動|戰鬥與關卡建置|主線貫通|PSP 版和 PS Vita 原生版的測試已全部完成。|預計完成|英日文宣傳片製作中|舊版實測|《艾希》中文版宣傳片已完成，英文版和日文版正在製作中。|北京時間|宣傳片將在 B 站發布',
 en:'Port started|Combat and levels|Main campaign playable|All tests are complete on PSP and native PS Vita.|Estimated completion|English and Japanese trailers in production|Earlier build results|The Chinese trailer for ICEY is finished. I’m working on the English and Japanese versions.|Beijing time|The trailer will premiere on Bilibili',
 ja:'移植開始|戦闘とステージの実装|メインルート開通|PSP 版と PS Vita ネイティブ版の全テストが完了しました。|完成予定|英語版・日本語版PV制作中|旧版の実測値|『ICEY』の中国語版PVが完成しました。英語版と日本語版は制作中です。|北京時間|PV は Bilibili で公開予定',
 ko:'이식 시작|전투 및 스테이지 구현|메인 스토리 진행 가능|PSP 버전과 PS Vita 네이티브 버전의 테스트를 모두 마쳤습니다.|완성 예정|영어·일본어 트레일러 제작 중|이전 버전 측정값|ICEY 중국어 트레일러를 완성했고 영어판과 일본어판을 제작 중입니다.|베이징 시간|예고편 공개 예정 · Bilibili',
 fr:'Début du portage|Combats et niveaux|Campagne jouable|Tous les tests sur PSP et sur la version native PS Vita sont terminés.|Fin prévue|Bandes-annonces en anglais et en japonais|Mesures de la version précédente|La bande-annonce chinoise d’ICEY est prête. Je prépare les versions anglaise et japonaise.|heure de Pékin|Bande-annonce à venir sur Bilibili',
 de:'Start der Portierung|Kämpfe und Levels|Kampagne spielbar|Alle Tests für PSP und die native PS Vita-Version sind abgeschlossen.|Voraussichtlicher Abschluss|Englischer und japanischer Trailer in Arbeit|Frühere Messwerte|Der chinesische Trailer zu ICEY ist fertig. Ich arbeite an der englischen und der japanischen Fassung.|Pekinger Zeit|Der Trailer erscheint auf Bilibili',
 es:'Inicio del proyecto|Combate y niveles|Campaña jugable|Ya terminé todas las pruebas de la versión de PSP y la nativa de PS Vita.|Finalización prevista|Tráilers en inglés y japonés en producción|Mediciones anteriores|El tráiler de ICEY en chino está listo. Estoy preparando las versiones en inglés y japonés.|hora de Pekín|El tráiler se publicará en Bilibili',
 pt:'Início do projeto|Combate e fases|Campanha jogável|Concluí todos os testes da versão de PSP e da versão nativa de PS Vita.|Conclusão prevista|Trailers em inglês e japonês em produção|Medições anteriores|O trailer de ICEY em chinês está pronto. Estou preparando as versões em inglês e japonês.|horário de Pequim|O trailer será publicado no Bilibili',
 it:'Inizio del porting|Combattimenti e livelli|Campagna giocabile|Ho completato tutti i test della versione PSP e di quella nativa per PS Vita.|Fine prevista|Trailer in inglese e giapponese in lavorazione|Misure precedenti|Il trailer di ICEY in cinese è pronto. Sto preparando le versioni in inglese e giapponese.|ora di Pechino|Il trailer uscirà su Bilibili',
 pl:'Początek prac|Walka i poziomy|Grywalna kampania|Wszystkie testy wersji na PSP i natywnej wersji na PS Vita zakończone.|Planowane zakończenie|Zwiastuny po angielsku i japońsku w produkcji|Wcześniejsze pomiary|Chiński zwiastun ICEY jest gotowy. Pracuję nad wersją angielską i japońską.|czas pekiński|Zwiastun ukaże się na Bilibili',
 ru:'Начало работ|Бои и уровни|Кампания проходима|Все тесты версии для PSP и нативной версии для PS Vita завершены.|Плановое завершение|В работе трейлеры на английском и японском|Прежние замеры|Китайский трейлер ICEY готов. Работаю над английской и японской версиями.|по пекинскому времени|Трейлер выйдет на Bilibili',
 tr:'Proje başlangıcı|Dövüş ve bölümler|Ana hikâye oynanabilir|PSP ve yerel PS Vita sürümlerinin tüm testleri tamamlandı.|Tahmini bitiş|İngilizce ve Japonca fragmanlar hazırlanıyor|Önceki ölçümler|ICEY’nin Çince fragmanı hazır. İngilizce ve Japonca sürümleri üzerinde çalışıyorum.|Pekin saati|Fragman Bilibili’de yayımlanacak',
 th:'เริ่มพอร์ต|ระบบต่อสู้และด่าน|เล่นเนื้อเรื่องหลักได้|ทดสอบเวอร์ชัน PSP และเวอร์ชันเนทีฟของ PS Vita ครบทั้งหมดแล้ว|คาดว่าจะเสร็จ|กำลังทำตัวอย่างภาษาอังกฤษและญี่ปุ่น|ผลทดสอบรุ่นก่อน|ตัวอย่าง ICEY ภาษาจีนเสร็จแล้ว กำลังทำเวอร์ชันภาษาอังกฤษและภาษาญี่ปุ่น|เวลาปักกิ่ง|ตัวอย่างจะเผยแพร่บน Bilibili'
};
module.exports=function preview(prefix,hash,lang='zh-Hans'){
 const [intro,title,progress,open,close,state,detail]=(labels[lang]||labels[lang.split('-')[0]]||labels.en).split('|');
 const result=hardware[lang]||hardware[lang.split('-')[0]]||hardware.en;
 const url=file=>prefix+'assets/'+file+'?v='+hash('assets/'+file);
 const art=url('icey/cover.webp');
 const heading=`<span class="ice-tag">PSP / PS Vita</span><span class="ice-name">${title}${title==='ICEY'?'':' <i>ICEY</i>'}</span>`;
 const steps=(stages[lang]||stages[lang.split('-')[0]]||stages.en).split('|');
 const date=lang.startsWith('zh')||lang==='ja'?'12月25日':new Intl.DateTimeFormat(lang,{month:'short',day:'numeric',timeZone:'UTC'}).format(new Date('2026-12-25'));
 const eta=steps[4]+' · '+date+' ('+steps[8]+')';
 steps[4]=eta;
 const percent=99;
 const waiting={
  'zh-Hans':'等待上传中','zh-Hant':'等待上傳中',en:'Waiting for upload',ja:'アップロード待ち',ko:'업로드 대기 중',
  fr:'En attente de mise en ligne',de:'Upload ausstehend',es:'Pendiente de subida',pt:'Aguardando envio',
  it:'In attesa del caricamento',pl:'Oczekuje na przesłanie',ru:'Ожидание загрузки',tr:'Yükleme bekleniyor',th:'รออัปโหลด'
 };
 const current=steps[3];
 const version='v1.0.0';
 const build=version+' · '+(waiting[lang]||waiting[lang.split('-')[0]]||waiting.en);
 const nodes=[[0,steps[0]],[40,steps[1]],[60,steps[2]],[90,steps[3]],[percent,current],[100,eta]].map(([n,text])=>`<button type="button" class="ice-node" data-step="${n}" style="left:${n}%" aria-pressed="${n===percent}" ${n===percent?'aria-current="step"':''} data-detail="${text}" aria-label="${n}% · ${text}">${n}%</button>`).join('');
 const meter=`<div class="ice-meter"><span>${progress}</span><b>${percent}%</b></div><div class="ice-track" style="--progress:${percent}%"><span><i></i></span></div>`;
 const card=`<a class="ice-card" href="#icey" data-ice-open><img alt="" src="${art}" width="1440" height="509" loading="lazy"><div><small>${intro}</small>${heading}${meter}<div class="ice-eta">${eta}</div><span class="ice-more"><b>${build}</b> ${open} ↗</span></div></a>`;
 const shots=Array.from({length:9},(_,i)=>i).map(i=>`<a href="${url('icey/play-'+i+'.gif')}" target="_blank" rel="noopener" aria-label="${open} · 0${i+1}"><picture><source media="(prefers-reduced-motion: no-preference)" srcset="${url('icey/play-'+i+'.gif')}"><img loading="lazy" src="${url('icey/play-'+i+'.webp')}" width="300" height="170" alt=""></picture></a>`).join('');
 const modal=`<dialog id="icey" aria-labelledby="ice-title">
 <button type="button" class="dismiss" aria-label="${close}" autofocus>×</button>
 <div class="ice-cover"><img alt="" src="${art}" width="1440" height="509" loading="lazy"><div id="ice-title"><small>${intro}</small>${heading}</div></div>
 <div class="ice-info">${meter}<div class="ice-nodes">${nodes}</div>
 <div class="ice-status"><b>${build} · ${eta}</b><div aria-live="polite">${current}</div><a class="ice-bili" target="_blank" rel="noopener" href="https://space.bilibili.com/535975174">${steps[9]} · 洗不白的衣服 ↗</a></div><div class="ice-gallery"><button type="button" class="ice-slide" aria-label="← · ${open}">‹</button><div class="ice-frames">${shots}</div><button type="button" class="ice-slide" aria-label="→ · ${open}">›</button></div><div class="ice-source">PSP · PPSSPP &nbsp; / &nbsp; v0.7.3</div>
 <div class="ice-stats"><div><strong>v0.7.3 ${steps[6]} · ${result}</strong><span>v0.7.3 · PPSSPP · 480 × 272 · ${detail} · 59.932 FPS</span></div></div>
 <div class="ice-foot"><span>${state} · ${version}</span><button type="button" data-ice-close>${close} →</button></div></div></dialog>`;
 return {card,wrap:html=>require('./christmas.cjs')(html,prefix,hash,lang).replace('</head>',`<link rel="stylesheet" href="${url('icey.css')}"><script defer src="${url('icey.js')}"></script></head>`).replace('</body>',modal+'</body>')};
};
