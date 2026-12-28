# Feathrise 官网与文档

[中文站](https://feathrise.github.io/) · [English](https://feathrise.github.io/en/) · [手册版本](https://feathrise.github.io/docs/) · [编辑器](https://github.com/feathrise/feathrise) · [SDK](https://github.com/feathrise/feathrise_runtime)

VitePress 直接读取本仓库中按章节维护的 Markdown。默认入口与 Windows 下载对应最新发行版。开发版单独展示尚未发布的功能。

## 本机预览

在仓库根目录使用 Node.js 24 和 npm。

```sh
npm ci
npm run dev
```

用 `npm run build` 生成并核对 `site/.vitepress/dist/`，再用 `npm run preview` 预览产物。手册正文与截图随 Git 检出。首次构建还需获取 SDK 参考、作者插件说明和许可，按公开提交缓存在 `.cache/`。本机已有配套仓库时，可将 `FEATHRISE_SOURCE_ROOT` 指向包含 `feathrise/` 与 `feathrise_runtime/` 的父目录。同步脚本通过 `git show` 读取指定提交。

## 编辑手册

| 内容 | 简体中文 | English |
| --- | --- | --- |
| 开发版 | [site/docs/next/](site/docs/next/index.md) | [site/en/docs/next/](site/en/docs/next/index.md) |
| 0.4.0-preview.1 | [site/docs/0.4/](site/docs/0.4/index.md) | [site/en/docs/0.4/](site/en/docs/0.4/index.md) |

- 日常修改写入两种语言的 `next/` 目录。每个主题独立成篇，例如[场景动画](site/docs/next/timeline.md)和 [Animate Scene Objects](site/en/docs/next/timeline.md)。章间使用 `./timeline.md` 这样的相对路径，避免预览和归档时跳到其他版本。
- 中英文章节同名，标题层级与顺序一一对应。渲染时补充另一种语言的小节锚点。开发版与发行版分别过滤搜索结果，早期单页手册保留中文原文和英文导读。
- 配图放在 `site/public/media/` 并通过 `/media/文件名.webp` 引用。为变化的图片使用新文件名，保留历史截图。现有截图来自[编辑器 0.4.0-preview.1](https://github.com/feathrise/feathrise/tree/0786c7fee42d01383eb0c6abb586d7c3682cf2c3/docs/media)。
- [版本表](versions.mjs)登记编辑器、SDK 和实战教程的配套关系。[同步脚本](scripts/同步手册.mjs)生成手册版本目录、各版教程、SDK 指南和参考、源码摘录与许可。更改版本表、教程或 SDK 源文件后，重新执行 `npm run dev`。

## 版本和链接

| 栏目 | 正式版示例 | 开发版 | 版本依据 |
| --- | --- | --- | --- |
| 使用手册 | [0.4.0-preview.1](https://feathrise.github.io/docs/0.4/) | [开发手册](https://feathrise.github.io/docs/next/) | 选择正在使用的编辑器 |
| 实战教程 | [升降台](https://feathrise.github.io/tutorials/0.4/) | [开发教程](https://feathrise.github.io/tutorials/next/) | 按每篇文章声明的编辑器兼容范围选用正文 |
| SDK | [0.4.0](https://feathrise.github.io/api/0.4.0/) | [开发版指南](https://feathrise.github.io/api/next/) | 按 SDK 标签固定配套编辑器、公开提交、依赖、插件 ABI、示例和验证记录 |

英文路径加 `/en` 前缀。版本栏、主导航和搜索共用页面配套关系。切版优先保留小节，找不到时提示并回到本章开头或该版首页。原 `/api/`、`/tutorials/` 和子页保留，规范链接指向对应发行版，搜索和站点地图只收录有版本号的副本。早期单页手册可以在本版搜索，没有配套的教程和 SDK 时会提示。

[中文教程](site/tutorials/index.md)与[英文教程](site/en/tutorials/index.md)按同名、同级标题维护。`tutorials` 中每篇文章的 `sources` 用编辑器目录名映射到源码根目录，两版共用 `site` 时只维护一份。流程分叉时为旧版保存 `archive/<版本>/tutorials/` 和 `archive/<版本>/en/tutorials/`，将对应版本的根目录改成 `archive/<版本>`。教程链接使用相对路径，手册链接随所选版本生成。耗时为阅读和操作估算。下载包是固定提交的 SDK 示例源码，课程从空工程开始。

## 维护 SDK 代码指南

已归档的 `sdk/<标签>/` 存放双语源码、英文参考导读和版本元数据。`site/api/` 与 `site/en/api/` 为生成目录。开发版目前复用最近验证过的公开 SDK，界面会标明所用版本。验证记录随接入指南保存，注明工具链准备、已验证行为和未测范围。

- [中文入口](sdk/0.4.0/zh/index.md)和[英文入口](sdk/0.4.0/en/index.md)同名配对，小节顺序与层级保持一致。在[本版目录](sdk/0.4.0/version.mjs) 登记页面名、双语标题和适用的手册章节。手册通过版本栏显示对应的代码入口。
- 两种语言共用[可下载的示例文件](site/public/examples/0.4/)。用 `<<< @/public/examples/0.4/gameplay.rs` 嵌入完整文件，或用 `<<< @/public/examples/0.4/gate.rs#setup` 引入 `// #region setup` 和 `// #endregion setup` 之间的代码。下载始终指向完整文件，例如 `<a href="/examples/0.4/gate.rs" download>gate.rs</a>`。构建检查区段、渲染代码、下载文件和指南入口。SDK 原有入口和组件声明由同步脚本按公开提交提取。
- [场景预检](sdk/0.4.0/zh/scenes.md)独立运行。[角色控制](sdk/0.4.0/zh/character.md)、[碰撞](sdk/0.4.0/zh/collision.md)、[动画](sdk/0.4.0/zh/animation.md)、[界面](sdk/0.4.0/zh/ui.md)和[音效](sdk/0.4.0/zh/audio.md)共用一个 `gate.rs`。画布绑定和 OGG 是可选替换片段，绑定场景角色另用 `controller_keys.rs`。
- [存档](sdk/0.4.0/zh/saves.md)在 `feathrise_project_rules` 包中用两个进程核对写入、恢复和失败分支。[原生插件](sdk/0.4.0/zh/plugins.md)沿用 `examples/native_plugin` 的独立清单和构建脚本，分别验证会话、动态库元数据和实际编辑器加载。
- 在对应 SDK 标签的独立副本里按[接入指南](sdk/0.4.0/zh/index.md)完成首次检查，再按[按键](sdk/0.4.0/zh/gameplay.md)和[宝箱](sdk/0.4.0/zh/placements.md)教程接入示例。运行 `cargo check --locked -p minimal_project` 和[规则测试](sdk/0.4.0/zh/testing.md)，核对编译结果和规则行为，再启动工程验证实际交互。更新 SDK 时一起核对源码链接、首次锁文件说明和示例目录。

## 收录新版本

1. 核对发布范围，将两套 `next/` 章节各复制到独立的新版本目录。校对发布时的操作步骤，将指向编辑器 `main` 的源码链接固定到对应公开提交。保留已有版本路径、原文、下载信息和媒体。
2. 在版本表的 `releases` 首位登记新标签、提交及唯一的目录名，核对配套 SDK、Windows 文件名、大小与 SHA-256。若编辑器沿用较早的 SDK，可在该编辑器记录中指定 `sdk` 标签。只为已核对的教程增加对应的 `sources` 条目。无需修改旧手册的搜索设置。
3. 有新 SDK 时，在新的 `sdk/<标签>/` 准备 `zh/`、`en/`、`translations/` 和 `version.mjs`，在 `site/public/examples/<新目录>/` 放置独立的下载源码。按实际公开提交检查依赖、源码链接和示例，更新两种语言的验证记录。在 `sdkReleases` 首位登记新版。配套编辑器通过 `editorId` 指定。
4. 执行 `npm run snapshot -- <SDK 标签>` 生成新快照。[快照脚本](scripts/SDK快照.mjs)在完整构建、双语页面、下载和导航检查都成功后才创建 `snapshot.json`，拒绝覆盖已有版本。提交时一并保留源文件、源码下载和清单。之后每次构建都会复核发布信息及文件摘要，换行符按 LF 计算。站点构建不替代对 SDK 示例的编译和运行验证。
5. 运行 `npm run build` 并预览，核对版本选择、语言切换、小节定位、搜索和下载入口。推送 `main` 会触发 [GitHub Actions](https://github.com/feathrise/feathrise.github.io/actions)，检查通过后发布到 GitHub Pages。

站点使用 Feathrise 组织标志。手册、配图和示例源自 [Feathrise](https://github.com/feathrise/feathrise) 与 [Feathrise SDK](https://github.com/feathrise/feathrise_runtime)。站点保留两个源仓的 MIT 许可。
