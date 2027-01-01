# 配置与文件位置

## SDK 来源

| 要配置的对象 | 配置位置与作用 |
| --- | --- |
| 本机源码编辑器 | `feathrise/.cargo/config.toml` 自动读取 `.cargo/local-dev.toml`。本机开发使用同级的 `feathrise_runtime/` 和 `feathrise_patches/`，联调锁为 `.local/sdk/Cargo.lock`。配置步骤见[本地源码联调](https://github.com/feathrise/feathrise/blob/main/README.md#%E6%9C%AC%E5%9C%B0%E6%BA%90%E7%A0%81%E8%81%94%E8%B0%83)。 |
| 新建工程 | 源码版默认继承已启用的本地 SDK 和补丁路径。没有本地覆盖时使用[空工程模板](https://github.com/feathrise/feathrise/blob/main/templates/empty/Cargo.toml)指定的来源和锁。单文件版使用打包时内嵌的模板和锁。 |
| 已有工程 | 由工程自己的 `Cargo.toml` 和 `Cargo.lock` 决定依赖。修改编辑器的新建工程设置不会更新已有工程。 |

`sdk-source.toml` **只影响以后新建的工程**。本地路径已随编辑器配置启用时无需再建此文件。要单独指定新工程的来源，可将[本地来源示例](https://github.com/feathrise/feathrise/blob/main/sdk-source.local.example.toml)复制到编辑器源码根目录或 EXE 旁，命名为 `sdk-source.toml`。

```toml
format = 1
[source]
kind = "path"
path = "../feathrise_runtime"
patch_path = "../feathrise_patches"
```

`path` 和 `patch_path` 相对于配置文件所在目录解析，新工程记录实际绝对路径。编辑器会检查本地 SDK、配套补丁和 Bevy 版本。配置损坏或路径无效时，按错误提示修正配置后再新建。

指定其他来源时，`kind = "git"` 用 `git` 和 `tag` 或完整 `rev` 固定 SDK，用 `patch_git` 和 `patch_tag` 或完整 `patch_rev` 固定独立补丁仓。`kind = "registry"` 用 `version` 选择已发布的场景 SDK，用 `git` 和 `tag` 或完整 `rev` 指定配套补丁仓。每组引用只选标签或提交之一。

来源与模板一致时直接沿用模板锁。来源变化时，编辑器保留模板锁中兼容的版本，用 `cargo fetch` 补齐变化的依赖。本地路径使用离线缓存，Git 和 registry 来源允许联网。

## 资源与可写目录

工具图标和链接代理源码随编辑器编译内嵌。源码版从 `templates/empty` 读取空模板和种子锁，目录发行包从程序旁的同名目录读取，单 EXE 使用打包时内嵌的副本。中文字体由 SDK 的 `default_font` 提供，工程可显式指定自己的字体。品牌图片与 Windows 图标仅在构建时显式提供品牌目录后内嵌。

移动后的程序在窗口创建前校验并释放资源到 `%LOCALAPPDATA%/Feathrise/resources/<摘要>/`。资源缓存不含 SDK 来源配置或用户工程。`FEATHRISE_EDITOR_ROOT` 可显式指定外置资源根，仍需通过完整校验。

编辑器自身编译使用自身的 `target/`。从编辑器打开、启动或预览工程时，工程构建默认使用该工程根目录的 `target/`，热更新与导出沿用同一个目录。不同工程各自保存编译产物。需要自选缓存时，显式 `--target-dir` 优先于 `CARGO_TARGET_DIR`，覆盖在启动时固定为绝对路径。已有缓存原位保留。

Windows 上，[异常退出后的恢复](./projects.md#游戏或编辑器意外退出后)使用以下位置。排查期间请保留原路径和自定义文件名。

- `%LOCALAPPDATA%/Feathrise/DraftRecovery/` 存放未保存的草稿副本，按工程 ID、工程目录和资产根分别存放。副本不参与运行或导出。
- `%LOCALAPPDATA%/Feathrise/SceneSave/` 存放本机的联合保存凭据。它与工程资产根下的 `.feathrise-save/manifest.jsonl` 配合使用。只复制工程目录无法带走本机凭据。

从源码执行 `cargo run` 时，个人设置位于启动时当前工作目录的 `.feathrise/`。在各自的工作树目录启动即可分别保存。打包版使用当前用户主目录的 `.feathrise/`，Windows 上对应 `%USERPROFILE%\.feathrise\`。

```text
.feathrise/editor.json         默认工程目录、最近工程和 Windows 主窗口状态
.feathrise/editor.author.json  作者界面偏好
```

同一次启动的主窗口和作者窗口使用同一个设置目录。全局作者插件存放在 `~/.feathrise/plugins/`，其中 `~` 代表用户主目录。

首次没有设置文件时使用默认值。主窗口和作者分别加载各自的配置。遇到损坏的文件时，编辑器保留原文并显示原因。

显式指定 `FEATHRISE_PREFERENCES_FILE` 时使用该文件固定本次设置位置，作者偏好跟随其同名 `.author.json`。默认工程存放目录由其独立的设置项控制，初始为 `~/feathrise`。

Windows 上正常退出 Feathrise 后，下次打开会恢复主窗口的大小、位置和最大化状态。副屏断开或分辨率变化后，越界的窗口会移回可见的显示器工作区。

从源码构建的开发程序可能依赖 Bevy/Rust 动态库。在 Windows 上还需相应的 MSVC 运行库。启用 FSR 或 DLSS 时，请一并检查对应的运行组件。

[↑ 返回目录](./index.md#使用说明)
