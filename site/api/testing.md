# 无窗口测试变量与触发规则

改过剧情条件后，可以先用 Cargo 检查输入是否产生正确请求、失败后能否重试、恢复进度时是否会重复播放。测试直接读取游戏用的 JSON，无需启动编辑器或创建 Bevy 窗口。

## 放置两个文件

按[接入指南](./index.md)准备 SDK `0.4.0` 的教程副本并完成首次锁文件检查。测试可以单独运行，不需要安装按键系统。

| 文件 | 相对 SDK 根目录的位置 |
| --- | --- |
| <a href="/examples/0.4/project_rules.json" download>project_rules.json</a> | `examples/minimal_project/assets/project_rules.json` |
| <a href="/examples/0.4/studio_rules.rs" download>studio_rules.rs</a> | `crates/feathrise_project_rules/tests/studio_rules.rs` |

没有 `tests` 目录时先创建它。已完成[按键演出教程](./gameplay.md)的读者可以直接复用同一份规则。`include_str!` 以 Rust 源文件所在的目录为起点，将 JSON 编进测试。

## 运行三项检查

在 SDK 根目录执行以下命令。

```powershell
cargo test --locked -p feathrise_project_rules --test studio_rules
```

预期看到 `3 passed; 0 failed`。三个测试分别创建独立的 `ProjectVariables`，运行顺序不影响结果。

| 测试 | 可以发现的问题 |
| --- | --- |
| `play_replay_and_finish` | 未开启就重播、写入同值多播一次、尚未完成就标记看过 |
| `reject_invalid_values_and_keep_unconfirmed_requests` | 把数字当成布尔值写入、处理失败却丢了请求 |
| `restore_a_choice_without_replaying_it` | 批量写入只生效一半、恢复快照时再次触发已完成的演出 |

## 阅读完整测试

<<< @/public/examples/0.4/studio_rules.rs

测试直接依赖所在包 `feathrise_project_rules`。在游戏工程里，使用 SDK 重新导出的 `feathrise_runtime::project_rules::{ProjectVariables, Value}`。

## 理解测试边界

- `take_requests` 会移除匹配动作的待处理请求。测试里没有播放器，测试代码负责取出请求并用 `event` 模拟完成。正式工程应让播放器接收 `cinematic.play`，否则镜头可能无法启动。
- 回调返回 `false` 时，`handle_requests_with_instances` 保留请求供后续重试。测试随后取出请求，确认它仍在队列中。
- `snapshot` 和 `restore` 只在内存中往返一次。这里没有验证存档文件、镜头画面、字幕或键盘输入。画面和输入按[演出教程](./gameplay.md)逐项核对。

如果修改了变量名或演出 ID，请同步修改断言。若提示找不到 JSON，先检查表格中的两个相对路径。更多方法见 [Rust API 速查](./reference.md)。
