# 用键盘控制角色

用 WASD 控制一个橙色小球，穿过青绿色方块。小球代表玩家。每次进入区域，悬空的白色标记会弹起，左上角计数增加，并播放一次短提示音。整组练习用同一个 Rust 文件，不需要额外的 GLB、贴图或音频素材。

## 运行完整示例

1. 按[入门指南](./index.md)准备 SDK `0.4.0` 独立副本。用初始场景目录为空的 `minimal_project`，避免与已有场景的相机或物理对象重叠。
2. 下载 <a href="/examples/0.4/gate.rs" download>gate.rs</a>，保存到 `examples/minimal_project/examples/gate.rs`。内层 `examples` 目录可新建。后面四篇教程展示的是此文件的不同片段，只需保存一次。
3. 在 `examples/minimal_project/Cargo.toml` 已有的 `[dependencies]` 下增加一行 `avian3d = { workspace = true }`。这会沿用 SDK 工作区的 Avian 0.8.0 和配套补丁，无需重复注册物理插件。

从 SDK 根目录执行。第一次 `check` 允许 Cargo 在教程副本锁文件的 `minimal_project` 依赖列表中增加 `avian3d`。之后可以用 `--locked` 重跑。直接运行 `cargo run --locked` 打开的是原来的旋转方块示例。

```powershell
Set-Location examples/minimal_project
cargo check --example gate
cargo run --locked --example gate
```

长按 `D` 向右走，进入绿色区域时松手。停住后计数应保持 1。继续向右到完全离开，再按 `A` 返回，计数应变为 2。关闭窗口结束。这里只演示平面移动，地面是视觉参照，没有边界墙。

## 在工程插件里组织系统

<<< @/public/examples/0.4/gate.rs#setup

[feathrise_runtime::run](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/src/project/app.rs) 安装 Bevy 基础插件和 Avian。工程用 `Startup` 创建实体，`FixedUpdate` 写速度，`Update` 读取碰撞消息。`chain()` 使计数先更新，动画、界面和音效随后读取同一份结果。`ProjectGameplay` 让嵌入编辑器的主动玩法遵守运行开关。

## 用速度移动角色

<<< @/public/examples/0.4/gate.rs#character

| 接口 | 在这里的职责 |
| --- | --- |
| `SceneRuntimeObserver` | 将玩家标记为 SDK 检测地点时的观察对象。工程已有观察对象时沿用它 |
| `Single<&mut LinearVelocity, With<Player>>` | 匹配唯一玩家。没有玩家或有多个匹配时系统无法取得唯一值 |
| `ButtonInput<KeyCode>::pressed` | 按住时持续有效。正反方向相减，同时按下会抵消 |
| `normalize_or_zero()` | 斜向移动仍为每秒 3 个世界单位。松开所有按键得到零向量 |

小球使用动态刚体，`GravityScale(0.0)` 关闭重力。物理引擎会按时间积分速度，这里重复乘帧时长会让角色异常缓慢。这个练习没有处理台阶、坡面和跳跃。

## 换成自己的角色

保留玩家根上的刚体、碰撞体和观察标记，把[角色模型](../docs/0.4/character.md)作为可视子节点挂上去，调整模型脚底相对根的位置。移动仍由根负责。接下来依次看[感应区](./collision.md)、[动画](./animation.md)、[计数界面](./ui.md)和[提示音](./audio.md)。
