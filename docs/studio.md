# XBBDYF 作品站维护说明

## 入口与构建

根目录首页推荐 PSP 版《酒鬼女神的酒诡》。游戏入口为 `shottrick/index.html`。两者各有 15 个独立语言版本，共用一套静态素材。简体中文用站点根目录，其他版本以如下目录为前缀。

```text
zh-hant/  en/  ja/  ko/  fr/  de/  es/  es-419/
pt-br/    it/  pl/  ru/  tr/  th/
```

例如日语游戏专页为 `ja/shottrick/index.html`。语言菜单保留当前章节，页面会输出各语言的 hreflang、规范网址和社交分享图。用户手选语言，入口随网址走。个人手记、MELODY 的原介绍、隐私页和复古版仍是中文。

在仓库根目录使用现有 Node 命令即可。不需要安装包。

```powershell
node scripts/build.cjs
node scripts/build-retro.cjs
node scripts/check.cjs
node scripts/check-retro.cjs
node scripts/serve.cjs 4318
```

浏览器打开 [首页](http://127.0.0.1:4318/) 和 [游戏专页](http://127.0.0.1:4318/shottrick/)。建议用 HTTP 检查字幕和剪贴板。某些浏览器会限制 file 协议读取字幕。脚本只监听本机。部署到其他域名或子目录时请先设置 SITE_URL。GitHub Pages 静态资源由站点路径直接提供。

## 修改位置

- `scripts/studio.cjs` 管理两套页面模板、群号、语言列表和 13 条对白的入点与出点。`scripts/lang/*.json` 管理标题、文案和字幕。文本需与英语模板的键及数组长度一致。字幕和网页均由构建器生成。
- `assets/studio.css`、`assets/studio.js` 管理通用导航、首页、轮播、主题、筛选、音乐和弹窗。`assets/shottrick.css` 管理游戏专页。`assets/reading.css` 与原有阅读样式一起加载，不改 Markdown 语法或流程图绘制方式。
- `scripts/build.cjs` 负责读取文章列表、构建文章与 RSS，并调用作品站模板。`scripts/build-retro.cjs` 保留单独入口。如果本地另有开发中的 `scripts/markdown.cjs`，检查命令会额外测试图注、成对配图和 Mermaid 样例。
- 官网下载页显示 [QQ 交流 5 群](https://qm.qq.com/q/nx7U2W4hRC) **1137591126**，无需登录或评论即可查看。游戏从 QQ 群文件获取。没有收录游戏压缩包。项目页使用五群二维码，历史文章保留原图。
- 游戏玩法、机型和安装方法依照本地 `locale/ui/08-help.txt` 与 `README.md`。原作开发与发行署名见 [Steam](https://store.steampowered.com/app/4150720/) 和游戏内关于页。本站明确标出 PSP 移植作者。

## 素材

- `assets/shottrick/shottrick-540p.mp4` 是 `ShotTrick-PSP-540p.mp4` 的逐字节副本，960 × 540、30 fps、83.7 秒。保留片中的中文美术字和原声。片尾标明完整站址、下载专页与 QQ 3 群。15 个 WebVTT 文件在 `assets/shottrick/sub/`，简体中文默认只显示片中文字，其他页面默认启用对应字幕。若更换 MV，检查脚本中的时码、字幕、片长标识和文件名。外语译文为本次配套翻译，未做全语种母语审校。
- 主视觉和角色取自 PSP 工程的 `promo/assets/`，标题取自 `textures/png/BACCHUS_logo*`，截图来自 `promo/capture/`。掌机图基于本次 MV 的透明 Blender 渲染合成。首页蓝色屏幕用作主题商店设想的示意图。MELODY 使用新绘的唱片。图像以 WebP 为主，分享图另用 JPEG。授权沿用用户提供的游戏工程和音乐素材范围。
- 本地 Sora 可变字体来自 @fontsource-variable/sora 5.3.1，授权文本在 `assets/Sora-OFL.txt`。页面无需远程字体和外部统计脚本。

## 发布检查

本地构建和发布彼此独立。更新手记需包含各语言首页，更新游戏文案需同时生成游戏页和字幕。保留全部语言目录、`assets/`、`.nojekyll`、文章、音乐与原站相关路径。发布前单独核对原有在写内容的范围，避免把尚未完成的文章、截图、草稿或工作备份随站点公开。

检查脚本验证本地链接、锚点、图片尺寸、视频按需加载、语言覆盖、字幕数量、缓存版本、群号、安装路径及文章解析样例。浏览器还需检查移动导航、手势、输入框焦点、视频跳播和关闭、截图、复制群号，以及切换语言后的页面位置。
