# 检测角色进入感应区

玩家在区域内站十秒，计数应只加一次。离开后再进来才加第二次。先按[角色控制](./character.md)运行 <a href="/examples/0.4/gate.rs" download>gate.rs</a>。下面展示其中定义感应区和读取事件的部分。

## 把感应区与地面标记分开

<<< @/public/examples/0.4/gate.rs#collision

`RigidBody::Static` 让区域保持固定，`Collider::cuboid(2.0, 1.0, 2.0)` 指定三个方向的完整尺寸。中心高度为 0.5，所以触发范围从地面延伸到高度 1。`Sensor` 允许角色穿过。绿色地面标记只负责显示，修改它的网格大小不会改变触发范围。

小球的半径是 0.35。沿 X 轴正向经过区域中心时，区域左边界位于 `1.75 - 1.0 = 0.75`。当球心约为 `0.40`，球面已接触边界。接触检测以碰撞体为准，实际帧会受物理步长影响。

## 从接触消息更新玩法

1. 至少一侧碰撞体需要 `CollisionEventsEnabled`。示例把它装在区域上。
2. Avian 用 `CollisionStart` 报告开始接触。`MessageReader::read` 读取该系统还未处理的消息。`collider1`、`collider2` 顺序不固定，代码核对两个方向。
3. 玩家和区域都只有一个形状，每个匹配的开始事件增加一次 `Entries`。如果要显示「仍在区域内」，还要处理 `CollisionEnd` 并跟踪当前接触对。多形状角色需要按所属玩家归并，避免一人被记多次。

在编辑器配置的项目里，感应形状可能是独立子实体。[SDK 的碰撞层实现](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/crates/feathrise_scene/src/collision_layers.rs)使用 `CollisionSensorOwner` 指向所属实体。这种情况下先找到所属对象再匹配玩家标记。

## 用边界情况排查

| 现象 | 检查方法 |
| --- | --- |
| 看见绿色区域却没有日志 | 先看终端有没有 `gate entries=1`。核对高度、事件开关、碰撞层以及标记是否与形状挂在同一实体 |
| 玩家被挡在外面 | 检查是否漏掉 `Sensor`，或相同位置还有实心碰撞体 |
| 站着不动计数一直增加 | 检查系统是否持续重建形状，或将每帧的重叠状态当成进入事件 |
| 需要限制通行 | 按[空气墙和碰撞层](../docs/0.4/interaction.md)配置阻挡关系。仅靠感应器无法阻挡玩家 |

单次进入会驱动[动画](./animation.md)、[界面](./ui.md)和[声音](./audio.md)。三者都读取同一份计数，碰撞逻辑只维护一处。
