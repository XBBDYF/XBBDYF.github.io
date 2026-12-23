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
 'zh-Hans':'移植启动|战斗与关卡搭建|主线贯通|主线与隐藏路线已打通，PSP 版和 PS Vita 原生版都在测试中。参照 PC 版补了 4 项技能，还补上了森林里的光照、断桥上的火星和地铁里的灰尘。三档画质都保留了环境和战斗特效。目前正在复测复杂场景的帧率、旁白音量和存档兼容性。|预计完成|双端测试中|旧版实测',
 'zh-Hant':'移植啟動|戰鬥與關卡建置|主線貫通|主線與隱藏路線已打通，PSP 版和 PS Vita 原生版都在測試中。參照 PC 版補了 4 項技能，還補上了森林光照、斷橋火星與地鐵揚塵。三檔畫質都保留環境與戰鬥特效。目前正在複測複雜場景的幀率、旁白音量與存檔相容性。|預計完成|雙平台測試中|舊版實測',
 en:'Port started|Combat and levels|Main campaign playable|The main and hidden routes are playable from start to finish. Both the PSP and native PS Vita builds are in testing. I added four skills from the PC version, forest lighting, sparks on the broken bridge and dust in the subway. All three graphics presets keep environmental and combat effects. I’m rechecking frame rates in busy scenes, narration volume and save compatibility.|Estimated completion|Testing on both platforms|Earlier build results',
 ja:'移植開始|戦闘とステージの実装|メインルート開通|メインと隠しルートをクリアし、PSP 版と PS Vita ネイティブ版をテスト中です。PC 版を参考にスキルを4つ追加し、森の光、崩れた橋の火花、地下鉄の砂ぼこりも再現しました。画質は3段階とも環境・戦闘エフェクトあり。負荷の高い場面でのフレームレート、ナレーション音量、セーブデータの互換性を再確認中です。|完成予定|両機種でテスト中|旧版の実測値',
 ko:'이식 시작|전투 및 스테이지 구현|메인 스토리 진행 가능|메인과 숨겨진 루트를 클리어했고 PSP 버전과 PS Vita 네이티브 버전을 테스트 중입니다. PC판을 참고해 스킬 4개와 숲의 조명, 끊어진 다리의 불꽃, 지하철의 먼지를 추가했습니다. 세 화질 설정 모두 환경 및 전투 효과를 유지합니다. 복잡한 장면의 프레임 속도, 내레이션 음량과 저장 파일 호환성을 다시 확인하고 있습니다.|완성 예정|두 기종 테스트 중|이전 버전 측정값',
 fr:'Début du portage|Combats et niveaux|Campagne jouable|Parcours principal et secret terminés. Je teste les versions PSP et PS Vita native. J’ai repris du PC quatre compétences, la lumière en forêt, les étincelles du pont brisé et la poussière du métro. Les trois niveaux de qualité gardent les effets de décor et de combat. Je revérifie la fluidité des scènes complexes, le volume de la narration et la compatibilité des sauvegardes.|Fin prévue|Tests sur les deux consoles|Mesures de la version précédente',
 de:'Start der Portierung|Kämpfe und Levels|Kampagne spielbar|Haupt- und Geheimroute sind durchgespielt. Ich teste die PSP- und die native PS Vita-Version. Nach PC-Vorbild kamen vier Fähigkeiten, Waldlicht, Funken an der zerstörten Brücke und Staub in der U-Bahn hinzu. Alle drei Grafikstufen behalten Umgebungs- und Kampfeffekte. Ich prüfe erneut Bildrate in komplexen Szenen, Erzählerlautstärke und Spielstandkompatibilität.|Voraussichtlicher Abschluss|Beide Fassungen im Test|Frühere Messwerte',
 es:'Inicio del proyecto|Combate y niveles|Campaña jugable|Completé la ruta principal y la oculta. Estoy probando la versión de PSP y la nativa de PS Vita. Añadí cuatro habilidades del juego de PC, la iluminación del bosque, las chispas del puente roto y el polvo del metro. Los tres niveles gráficos conservan los efectos ambientales y de combate. Vuelvo a comprobar los FPS en escenas complejas, el volumen de la narración y la compatibilidad de las partidas guardadas.|Finalización prevista|Pruebas en ambas consolas|Mediciones anteriores',
 pt:'Início do projeto|Combate e fases|Campanha jogável|Concluí a rota principal e a secreta. Estou testando a versão de PSP e a nativa de PS Vita. Acrescentei quatro habilidades do PC, a iluminação da floresta, as faíscas na ponte quebrada e a poeira do metrô. Os três níveis gráficos mantêm os efeitos de ambiente e combate. Estou revendo os FPS em cenas complexas, o volume da narração e a compatibilidade dos saves.|Conclusão prevista|Testes nos dois consoles|Medições anteriores',
 it:'Inizio del porting|Combattimenti e livelli|Campagna giocabile|Ho completato il percorso principale e quello segreto. Provo la versione PSP e quella nativa per PS Vita. Dal PC ho ripreso quattro abilità, la luce nella foresta, le scintille sul ponte rotto e la polvere in metro. Tutti e tre i livelli grafici mantengono gli effetti ambientali e di combattimento. Ricontrollo gli FPS nelle scene complesse, il volume della voce narrante e la compatibilità dei salvataggi.|Fine prevista|Test su entrambe le console|Misure precedenti',
 pl:'Początek prac|Walka i poziomy|Grywalna kampania|Ukończyłem główną i ukrytą ścieżkę. Testuję wersję PSP i natywną wersję PS Vita. Na wzór PC dodałem cztery umiejętności, oświetlenie lasu, iskry na zerwanym moście i kurz w metrze. Wszystkie trzy ustawienia grafiki zachowują efekty otoczenia i walki. Ponownie sprawdzam FPS w złożonych scenach, głośność narracji i zgodność zapisów.|Planowane zakończenie|Testy na obu konsolach|Wcześniejsze pomiary',
 ru:'Начало работ|Бои и уровни|Кампания проходима|Основной и скрытый маршруты пройдены. Тестирую версию для PSP и нативную версию для PS Vita. По образцу ПК добавил четыре навыка, освещение леса, искры на разрушенном мосту и пыль в метро. Эффекты окружения и боя есть на всех трёх уровнях графики. Перепроверяю FPS в сложных сценах, громкость рассказчика и совместимость сохранений.|Плановое завершение|Тесты на обеих консолях|Прежние замеры',
 tr:'Proje başlangıcı|Dövüş ve bölümler|Ana hikâye oynanabilir|Ana ve gizli rotaları tamamladım. PSP sürümüyle yerel PS Vita sürümünü test ediyorum. PC sürümünü örnek alarak dört beceri, orman ışıkları, yıkık köprüde kıvılcımlar ve metroda toz ekledim. Üç grafik ayarı da çevre ve savaş efektlerini koruyor. Karmaşık sahnelerde FPS değerlerini, anlatıcı sesini ve kayıt uyumluluğunu yeniden kontrol ediyorum.|Tahmini bitiş|İki konsolda test ediliyor|Önceki ölçümler',
 th:'เริ่มพอร์ต|ระบบต่อสู้และด่าน|เล่นเนื้อเรื่องหลักได้|เล่นจบทั้งเส้นทางหลักและเส้นทางลับแล้ว กำลังทดสอบเวอร์ชัน PSP และเวอร์ชันเนทีฟของ PS Vita เพิ่ม 4 ทักษะตามเวอร์ชัน PC พร้อมแสงในป่า ประกายไฟบนสะพานขาด และฝุ่นในรถไฟใต้ดิน กราฟิกทั้งสามระดับยังมีเอฟเฟกต์ฉากและการต่อสู้ กำลังตรวจซ้ำทั้งเฟรมเรตในฉากซับซ้อน ระดับเสียงบรรยาย และความเข้ากันได้ของไฟล์เซฟ|คาดว่าจะเสร็จ|กำลังทดสอบทั้งสองเครื่อง|ผลทดสอบรุ่นก่อน'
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
 const percent=87;
 const build='v0.8.3 · '+steps[5];
 const nodes=[0,40,60,percent,100].map((n,i)=>`<button type="button" class="ice-node" style="left:${n}%" aria-pressed="${n===percent}" ${n===percent?'aria-current="step"':''} data-detail="${steps[i]}" aria-label="${n}% · ${steps[i]}">${n}%</button>`).join('');
 const meter=`<div class="ice-meter"><span>${progress}</span><b>${percent}%</b></div><div class="ice-track" style="--progress:${percent}%"><span></span></div>`;
 const card=`<a class="ice-card" href="#icey" data-ice-open><img alt="" src="${art}" width="1440" height="509" loading="lazy"><div><small>${intro}</small>${heading}${meter}<div class="ice-eta">${eta}</div><span class="ice-more"><b>${build}</b> ${open} ↗</span></div></a>`;
 const shots=Array.from({length:9},(_,i)=>i).map(i=>`<a href="${url('icey/play-'+i+'.gif')}" target="_blank" rel="noopener" aria-label="${open} · 0${i+1}"><picture><source media="(prefers-reduced-motion: no-preference)" srcset="${url('icey/play-'+i+'.gif')}"><img loading="lazy" src="${url('icey/play-'+i+'.webp')}" width="300" height="170" alt=""></picture></a>`).join('');
 const modal=`<dialog id="icey" aria-labelledby="ice-title">
 <button type="button" class="dismiss" aria-label="${close}" autofocus>×</button>
 <div class="ice-cover"><img alt="" src="${art}" width="1440" height="509" loading="lazy"><div id="ice-title"><small>${intro}</small>${heading}</div></div>
 <div class="ice-info">${meter}<div class="ice-nodes">${nodes}</div>
 <div class="ice-status"><b>${build} · ${eta}</b><div aria-live="polite">${steps[3]}</div></div><div class="ice-gallery"><button type="button" class="ice-slide" aria-label="← · ${open}">‹</button><div class="ice-frames">${shots}</div><button type="button" class="ice-slide" aria-label="→ · ${open}">›</button></div><div class="ice-source">PSP · PPSSPP &nbsp; / &nbsp; v0.7.3</div>
 <div class="ice-stats"><div><strong>v0.7.3 ${steps[6]} · ${result}</strong><span>v0.7.3 · PPSSPP · 480 × 272 · ${detail} · 59.932 FPS</span></div></div>
 <div class="ice-foot"><span>${state} · v0.8.3</span><button type="button" data-ice-close>${close} →</button></div></div></dialog>`;
 return {card,wrap:html=>require('./christmas.cjs')(html,prefix,hash,lang).replace('</head>',`<link rel="stylesheet" href="${url('icey.css')}"><script defer src="${url('icey.js')}"></script></head>`).replace('</body>',modal+'</body>')};
};
