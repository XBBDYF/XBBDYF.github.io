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
 'zh-Hans':'移植启动|战斗与关卡搭建|主线贯通|全部剧情已完成。正在修复 Bug、测试性能，并在 PS Vita 上验证兼容性。|预计完成',
 'zh-Hant':'移植啟動|戰鬥與關卡建置|主線貫通|全部劇情已完成。正在修復 Bug、測試效能，並在 PS Vita 上驗證相容性。|預計完成',
 en:'Port started|Combat and levels|Main campaign playable|The full story is in place. I’m fixing bugs and testing performance and PS Vita compatibility.|Estimated completion',
 ja:'移植開始|戦闘とステージの実装|メインルート開通|全ストーリー実装済み。バグ修正、性能テスト、PS Vita での動作確認を進めています。|完成予定',
 ko:'이식 시작|전투 및 스테이지 구현|메인 스토리 진행 가능|전체 스토리 구현 완료. 버그 수정과 성능 테스트, PS Vita 호환성 검증을 진행 중입니다.|완성 예정',
 fr:'Début du portage|Combats et niveaux|Campagne jouable|Toute l’histoire est intégrée. Je corrige les bugs et teste les performances et la compatibilité PS Vita.|Fin prévue',
 de:'Start der Portierung|Kämpfe und Levels|Kampagne spielbar|Die gesamte Geschichte ist integriert. Ich behebe Fehler und teste Leistung und PS Vita-Kompatibilität.|Voraussichtlicher Abschluss',
 es:'Inicio del proyecto|Combate y niveles|Campaña jugable|Toda la historia está integrada. Estoy corrigiendo errores y probando el rendimiento y la compatibilidad con PS Vita.|Finalización prevista',
 pt:'Início do projeto|Combate e fases|Campanha jogável|Toda a história foi implementada. Estou corrigindo bugs e testando o desempenho e a compatibilidade com o PS Vita.|Conclusão prevista',
 it:'Inizio del porting|Combattimenti e livelli|Campagna giocabile|La storia è completa. Sto correggendo i bug e verificando prestazioni e compatibilità con PS Vita.|Fine prevista',
 pl:'Początek prac|Walka i poziomy|Grywalna kampania|Cała fabuła jest już w grze. Poprawiam błędy i testuję wydajność oraz zgodność z PS Vita.|Planowane zakończenie',
 ru:'Начало работ|Бои и уровни|Кампания проходима|Весь сюжет перенесён. Исправляю ошибки, проверяю производительность и совместимость с PS Vita.|Плановое завершение',
 tr:'Proje başlangıcı|Dövüş ve bölümler|Ana hikâye oynanabilir|Tüm hikâye aktarıldı. Hataları gideriyor, performansı ve PS Vita uyumluluğunu test ediyorum.|Tahmini bitiş',
 th:'เริ่มพอร์ต|ระบบต่อสู้และด่าน|เล่นเนื้อเรื่องหลักได้|เพิ่มเนื้อเรื่องครบแล้ว กำลังแก้บั๊ก ทดสอบประสิทธิภาพและความเข้ากันได้กับ PS Vita|คาดว่าจะเสร็จ'
};
module.exports=function preview(prefix,hash,lang='zh-Hans'){
 const [intro,title,progress,open,close,state,detail]=(labels[lang]||labels[lang.split('-')[0]]||labels.en).split('|');
 const result=hardware[lang]||hardware[lang.split('-')[0]]||hardware.en;
 const url=file=>prefix+'assets/'+file+'?v='+hash('assets/'+file);
 const art=url('icey/cover.webp');
 const heading=`<span class="ice-tag">PSP / PS Vita</span><span class="ice-name">${title}${title==='ICEY'?'':' <i>ICEY</i>'}</span>`;
 const steps=(stages[lang]||stages[lang.split('-')[0]]||stages.en).split('|');
 const date=lang.startsWith('zh')||lang==='ja'?'12月26日':new Intl.DateTimeFormat(lang,{month:'short',day:'numeric',timeZone:'UTC'}).format(new Date('2026-12-26'));
 const eta=steps[4]+' · '+date;
 steps[4]=eta;
 const nodes=[0,40,60,82,100].map((n,i)=>`<button type="button" class="ice-node" style="left:${n}%" aria-pressed="${n===82}" ${n===82?'aria-current="step"':''} data-detail="${steps[i]}" aria-label="${n}% · ${steps[i]}">${n}%</button>`).join('');
 const meter=`<div class="ice-meter"><span>${progress}</span><b>82%</b></div><div class="ice-track"><span></span></div>`;
 const card=`<a class="ice-card" href="#icey" data-ice-open><img alt="" src="${art}" width="1440" height="509" loading="lazy"><div><small>${intro}</small>${heading}${meter}<div class="ice-eta">${eta}</div><span class="ice-more"><b>PSP-1000 · 40–60 FPS</b> ${open} ↗</span></div></a>`;
 const shots=[0,1,2].map(i=>`<a href="${url('icey/play-'+i+'.webp')}" target="_blank" rel="noopener" aria-label="${open} · 0${i+1}"><img loading="lazy" src="${url('icey/play-'+i+'.webp')}" width="480" height="272" alt=""></a>`).join('');
 const modal=`<dialog id="icey" aria-labelledby="ice-title">
 <button type="button" class="dismiss" aria-label="${close}" autofocus>×</button>
 <div class="ice-cover"><img alt="" src="${art}" width="1440" height="509" loading="lazy"><div id="ice-title"><small>${intro}</small>${heading}</div></div>
 <div class="ice-info">${meter}<div class="ice-nodes">${nodes}</div>
 <div class="ice-status"><b>${eta}</b><div aria-live="polite">${steps[3]}</div></div><div class="ice-frames">${shots}</div>
 <div class="ice-stats"><div><strong>${result}</strong><span>PPSSPP · 480 × 272 · ${detail} · 59.932 FPS</span></div></div>
 <div class="ice-foot"><span>${state} · v0.7.3</span><button type="button" data-ice-close>${close} →</button></div></div></dialog>`;
 return {card,wrap:html=>html.replace('</head>',`<link rel="stylesheet" href="${url('icey.css')}"><script defer src="${url('icey.js')}"></script></head>`).replace('</body>',modal+'</body>')};
};
