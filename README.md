# Cyanotype

基于 Hexo 8.1.2 与 Butterfly 5.7.3 的中文个人博客。包含首页、归档、分类、标签、关于、常用链接、站内搜索和明暗模式。评论及访问统计暂未接入。

目标发布地址为 **https://sad-qwq.github.io/**。本地文件准备完成不代表网站已经发布，首次上线请完成下方 GitHub Pages 设置。

## 本地预览

需要 Node.js **24.x** 和 Git。在本项目目录打开 PowerShell：

```powershell
npm.cmd ci
npm.cmd start
```

打开 http://127.0.0.1:4000/。保持终端运行，按 `Ctrl+C` 停止。首次创建项目且还没有 `package-lock.json` 时用 `npm.cmd install`；已有锁文件时使用 `npm.cmd ci`，让本地与自动发布安装相同版本。

普通文章保存后会重新生成；修改配置后请停止并重新启动预览。需要检查完整构建时运行：

```powershell
npm.cmd run build
```

生成的网页位于 `public/`，无需手工修改，也无需提交这个文件夹。

## 可视化写作

双击项目根目录的 **`启动博客编辑器.cmd`**，浏览器会打开本机编辑器。已经启动本地预览时，也可以直接访问 **http://127.0.0.1:4000/editor/**。入口会将 Hexo Pro 2 的 Vditor 编辑器设置为「所见即所得」（WYSIWYG）模式，可以直接使用格式工具栏写正文。

1. 在编辑器主页打开已有文章；新文章可点击顶栏「创作」或主页「新建文章」。
2. 正文修改会自动保存到本机文章文件。插图时使用工具栏的「上传」，也可将图片拖入正文或粘贴剪贴板图片；图片会保存到项目内，并插入文章。
3. 标题通过「编辑标题」单独修改；点击齿轮打开文章属性，填写分类、标签与封面（`cover`）等元信息。文章元信息在表单里设置，正文中无需手写 YAML。
4. 点击右下角「博客预览 ↗」打开当前文章的本地 Butterfly 页面，草稿和正式文章都可以预览。检查文章实际的排版、图片和音乐卡片；编辑区的样式不等于博客的最终样式。标题旁的链条按钮用于复制链接。

启动器及 `npm.cmd start` 都带有 `--draft`，因此本机也能预览草稿。编辑器里的「发布文章」只是把草稿转成本机的正式文章，**不会将网站发布到 GitHub**。确认文章后，仍按下方「日常更新」提交并推送，继续使用已有的 GitHub Pages 自动发布流程；不用点击编辑器里的「部署」。正式构建不带 `--draft`，不会把草稿一起发布。

编辑器仅监听本机 `127.0.0.1`。关闭浏览器不会停止后台预览服务，再次双击启动器会复用本项目的本机服务；如果端口 4000 被其他程序占用，启动器会提示错误，不会关闭其他程序。启动日志位于 `.local/editor-logs/`。

## 写文章

```powershell
npm.cmd run new -- "我的新文章"
```

编辑生成的 `source/_posts/我的新文章.md`。文件开头 `---` 之间填写标题、日期、分类和标签，下面用 Markdown 写正文。`cover` 可以指定文章封面；`<!-- more -->` 可以分隔摘要与正文。日期晚于当前时间的文章不会发布。

现有三篇文章均标有「示例」，用于演示排版和写作。可以直接修改，或从 `source/_posts/` 删除后运行构建。`source/about/index.md` 是关于页，`source/_data/link.yml` 管理常用链接。

个人账号展示在侧栏头像卡片和关于页。修改账号时，同步更新 `_config.butterfly.yml` 中的 `social` 与 `source/about/index.md` 中的卡片链接；邮箱使用 `mailto:` 链接。网易云音乐链接中的 `#/user/home?id=...` 需完整保留。

## 在文章里插入网易云音乐

直接在 Markdown 正文独立一行填写歌曲 ID：

```text
{% netease 2727891411 %}
```

ID 是网易云单曲链接 `https://music.163.com/#/song?id=2727891411` 中 `id=` 后的数字。该标签适用于单曲；每首歌单独写一行即可。

在可视化编辑器中，这一行会作为文字显示；它是 Hexo 的音乐标签，需要点击右下角「博客预览 ↗」，才能在博客页面看到播放器卡片。请保留整行标签，不要将其改成代码块。

播放器使用网易云官方外链，默认不自动播放，宽度适配正文；可点击播放器中的网易云 Logo 跳转。不需要安装 APlayer/Meting，也不需要账号登录凭据。能否站外播放由网易云决定；播放器载入成功不保证每首歌曲都可播放。

本地效果页：http://127.0.0.1:4000/music-preview/ 。示例位于 `source/music-preview/index.md`，不出现在首页文章列表；正式推荐文章放入 `source/_posts/` 即可。标签实现位于 `scripts/netease.js`，修改脚本后需重启本地预览。

## 改名称、头像与背景

| 文件 | 用途 |
| --- | --- |
| `_config.yml` | 博客名称、作者、简介、网址、语言和时区 |
| `_config.butterfly.yml` | 菜单、头像、侧栏、封面与搜索等主题设置 |
| `source/css/cyanotype.css` | 博客的补充样式 |
| `source/img/github-avatar.jpg` | 从 GitHub 保存的当前头像，用于个人资料栏、手机菜单、左上角标识和浏览器标签页图标；可替换图片，或修改主题中的 `avatar.img`、`nav.logo` 与 `favicon` |
| `source/img/background-1.webp`、`source/img/background-2.webp` | 用户提供的两张主背景图，已缩小并压缩为 WebP |
| `source/js/random-background.js` | 每次打开或刷新页面时，为全站底图随机选择一张背景 |
| `source/img/dusk-cover.webp`、`source/img/cover-coast.webp`、`source/img/cover-notebook.webp` | 三篇示例文章的封面；默认封面为海岸图 |
| `source/img/mark.svg` | 保留的原始 C 图标，目前未使用 |

主背景来自用户提供的 `LoginImage1.jpg` 与 `LoginImage2.jpg`，网页版本最长宽度为 2560px，原文件未改动。两张图各有约一半概率被选中，因此连续刷新可能重复；停留在页面时不会自动轮播。JavaScript 不可用时显示第一张。替换背景可覆盖对应 WebP；增加图片需修改 `source/js/random-background.js`。

全站通过 `_config.butterfly.yml` 中的 `disable_top_img: true` 关闭独立头图，导航下方直接显示页面内容。归档、标签、分类、关于和文章页的标题由主题显示在内容区域；随机底图和文章列表中的封面继续保留。

文章封面仍使用内置 imagegen 生成的插画，并经过 WebP 压缩。提示词与来源记录保存在本机 `.local/imagegen-notes.txt` 和 `.local/cover-imagegen-notes.json`；`.local/` 不会上传到 GitHub。

## 首次发布到 GitHub Pages

此项目按个人站点仓库 **Sad-qwq/Sad-qwq.github.io** 配置。若账号下已有同名仓库，应先检查已有内容，再决定如何合并，避免覆盖已有网站。

1. 在 GitHub 创建公开的空仓库 `Sad-qwq.github.io`，不要勾选 README、`.gitignore` 或许可证。
2. 在本地项目目录提交并推送源文件。以下命令适用于本地尚未添加 `origin` 的情况；若已有远程地址，先用 `git remote -v` 核对。

   ```powershell
   git add .
   git commit -m "Create Cyanotype blog"
   git branch -M main
   git remote add origin https://github.com/Sad-qwq/Sad-qwq.github.io.git
   git push -u origin main
   ```

   本目录已初始化 Git。Git 若提示缺少提交身份，请先设置自己的 Git 姓名及邮箱；推送时按 Git 提示完成 GitHub 登录。

3. 进入仓库 **Settings → Pages → Build and deployment**，将 **Source** 设置为 **GitHub Actions**。
4. 在 **Actions → Publish Cyanotype** 查看构建和部署结果。第一次推送可能发生在 Pages 设置之前；设置好后使用 **Run workflow** 并选择 `main`，或重新运行失败的任务。
5. 两个任务都成功后访问 https://sad-qwq.github.io/。自动发布使用 GitHub 自带的凭据，无需在项目里填写密码或个人令牌。

工作流位于 `.github/workflows/pages.yml`：推送 `main` 时安装锁定依赖、生成静态网页，再发布到 Pages。必须把 `package-lock.json` 一起提交。

当前配置面向根域名个人站点。若改为 `https://sad-qwq.github.io/blog/` 这类项目地址，需要同时调整站点 `url`、`root` 及以 `/` 开头的自定义资源引用，然后重新验证链接与图片。

## 日常更新

完成编辑并预览后：

```powershell
npm.cmd run build
git add .
git commit -m "Update blog"
git push
```

GitHub Actions 会自动发布。不要把 `node_modules/`、`public/`、`.local/` 或账号凭据提交到仓库，项目的 `.gitignore` 已排除这些本地内容。

## 本地编辑器维护

`scripts/local-editor.js` 仅向本机预览服务提供编辑器入口及配套资源，不会将它们生成到 `public/`。`tools/editor-preview.js` 补充「博客预览 ↗」按钮；`tools/editor-client.js` 修补 Hexo Pro 2.0 中上传、图床选图和粘贴图片后未触发正文保存的问题。升级 Hexo Pro 或 Vditor 后，应重新验证三种插图方式能保存、刷新后图片仍在，以及草稿和正式文章均能打开本地预览。

## 已知依赖限制

安装本地编辑器后，已通过 `package.json` 中的定向 `overrides` 固定 `fast-xml-parser`、`form-data` 和 `ws` 的版本，修复对应的高危及严重风险。2026-12-06 检查时，`npm audit` 仍报告 **14 条中等风险记录，没有高危或严重记录**；剩余记录涉及 Hexo Pro 的传递依赖以及原有 Stylus → glob 构建依赖链，并不代表存在 14 个互相独立的问题。

Hexo Pro 仅用于这台电脑上的本地编辑，服务绑定 `127.0.0.1`，GitHub Pages 继续只发布生成的静态博客。构建目录及文件名避免使用 `{`、`}`，以避开 glob 的已知忽略规则问题；后续更新需先验证编辑、插图和构建兼容性，不要直接执行 `npm audit fix --force` 引入不兼容升级。

参考：[Butterfly 文档](https://butterfly.js.org/) · [Hexo GitHub Pages 部署](https://hexo.io/docs/github-pages) · [setup-node v4 版本配置](https://github.com/actions/setup-node/tree/v4#supported-version-syntax)
