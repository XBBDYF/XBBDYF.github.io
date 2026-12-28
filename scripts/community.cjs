const group = '909559207';
const invite = 'https://qm.qq.com/q/NxWeagPzGw';
const release = process.env.SHOTTRICK_RELEASE ?? 'https://github.com/XBBDYF/XBBDYF.github.io/releases/download/shottrick-beta-0.1.9/ShotTrick-PSP-beta-0.1.9.zip';
const api = process.env.COMMENTS_API ?? 'https://101.34.205.78';
if (release && !/^https:\/\/github\.com\/XBBDYF\/[\w.-]+\/releases\/download\/[\w.-]+\/[\w.-]+\.zip$/i.test(release)) throw Error('Expected GitHub release ZIP');
if (api && !/^https:\/\/[\w.-]+(?::\d+)?$/.test(api)) throw Error('Expected HTTPS API origin');
function mount(html, prefix, topic, hash, anchor='</main>'){
  const css=prefix+'assets/community.css?v='+hash('assets/community.css');
  const js=prefix+'assets/community.js?v='+hash('assets/community.js');
  const tools=prefix+'assets/community-tools.js?v='+hash('assets/community-tools.js');
  if(['post-10','board','post-puregirl','icey','post-icey','shottrick'].includes(topic))
    html=html.replace('</head>',`<link rel="stylesheet" href="${prefix}assets/addiction.css?v=${hash('assets/addiction.css')}"><script defer src="${prefix}assets/addiction.js?v=${hash('assets/addiction.js')}"></script></head>`);
  return html.replace('</head>',`<link rel="stylesheet" href="${css}"><script defer src="${tools}"></script><script defer src="${js}"></script></head>`)
    .replace(anchor,`<div id="discussion" data-topic="${topic}" data-api="${api}" hidden></div>`+anchor);
}
module.exports={mount,release,group,invite,api};
