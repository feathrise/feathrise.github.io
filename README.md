# Feathrise 官网与文档

[中文站](https://feathrise.github.io/) · [English](https://feathrise.github.io/en/) · [手册版本](https://feathrise.github.io/docs/) · [编辑器](https://github.com/feathrise/feathrise) · [SDK](https://github.com/feathrise/feathrise_runtime)

VitePress 生成中英文静态站点。简体中文使用根目录，英文使用 `/en/`。两种语言共用导航、下载、版本菜单和主页组件。`main` 上的每个提交会触发 GitHub Actions，构建和链接检查通过后部署到 GitHub Pages。

## 本机预览

使用 Node.js 24 和 npm。在仓库根目录运行以下命令。

```sh
npm ci
npm run dev
```

`npm run build` 生成并检查 `site/.vitepress/dist/`。构建完成后可用 `npm run preview` 查看产物。第一次构建需要联网获取发行版手册和配图，后续按提交缓存到 `.cache/`。

本机已有公开仓库检出时，可以将 `FEATHRISE_SOURCE_ROOT` 指向含 `feathrise/` 和 `feathrise_runtime/` 的目录。同步仍然通过 `git show` 读取版本表指定的提交对象。

## 维护内容

- `site/` 和 `site/en/` 保存首页入口、下载说明、实战教程和 SDK 入门。两种语言的相对路径保持一致。
- `site/.vitepress/` 定义导航、主题和本地搜索。手册的语言菜单保留版本和章节，单页历史手册与新版之间按已有章节跳转。
- `versions.mjs` 记录公开发行标签、固定提交、SDK、章节路径和 Windows 下载摘要。顺序从新到旧，首项是默认版本。
- `scripts/同步手册.mjs` 从公开提交生成手册、SDK 参考、图片和源仓许可。当前双语手册按章拆分，历史单页原文存档。`translations/` 存放旧版和 SDK 的英文导读。搜索排除旧版正文。
- `scripts/核对站点.mjs` 检查 HTML 的语言配对、版本和章节覆盖、下载摘要、重复 ID、内部链接、锚点与静态资源。

## 收录新版本

1. 先核对公开标签对应的完整提交、Windows 文件名、大小和 SHA-256。给版本表新增独立的 `id` 并保留历史 URL。发布了成对手册的版本标记 `bilingual: true`。
2. 核对中英文标题层级、章节顺序和图片是否一致。有变化时按版本维护章节路径和配图，保留旧版原文。核对 SDK 版本、下载示例、教程链接和两种语言的说明。
3. 运行 `npm run build` 和 `npm run preview`。检查中英文导航、章节深链接、搜索、历史版本和下载入口。仅提交站点源文件。发布后检查 [Actions](https://github.com/feathrise/feathrise.github.io/actions) 与公开地址。

手册、截图和示例取自 [Feathrise](https://github.com/feathrise/feathrise) 及 [Feathrise SDK](https://github.com/feathrise/feathrise_runtime) 的公开版本。站点品牌图使用 Feathrise 组织标志。生成的站点保留两个源仓的 MIT 许可。
