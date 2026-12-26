# 接入 Feathrise SDK

编辑器和游戏工程用同一个 SDK 读取场景。想为已搭好的场景加玩法，可以先运行下面的例子，看看一个 Bevy 插件如何进入工程。

## 运行第一个例子

准备 Git、Rust/Cargo 1.97.1 或更新版本。Windows 需要 MSVC 构建工具、Windows SDK 和可用的图形驱动。

```powershell
git clone --branch 0.4.0 https://github.com/feathrise/feathrise_runtime.git
Set-Location feathrise_runtime/examples/minimal_project
cargo run --locked
```

窗口里会出现地面和一个旋转方块。按空格暂停或继续，按 `Esc` 退出。首次编译时 Cargo 会按锁文件获取配套的 Bevy 补丁。

## 选择工程入口

| 你想做什么 | 从哪里开始 |
| --- | --- |
| 让 SDK 创建 Bevy App | [运行示例](./generated/quickstart.md)，查看 `feathrise_runtime::run` |
| 自行管理 App 和窗口 | 在 `examples/minimal_project_plugin` 中调用 `prepare_project` 并添加 `ProjectRuntimePlugin` |
| 在属性面板编辑玩法数据 | [注册工程自定义组件](./generated/editor-components.md) |
| 通过地点、任务或变量触发行为 | [工程变量与触发](./generated/project-rules.md) · [剧情演出](./generated/cinematics.md) |
| 给编辑器增加工具 | [开发原生插件](./generated/native-plugins.md) · [安装作者插件](./generated/author.md) |

本页对应 [SDK 0.4.0](https://github.com/feathrise/feathrise_runtime/tree/0.4.0) 和 [编辑器 0.4.0-preview.1](/docs/0.4/)。其他版本用各自工程的 Cargo 清单和锁文件核对依赖。
