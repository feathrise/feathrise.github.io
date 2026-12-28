# 开发原生作者插件

给编辑器加一个带 `+1` 和 `Reset` 按钮的计数工具。每个工程会话独立计数。关掉会话后，计数不会写入工程或进入导出的游戏。这个练习用 SDK `0.4.0` 的插件接口和编辑器 `0.4.0-preview.1`，不需要编译编辑器。

## 保留示例的构建入口

按[接入指南](./index.md)准备独立的 SDK 副本。打开 [examples/native_plugin/](https://github.com/feathrise/feathrise_runtime/tree/0.4.0/examples/native_plugin)，只用 <a href="/examples/0.4/counter_plugin.rs" download>counter_plugin.rs</a> 的内容替换 `examples/native_plugin/src/lib.rs`。保留另外两个文件。

| 文件 | 作用 |
| --- | --- |
| `Cargo.toml` | 这个示例有独立工作区。`[dependencies]` 和 `[build-dependencies]` 都指向同一份 `feathrise_plugin_api`，分别供插件和构建脚本使用 |
| `build.rs` | 调用 `write_plugin_metadata`，生成含 `example.counter`、工具名「计数示例」和 ABI 主版本的元数据。无需另写 `plugin.json` |

这里沿用示例 ID。开发自己的工具时，给它独立的稳定 ID，保持构建元数据、`SessionConfig.plugin_id` 校验和 `Snapshot.plugin_id` 一致。详情见[原生插件接口](./generated/native-plugins.md)。

## 用请求更新工具快照

<<< @/public/examples/0.4/counter_plugin.rs

宿主创建会话时调用 `NativeTool::create`。工具校验插件 ID，把计数和修订号都置为 0。`Request::Open` 读取当前状态，重复打开同一会话不会清零。`Request::Action` 按动作 ID 更新计数，每次请求都返回描述工具状态和按钮的 `Snapshot`。

| 收到的请求 | `status` | `revision` | `Reset` |
| --- | --- | --- | --- |
| 初次打开 | `Count: 0` | 0 | 禁用 |
| `increment` | `Count: 1` | 1 | 可用 |
| `reset` | `Count: 0` | 2 | 禁用 |
| 测试再次发送 `reset` | `Count: 0` | 2 | 禁用 |

`Action.enabled` 控制宿主能否点击按钮。工具仍会处理重复请求，只有计数真的改变才递增 `Snapshot.revision`。重置时计数归零，修订号继续向前。`export_plugin!(CounterTool, embedded)` 从同一份构建元数据导出插件入口和函数表。

## 运行测试并检查动态库

在 SDK 根目录运行。前两条命令通过独立清单测试并构建插件，共用根目录的 `target`。最后一条命令静态读取 Windows DLL。

```powershell
cargo test --manifest-path examples/native_plugin/Cargo.toml --target-dir target --lib
cargo build --manifest-path examples/native_plugin/Cargo.toml --target-dir target --lib
cargo run --locked -p feathrise_plugin_api --features reader --bin feathrise-plugin-meta -- inspect target/debug/feathrise_example_author_plugin.dll --json
```

两项测试分别覆盖重复重置和会话隔离。在 Windows x64 上，检查输出应包含 `id = "example.counter"`、`target_os = "windows"`、`target_arch = "x86_64"`、`abi_major = 2` 和 `runtime = null`。在 Linux 或 macOS 上改用对应的 `.so` 或 `.dylib` 文件。检查器只解析文件，实际加载需要进入编辑器。

## 在练习工程中验证

1. 打开练习工程，进入「工程 → 插件管理」，选择当前工程范围。原生代码会在编辑器进程内运行，只安装可信的本机产物。同 ID 安装可能更新已有插件，先核对范围和 ID。
2. 安装上一步的动态库，确认已启用。若提示重新打开工程，按提示重开，再打开「计数示例」。
3. 确认初始状态为 `Count: 0` 且重置按钮禁用。点击 `+1`，再点 `Reset`，状态应先变为 1 再回到 0。再次打开全新的工程会话应从 0 开始。

找不到工具时，先查管理器的错误详情、架构和 ABI，再看是否存在同 ID 的工程副本。工程副本优先，即使停用或损坏也会挡住全局副本。参见[作者插件安装与生效](./generated/author.md)。
