# 显示计数与绑定界面

在[感应区练习](./character.md)里，左上角先显示 `WASD  |  Entries: 0`。玩家每次进入区域，数字更新一次。先用 Bevy 代码建立文字，再试着把同一个计数接到编辑器画布生成的界面。

## 用 Bevy 创建计数文字

以下片段来自 <a href="/examples/0.4/gate.rs" download>gate.rs</a>。`Startup` 调用 `hud`，`Update` 在[碰撞检测](./collision.md)更新 `Entries` 后调用 `show_count`。

<<< @/public/examples/0.4/gate.rs#ui

- `CounterLabel` 给计数文字加上用途标记，避免同时修改字幕和其他提示。`Single` 要求唯一匹配。要显示多个副本可以改用 `Query`。
- `PositionType::Absolute` 和 `px` 把文字放在父区域左上角。`IsDefaultUiCamera` 在 `stage` 函数中标记默认 UI 相机。
- 资源首次插入也算有变化，所以初始值会显示为 0。以后只有 `entries.is_changed()` 时才格式化字符串。

## 接入编辑器生成的布局

1. 在示例工程的 `assets` 下[新建界面布局](../docs/0.4/ui.md)，命名为 `gate_panel.rs`。添加一个**文本**控件，在它的绑定字段填写 `gate.entries`。给控件留出显示 `Entries: 100` 的空间，应用属性并保存。
2. 打开布局源码，确认首行是 `// feathrise-ui: editable`，文本节点同时包含 `UiBind("gate.entries")` 和 `Text`。保留工具生成的 `ui_scene` 函数。
3. 下载 <a href="/examples/0.4/panel_binding.rs" download>panel_binding.rs</a>，用其内容替换 `gate.rs` 中 `// #region ui` 和 `// #endregion ui` 之间的全部代码。保留原来的系统注册。回到 `examples/minimal_project` 运行 `cargo run --locked --example gate`。

<<< @/public/examples/0.4/panel_binding.rs

`#[path]` 从 `examples/gate.rs` 指到 `assets/gate_panel.rs`。编译器会编入这个 Rust 模块。`ui_scene` 依次接收字体句柄、默认文字色和按钮色，返回的场景交给 `commands.spawn_scene`。这里使用默认字体和英文计数。自定义字体可由工程传入已加载的句柄。

## 核对绑定和更新时机

`UiBind` 来自[编辑器生成的模块](https://github.com/feathrise/feathrise/blob/0786c7fee42d01383eb0c6abb586d7c3682cf2c3/crates/feathrise_ui_bsn/src/bsn/rust_document.rs)。画布负责声明绑定名，运行系统负责提供实际数字。`binding.is_added()` 使晚于计数器创建的文字也能显示当前值。

如果仍显示占位内容，请检查大小写、控件种类、模块路径和当前启动的例子。将绑定改为 `gate.other` 后重新编译，这段系统应不再修改该文本。改回 `gate.entries` 后，再进入区域应看到变化。
