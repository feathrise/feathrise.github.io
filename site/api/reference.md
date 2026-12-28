# Rust API 速查

本页收录 [SDK 0.4.0 的公开接口](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/src/lib.rs)，配套 Bevy `0.20.1`。下表省略方法的 `self` 参数。可按类型名搜索，或从[启动示例](./index.md)、[按键演出](./gameplay.md)、[宝箱组件](./placements.md)和[规则测试](./testing.md)查看调用位置。

## 按调用位置找示例

| 调用位置 | 从这里开始 |
| --- | --- |
| 加载工程后、打开窗口前 | [场景预检](./scenes.md)用 `validate_saved_scene` 校验指定 ID，运行时用 `active_scene()` 观察当前场景 |
| 玩法插件的 `FixedUpdate` | [角色控制](./character.md)写入 Avian 的 `LinearVelocity`，将垂直速度设为零 |
| `Update` 中读取物理消息 | [碰撞检测](./collision.md)用 `MessageReader<CollisionStart>` 区分玩家与感应区 |
| 计数发生变化后 | [播放动画](./animation.md)调用 `AnimationPlayer::start`，也可通过 `ControllerInputs::set_next` 请求已有角色切换状态 |
| 显示与声音反馈 | [界面绑定](./ui.md)按 `gate.entries` 查找文本，[一次性音效](./audio.md)播放短音或工程 OGG |
| 存档与读档命令 | [存档文件](./saves.md)用 `snapshot()` 与 `restore` 在两个进程之间传递规则进度 |
| 编辑器工具会话 | [原生插件](./plugins.md)实现 `NativeTool::create` 和 `request`，向宿主返回 `Snapshot` |

## 加载与启动工程

### ProjectContext

从 `feathrise_runtime` 导入。源码见 [context.rs](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/src/project/context.rs#L47)。

| 调用与返回类型 | 使用时机 |
| --- | --- |
| `ProjectContext::load(manifest_dir: &Path, package: &str) -> Result<Self, String>` | 源码工程传入含 `Cargo.toml` 的入口目录和入口包名。导出包优先检查可执行文件旁的导出标记 |
| `project.asset_root() -> &Path` | 获取主资产根。规则文件和演出目录由此定位 |

在工程入口函数里，`env!("CARGO_PKG_NAME")` 展开为当前编译包名。若启动报工程归属错误，核对工作目录、`feathrise.toml` 中的 `package` 和 `cargo_manifest`。可参考[工程配置](../docs/0.4/config.md)。

### run 与 prepare_project

两种入口都在 [project/app.rs](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/src/project/app.rs#L24)。同一个 App 选一条启动路径。

- **编辑器管理预览或运行普通工程**。`feathrise_runtime::run(project: ProjectContext, project_plugin: impl Plugin) -> Result<(), String>` 接管上下文，安装运行时和工程插件。调用方式见[最小工程](./index.md)。
- **自己管理窗口**。先调用 `prepare_project(app: &mut App, project: &ProjectContext) -> Result<AssetPlugin, String>`。把返回值交给 `DefaultPlugins.set(assets)`，安装后再添加 `ProjectRuntimePlugin` 和游戏插件。注册顺序错误会导致资产源或 `AssetServer` 未就绪。[完整宿主代码](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/examples/minimal_project_plugin/src/main.rs)包含窗口和图形环境的初始化。

### ProjectGameplay

`feathrise_runtime::project::embedded::ProjectGameplay` 是 Bevy 系统集合。将玩家输入、移动和 AI 等主动玩法加入 `Update` 或 `FixedUpdate` 的这个集合。独立游戏始终开放，嵌入编辑器时由运行状态控制。[调度源码](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/src/project/embedded/mod.rs#L81)

```rust
// 放在插件的 build 中，controls 的定义见按键演出示例。
app.add_systems(Update, controls.in_set(ProjectGameplay));
```

## 读取和写入变量

### ProjectVariables 与 Value

```rust
use feathrise_runtime::project_rules::{ProjectVariables, Value};
```

游戏系统通过 `vars: Res<ProjectVariables>` 访问当前会话。SDK 启动时读取主资产根的 `project_rules.json`。文件缺失时使用空配置，内容无效时启动返回错误。[安装逻辑](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/src/project/assets.rs) · [资源方法](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/crates/feathrise_project_rules/src/resources.rs#L81)

| 方法 | 返回与副作用 |
| --- | --- |
| `ProjectVariables::from_json(text: &str) -> Result<Self, String>` | 解析声明，创建独立会话。适合测试 |
| `get(key: &str) -> Option<Value>` | 返回当前作用域的值副本。找不到键时返回 `None`，关闭的开关是 `Some(Value::Bool(false))` |
| `validate_value(key: &str, value: &Value) -> Result<(), String>` | 只校验，不写入。可在提交表单前提示错误 |
| `set(key: &str, value: Value) -> Result<bool, String>` | `Ok(true)` 表示有变化，`Ok(false)` 表示重复值。未声明、类型错误或选项不合法会返回 `Err` |
| `set_batch(values: BTreeMap<String, Value>) -> Result<(), String>` | 先校验所有值，任何一项无效都不会写入。全部写入后规则才读取整组新值 |

[Value](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/crates/feathrise_project_rules/src/types.rs#L15) 支持 `Bool(bool)`、`Number(f32)`、`Text(String)`。枚举式选项用 `Text`，取值需在 `choices` 内。下面的调用要求规则里已经声明 `studio_enabled`。

```rust
let changed = vars.set("studio_enabled", Value::Bool(true))?;
```

这里的 `?` 适用于返回 `Result<_, String>` 的函数。在无返回值的系统里，用 [controls 的 match](./gameplay.md) 分别处理成功与错误。

## 发布事件和处理请求

### event 与 event_in_instance

- `event(event: &str, target: &str)` 通知规则发生了什么。例如 `vars.event("guide.replay", "studio")` 表示玩家请求重播。规则决定是否产生 `cinematic.play`。此方法没有返回值，调用成功不代表演出已完成。
- `event_in_instance(event: &str, target: &str, instance: &str)` 额外传入稳定的场景实例路径。相同子场景出现多次时，用它保留事件来源。批量写入可用 `set_batch_in_instance(values, instance)` 延续来源。

### take_requests 与 handle_requests_with_instances

| 方法 | 适用场景 |
| --- | --- |
| `take_requests(action: &str) -> Vec<String>` | 领取并移除该动作的请求，返回目标列表。只想了解是否有变化时可查 `requests_revision()` |
| `take_requests_with_instances(action: &str) -> Vec<(String, Option<String>)>` | 同样移除请求，并返回每个目标的可选实例路径 |
| `handle_requests_with_instances(action, handler) -> usize` | `action` 为 `&str`。回调接收 `(&str, Option<&str>)`，依次为目标和实例路径。返回 `true` 确认该项，`false` 保留原位。方法返回本次成功数 |

每个动作应有明确的处理方。默认播放器在成功收尾后确认 `cinematic.play` 并发布 `cinematic.finished`。提前领取会让播放器失去请求。处理期间产生的同类请求留给下一轮。[请求处理源码](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/crates/feathrise_project_rules/src/resources.rs#L321) · [失败重试示例](./testing.md)

## 保存进度和判断变化

### ProjectVariablesSnapshot

`vars.snapshot() -> ProjectVariablesSnapshot` 取得规则进度副本，包括待处理请求。`vars.restore(snapshot)` 消耗快照并按当前声明恢复。恢复变量时不会重发变化事件，快照里尚未确认的请求仍需处理。文件读写由工程负责。[恢复示例](./testing.md) · [快照源码](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/crates/feathrise_project_rules/src/resources.rs#L416)

需要更新界面时，可缓存上一次的 `values_revision()`，只有变化时才重新读取变量。`requests_revision()` 和 `events_revision()` 分别跟踪请求和事件。三者都返回 `u64`。跨帧处理结果还可比较 `session_revision() -> (u64, u64)`，依次代表读档和活动场景的代次，以免把旧结果应用到新场景。

## 注册与读取摆放组件

### EditorComponentAppExt

在插件中导入 `feathrise_runtime::EditorComponentAppExt`。组件类型需满足 `Component + Reflect + GetTypeRegistration + TypePath + Default`。见[宝箱的派生和注册代码](./placements.md)与[注册实现](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/src/project/editor_component.rs#L26)。

- `app.register_editor_component_as::<T>(id: &str) -> &mut App` 指定固定 ID。类型与 ID 必须一一对应，冲突会在注册时触发断言。
- `app.register_editor_component::<T>() -> &mut App` 使用完整 Rust 类型路径。移动类型时需考虑旧场景中的路径。
- `EditorAssetPath(pub String)` 和 `EditorPlacementId(pub String)` 从 `feathrise_runtime` 导入。前者存资源相对路径，后者存同场景摆放 ID，工程负责解析引用。

### ScenePlacementInstance

从 `feathrise_runtime` 导入。用 `Query<(&ScenePlacementInstance, &TreasureChest)>` 同时取根与业务字段。[摆放实例源码](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/crates/feathrise_scene/src/shared/placement_data/components.rs#L154)

| 调用 | 用法 |
| --- | --- |
| `root.is_active() -> bool` | 只处理活动的摆放根，跳过待清理的旧实体 |
| `root.id() -> &str` | 在相应场景中定位这个摆放 |
| `root.asset_path() -> &str` | 读取模型资产路径。两个独立摆放可以指向同一资产 |
