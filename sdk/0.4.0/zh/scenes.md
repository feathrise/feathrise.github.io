# 场景管理与启动检查

准备交付一张地图时，先从命令行检查启动配置，再进游戏观察经过传送点时的活动场景。两步可以分别做。第一步只读取工程文件，第二步在工程插件里运行。

## 校验启动场景或指定场景

按[入门指南](./index.md)准备 SDK `0.4.0`。将 <a href="/examples/0.4/scene_check.rs" download>scene_check.rs</a> 放到 `examples/minimal_project/examples/scene_check.rs`。如果内层 `examples` 目录不存在就创建它。这个示例复用工程的 Cargo 包名，独立于游戏的 `main.rs`。

<<< @/public/examples/0.4/scene_check.rs

从 SDK 根目录执行。最后一行的 `town` 应换成工程已有的场景 ID，可以从 `assets/scenes/catalog.scene_catalog.json` 的 `scenes[].id` 查看。传入显示名称或文件路径会失败。

```powershell
Set-Location examples/minimal_project
cargo check --locked --example scene_check
cargo run --locked --example scene_check
cargo run --locked --example scene_check -- town
```

| 输入 | 预期结果 |
| --- | --- |
| 新检出的空示例，不传 ID | `Startup OK (an empty catalog is valid)` |
| 空示例传 `town` | 报目标未在场景目录中登记，可作为反例 |
| 传入已登记且清单有效的 ID | 输出 `Scene OK` 和对应 ID |

`validate_saved_startup_with_check` 读取工程根的可选 `startup.scene.json`。未选择时按目录顺序找首个已发布场景。空目录且没有选择时允许启动。目录非空却没有可用的自动选择时会报错。`validate_saved_scene` 校验指定 ID、目录登记、清单身份、结构和世界范围。显式指定目标时仍要求已有启动配置合法。

这是同步文件检查，适合启动前或后台任务。可取消的宿主可以调用 `validate_saved_scene_with_check`，在回调里检查取消标记并返回 `Err`。成功只代表通过[启动预检](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/src/project/startup.rs)，还需要实际加载来验证模型和碰撞。

## 观察正在运行的场景

将 <a href="/examples/0.4/scene_scope.rs" download>scene_scope.rs</a> 放在工程插件模块旁边。使用 SDK 示例时保存为 `examples/support/scene_scope.rs`。在 `examples/support/mod.rs` 顶层加 `mod scene_scope;`，在 `MinimalProjectPlugin::build` 内加 `scene_scope::install(app);`，重新编译工程。

<<< @/public/examples/0.4/scene_scope.rs

[运行时](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/src/app/game_plugins/project_locations.rs)在正式场景活动时更新 `ProjectVariables`。`active_scene()` 在空工程或切换期间可能是 `None`。`session_revision()` 返回读档与场景的两个计数，示例仅在首次运行或计数改变时读取场景名。这里的 `Local` 只属于这个系统。

## 验证场景切换

在有地图的工程中按[传送点教程](../docs/0.4/interaction.md)连接两张场景，两边都保存。进入游戏，从第一张走到第二张，再走回来。若 ID 为 `town` 和 `forest`，应依次看到 `Some("town")`、`Some("forest")`、`Some("town")`。过渡期间可能额外看到 `None`。

用传送点发起切换。`set_active_scene` 修改规则的作用范围，单独调用它不会装载地图。空示例只演示启动检查和空作用域，测试实际切换需要已保存的场景和能移动的角色。
