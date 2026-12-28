# 读取每个宝箱的场景数据

同一个 GLB 在桥头和林中各放一次。桥头的宝箱可领 5 枚金币，林中的宝箱有 20 枚但上了锁。这里用 Rust 读取每个摆放的字段，并在组件挂载时打印可领取的数量。

准备好[示例工程](./index.md)、配套编辑器和一个能放进场景的 GLB。示例自带的旋转方块是 Rust 创建的几何体，要检验摆放组件还需要在场景里添加模型。

## 找到组件注册代码

打开 [examples/support/treasure_chest.rs](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/examples/support/treasure_chest.rs)。SDK `0.4.0` 的示例已经定义并注册了下面的类型。保留这些代码，注册一次即可。

<<< @/api/generated/treasure_chest.rs

`example.TreasureChest` 是组件类型的固定 ID，两个摆放共用。每个摆放另有自己的 `root.id()`。移动 Rust 模块时保留组件 ID，避免已有场景找不到类型。`icon.0` 存放相对资产路径，`opens_door.0` 存放同一场景里的摆放 ID，两者留空表示未绑定。

## 读取新挂载的组件

用 <a href="/examples/0.4/report_chest.rs" download>report_chest.rs</a> 的内容替换上面文件中原有的 `report_chest` 函数。保留文件顶部的导入、结构体和 `install`。

<<< @/public/examples/0.4/report_chest.rs

1. `On<Add<TreasureChest>>` 只在组件新增时通知观察器。用 `event.entity` 直接查该实体，两个组件必须在同一实体上。
2. `root.is_active()` 排除已经退役、还在等待清理的摆放。`root.id()` 适合在同一场景中定位对象，重开工程后要重新查询 Bevy `Entity`。
3. 例子只计算并输出 `available`。重新实例化也可能触发挂载。发放奖励应由玩家交互触发，并由工程保存已领取状态，避免重新进场重复领钱。

## 在编辑器里验证两个摆放

从 SDK 根目录执行 `cargo check --locked -p minimal_project` 检查类型。用编辑器打开 `examples/minimal_project`，重新编译并启动「工程 3D」，等待工程连接。

1. 新建或打开场景，在场景中[放置两次同一份 GLB](../docs/0.4/scene.md)。在「场景树」单选第一个摆放根。
2. 进入「属性 → 自定义组件」，添加 `example.TreasureChest`。按下表填写并点击「应用字段」。对第二个摆放重复操作。
3. 保存并重新打开场景，检查字段。重新启动工程进程加载保存的场景，查看挂载日志。每行的 `id` 由你的场景生成，顺序可能不同。

| label | coins | locked | 日志中应出现的内容 |
| --- | --- | --- | --- |
| `bridge` | 5 | 关闭 | `label=bridge coins=5 locked=false available=5` |
| `forest` | 20 | 打开 | `label=forest coins=20 locked=true available=0` |

试着只给 `forest` 解锁，应用字段、保存并重新载入。它应改为 `available=20`，`bridge` 仍是 5。

## 排查组件问题

- **面板找不到类型**。核对 `treasure_chest::install(app)` 仍在工程插件的 `build` 中。重新编译并启动工程，让编辑器取得字段说明。
- **只改字段没有新日志**。`Add` 观察器不会跟踪每次字段写入。先核对重开后的值，再让工程重新挂载组件。
- **注册了类型却没有数据**。核对选中的是摆放根，类型 ID 与旧场景相同。字段改名或改类型时需要迁移已有的数据。

更多可编辑字段见[工程自定义组件](./generated/editor-components.md)。在 [Rust API 速查](./reference.md)中可查看注册方法和摆放实例的源码。
