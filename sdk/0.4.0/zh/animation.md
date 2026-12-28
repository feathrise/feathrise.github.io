# 播放动画与切换角色状态

这里有两个独立示例。第一个用代码给感应区上方的方块做半秒弹跳。第二个控制已在编辑器里绑定了动画状态机的角色，读取实际播放状态和等待原因。

## 给标记播放一次动画

按[角色控制](./character.md)运行 <a href="/examples/0.4/gate.rs" download>gate.rs</a>。按 `D` 进入感应区，白色方块从高度 1.2 升到 2.0，再回到 1.2。角色留在区域里时，方块应保持原位。

<<< @/public/examples/0.4/gate.rs#animation

| Bevy 接口 | 在示例中的用途 |
| --- | --- |
| `AnimationTargetId`、`AnimatedBy` | 曲线目标和实体使用同一个 ID。`AnimatedBy` 指定执行该曲线的播放器实体 |
| `AnimationClip::add_curve_to_target` | 给 `Transform::translation` 添加三个关键帧。时间顺序为 0、0.2、0.5 秒 |
| `AnimationGraph::from_clip` | 返回图和本图中的节点索引。把图句柄和播放器放在同一实体上 |
| `AnimationPlayer::start` | 每次进入时从头播放。`play` 会保留正在播放的进度。循环播放可以使用 `player.play(node).repeat()` |

动画只改变白色标记，感应器留在原位。开始时 Bevy 会把刚插入的资源视为有变化，所以还要判断 `entries.0 > 0`，避免启动就弹跳。

## 请求已绑定角色行走

按[状态机教程](../docs/0.4/animation.md)建立待机和行走状态，配置返回条件。在场景中给完整 GLB 摆放绑定控制器并保存。要使用下面的系统，在加载该场景的工程里做以下改动。

1. SDK 示例工作区内的工程在 `[dependencies]` 下添加 `feathrise_scene = { workspace = true }`，首次运行 `cargo check` 更新教程副本的包依赖，之后再用 `--locked`。工作区外的工程应显式引用与自身 SDK 配套的 `feathrise_scene`。
2. 将 <a href="/examples/0.4/controller_keys.rs" download>controller_keys.rs</a> 放到工程插件模块旁，声明 `mod controller_keys;`，在 `Plugin::build` 中调用 `controller_keys::install(app);`。
3. 把 `town`、`guide` 和 `walk` 分别换成实际场景 ID、摆放 ID 和主体轨状态 ID 或唯一显示名。在运行模式按键。空场景的 `gate.rs` 没有绑定角色。

<<< @/public/examples/0.4/controller_keys.rs

## 区分请求与播放结果

| 按键 | 预期结果 |
| --- | --- |
| `J` | `ControllerInputs::set_next` 请求进入行走。重复请求同一状态会保留进度 |
| `L` | 稍后读取 `ControllerStatus`。查看 `ready`、各层的 `state` 和 `progress`、`request_blocker` 与 `error` |
| `K` | `clear_next` 清除显式目标，恢复条件求值。要回到待机，需要当前规则满足返回条件 |

没有找到控制器时，核对摆放 ID、绑定文件和模型是否已加载。多个子场景实例命中相同 ID 时示例会拒绝选择。若 `ready` 为真但角色没有切换，先看等待原因。由 SDK 管理的角色通过[控制器输入](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/crates/feathrise_scene/src/character_animation/evaluate.rs)驱动，让[运行时](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/crates/feathrise_scene/src/character_animation/runtime.rs)统一更新播放器。
