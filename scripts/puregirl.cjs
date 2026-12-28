const community=require('./community.cjs');
const version='0.6.2';
const paused=true;
function card(lang,p){
 if(paused)return '';
 if(!['zh-Hans','zh-Hant','ja'].includes(lang))return '';
 const ja=lang==='ja',tw=lang==='zh-Hant';
 return `<a class="pg-feature" href="${p}puregirl/${ja?'ja.html':'index.html?lang=zh-Hans'}">
 <div><small>PSP　 /　 v${version}　 ·　18+</small>
 <strong>${ja?'ピュアガール':tw?'清純少女':'清纯少女'}</strong>
 <span>${ja?'日本語・簡体字中国語':tw?'簡體中文 · 日文原文':'简体中文 · 日文原文'}</span>
 <b>▶　01:30　 /　480p　 ↗</b></div></a>`;
}
function generate({hash,write}){
 for(const ja of [false,true]){
 const lang=ja?'ja':'zh-Hans';
 const t=(cn,jp)=>ja?jp:cn;
 const name=t('清纯少女','ピュアガール');
 const path=ja?'ja.html':'index.html';
 if(paused){
   const home=ja?'../ja/index.html':'../index.html?lang=zh-Hans';
   const msg=t('清纯少女专页暂时关闭','ピュアガールのページは一時公開停止中です');
   write('puregirl/'+path,require('./icey.cjs')('../',hash,lang).wrap(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${msg}</title><link rel="stylesheet" href="page.css"></head><body class="pg"><main style="text-align:center;padding:25vh 0"><small>XBBDYF / PSP</small><h1 style="font-size:clamp(22px,4vw,38px)">${msg}</h1><a class="action" href="${home}">← ${t('返回首页','ホームに戻る')}</a></main></body></html>`));
   continue;
 }
 const html=`<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${name} · Pure Girl PSP v${version} | XBBDYF</title>
<meta name="description" content="${t('清纯少女 PSP 移植版。简体中文、日文原文与日语配音。','ピュアガール PSP 移植版。日本語原文・簡体字中国語・日本語音声。')}">
<meta property="og:image" content="https://xbbdyf.github.io/puregirl/cover.webp">
<link rel="alternate" hreflang="ja" href="ja.html"><link rel="alternate" hreflang="zh-Hans" href="index.html">
<link rel="stylesheet" href="page.css?v=${hash('puregirl/page.css')}">
<script defer src="page.js?v=${hash('puregirl/page.js')}"></script>
</head><body class="pg">
<nav><a href="../${ja?'ja/':''}index.html?lang=${lang}">← XBBDYF</a>
<div><a lang="zh-Hans" href="index.html?lang=zh-Hans" ${ja?'':'aria-current="page"'}>简体中文</a>
<a lang="ja" href="ja.html" ${ja?'aria-current="page"':''}>日本語</a></div></nav>
<main>
<header><div><small>PSP　/　v${version}　 ·　18+</small><h1>${name}</h1>
<strong>Pure Girl</strong>
<p>${t('带上 PSP，接着读昨晚没看完的那一页。','昨夜の続きは、PSP で。')}<br>${t('简体中文与日文原文随时切换，保留日语配音。','日本語音声で、日本語原文と簡体字中国語をいつでも切り替えられます。')}</p>
<a class="action" href="#pv">▶　${t('宣传片','PV')}　01:30</a>
<a class="action alt" href="#download">${t('获取游戏','ダウンロード')} ↓</a></div></header>
<div class="notice">${t('本作含成人内容，仅限年满 18 周岁的玩家。非官方 PSP 移植。','本作は成人向けです。18歳未満の方はご利用いただけません。非公式 PSP 移植版です。')}</div>
<section id="pv"><small>01　 /　 MOVIE</small><h2>${t('掌机里的夏天','手のひらの夏')}</h2>
<video controls preload="none" playsinline width="854" height="480" poster="${ja?'poster-ja.webp':'cover.webp'}" src="trailer.mp4"></video>
<p>${t('中文版宣传片','中国語版プロモーション映像')}　·　480p　/　24 fps</p></section>
<section><small>02　 /　 PSP</small><h2>${t('读到哪，就从哪继续','続きから、もう一度')}</h2>
<p>${t('这次把 183 章、34,521 页剧情和 13,832 条语音装进了记忆棒。想对照日文原句，按一下 SELECT 就能切过去。刚才那句没听清？按 R 再听一遍。','全183章、34,521ページのシナリオと13,832件のボイスをメモリースティックに収録。SELECT で日本語と簡体字中国語を切り替え、聞き逃したセリフは R でもう一度再生できます。')}</p>
<dl><dt>SELECT ＋ ↑</dt><dd>${t('切换大字号','文字サイズの切り替え')}</dd>
<dt>v${version}</dt><dd>${t('进入「设置 → 文字设置」，用左右键调整文案背景透明度。每次调 10%，按 △ 恢复默认的 20%。','「設定 → 文字設定」でテキスト背景の透明度を左右キーで10%ずつ調整できます。△ で初期値の20%に戻ります。')}</dd>
<dt>AUTO SAVE</dt><dd>${t('自动存档交替使用两个槽位，另有 150 个手动存档和 10 个快速存档。','オートセーブは2枠を交互に使用。手動セーブ150枠とクイックセーブ10枠も使えます。')}</dd></dl></section>
<section id="download"><small>03　 /　 PSP　 ·　 v${version}</small>
<h2>${t('安装到记忆棒','インストール')}</h2>
<p>${t('更新前请备份存档和原游戏目录。准备至少 1.26 GB 空间，将完整包解压到记忆棒根目录，合并 PSP 文件夹。请确认文件路径如下。','更新前にセーブデータとゲームフォルダーをバックアップしてください。1.26 GB 以上の空きを確保し、ZIP 内の PSP フォルダーをメモリースティックのルートにコピーします。下記の場所に3ファイルがあれば準備完了です。')}</p>
<code>PSP/GAME/PUREGIRL/<br>　├ EBOOT.PBP<br>　├ book.dat<br>　└ audio.pak</code>
${ja?`<p id="status">ログインして、このページのコメント欄に投稿すると、最新版のダウンロードボタンが表示されます。</p>
<a class="action" id="unlock" href="#discussion">コメント欄へ ↓</a>
<a class="action" id="package" data-version="${version}" hidden download>v${version} 完全版　·　ZIP ↓</a>`:
`<p>加入 PSP 网易云交流群（七群），在群文件中查找 <b>PureGirl-PSP-v${version}.zip</b>。中日文共用一个安装包。</p>
<a class="action" href="${community.invite}" target="_blank" rel="noopener">加入 QQ 七群　${community.group} ↗</a>`}
</section></main><footer>XBBDYF　 /　 洗不白的衣服　 ·　 <a href="mailto:3415574663@qq.com">3415574663@qq.com</a></footer></body></html>`;
 write('puregirl/'+path,community.mount(html,'../','post-puregirl',hash));
 }
}
module.exports={card,generate};

