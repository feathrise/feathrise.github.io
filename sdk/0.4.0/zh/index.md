# 用 Rust 接入 Feathrise SDK

想先看到效果，可以从[键盘控制角色](./character.md)开始。只需安装一次 `gate.rs`，就能一边走进感应区，一边观察动画、计数和音效。没有图形环境时，可以直接做规则测试或存档练习。示例使用 [SDK 标签 0.4.0](https://github.com/feathrise/feathrise_runtime/tree/0.4.0)，编辑器操作见[配套手册](../docs/0.4/)。

| 我想做什么 | 会用到什么 |
| --- | --- |
| [启动前检查场景，运行时观察切换](./scenes.md) | `validate_saved_scene`、`active_scene`、`session_revision` |
| [用 WASD 移动角色](./character.md) | `FixedUpdate`、`LinearVelocity`、`ProjectGameplay` |
| [进入感应区时只计数一次](./collision.md) | `Sensor`、`CollisionEventsEnabled`、`CollisionStart` |
| [播放弹跳动画，让已绑定的角色行走](./animation.md) | `AnimationPlayer`、`ControllerInputs`、`ControllerStatus` |
| [更新屏幕计数，接入编辑器生成的界面](./ui.md) | `Text`、`ui_scene`、`UiBind("gate.entries")` |
| [播放提示音，换成自己的 OGG 文件](./audio.md) | `Pitch`、`AudioPlayer`、`AssetServer` |
| [按键触发演出，再读取播放结果](./gameplay.md) | `ProjectGameplay`、`ProjectVariables::set`、`event` |
| [从两个宝箱读取不同的场景数据](./placements.md) | `register_editor_component_as`、`ScenePlacementInstance` |
| [不启动窗口就测试触发规则](./testing.md) | `from_json`、`take_requests`、请求确认 |
| [把进度写入文件，在新进程读回](./saves.md) | `ProjectVariablesSnapshot`、`snapshot`、`restore` |
| [给编辑器添加可重置的计数工具](./plugins.md) | `NativeTool`、`Request`、`Snapshot`、`export_plugin!` |
| [按功能查询 Rust API](./reference.md) | 导入路径、参数、返回值、常见错误、对应版本源码 |

## 准备独立示例工程

需要 Git、Rust 和 Cargo 1.97.1 或更新版本。Windows 还需要 MSVC 构建工具和 Windows SDK。打开图形窗口需要可用的显卡驱动。以下命令适用于 PowerShell，后文的 **SDK 根目录** 指新建的 `feathrise-sdk-guide`。

```powershell
git clone --branch 0.4.0 https://github.com/feathrise/feathrise_runtime.git feathrise-sdk-guide
Set-Location feathrise-sdk-guide
cargo check -p minimal_project
git diff -- Cargo.lock
```

::: warning 首次运行与 Cargo.lock
在标签 `0.4.0` 上，Cargo 1.99.1 直接执行 `--locked` 会报锁文件需要更新。上面的首次检查允许 Cargo 在**教程副本**里补齐 `feathrise_scene_core` 的 `async-channel` 依赖记录。实测只多一行，包版本没有变化。若看到额外的版本变更，请核对检出的标签和本机 Cargo 配置。按角色或动画教程新增依赖后，先运行一次对应的 `cargo check` 更新记录，再用 `--locked` 复验。
:::

## 打开窗口

从 SDK 根目录进入示例。启动目录决定了工程从哪里查找 `feathrise.toml`。

```powershell
Set-Location examples/minimal_project
cargo run --locked
```

看到地面和旋转的方块后，按空格暂停或恢复旋转，按 `Esc` 退出。仅测试规则时可以跳过图形窗口，直接进入[无窗口测试](./testing.md)。

## 找到玩法入口

打开 [examples/minimal_project/src/main.rs](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/examples/minimal_project/src/main.rs)。示例的完整启动代码只有这几行。

<<< @/api/generated/main.rs

1. [demo::load](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/examples/support/mod.rs) 用当前目录和 `env!("CARGO_PKG_NAME")` 调用 `ProjectContext::load`，并创建 `MinimalProjectPlugin`。
2. `run` 装配 Bevy 与工程运行时，安装传入的玩法插件。要注册输入、组件或系统，打开 `examples/support/mod.rs`，找到 `impl Plugin for MinimalProjectPlugin` 下的 `build`。
3. 工程配置、规则和场景放在各自示例目录里。两个示例共用 `examples/support/` 的 Rust 代码。本教程运行 `minimal_project`，修改另一份 `assets/` 对它无效。

## 继续查阅

| 场景 | 文档与完整入口 |
| --- | --- |
| 自行创建 App 和窗口 | [两种运行入口、字体和截图](./generated/quickstart.md) · [独立宿主源码](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/examples/minimal_project_plugin/src/main.rs) |
| 为编辑器属性栏声明字段 | [自定义组件与字段类型](./generated/editor-components.md) |
| 根据地点、变量和播放结果推进剧情 | [工程变量与触发规则](./generated/project-rules.md) · [剧情演出文件](./generated/cinematics.md) |
| 给编辑器增加工具 | [开发原生插件](./generated/native-plugins.md) · [安装作者插件](./generated/author.md) |

## 示例验证记录

2026-12-28 在 Windows x86-64 上使用 [SDK 0.4.0 的固定提交](https://github.com/feathrise/feathrise_runtime/tree/b831cc3e1aae2ab135c68133fffba5f38199e383) 和上面的锁文件准备步骤复验。

- 最小工程入口和示例通过 `cargo check --locked -p minimal_project --bin minimal_project --examples`，含界面绑定和音频替换片段。
- 3 项规则测试通过。存档经独立进程写入和恢复，重复写入、工程标识错误、格式版本不兼容和损坏的 JSON 均被拒绝。
- 2 项原生插件测试通过，生成的动态库可读取元数据，插件 ABI 主版本为 2。

这轮检查未覆盖窗口交互、实际扬声器输出或安装插件后在编辑器内操作。
