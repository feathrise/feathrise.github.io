# 用按键触发演出

按 `G` 开启放映，方块前的镜头会移动。等字幕显示「定格」，按 `Enter` 继续。等到镜头结束，按 `I` 可以从终端确认这次播放是否完成。

先按[接入指南](./index.md)准备 SDK `0.4.0` 的独立副本。本例直接用 [studio.cinematic.json](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/examples/minimal_project/assets/cinematics/studio.cinematic.json)，无需制作镜头或增加 Cargo 依赖。

## 声明变量和触发规则

将 <a href="/examples/0.4/project_rules.json" download>project_rules.json</a> 保存到 `examples/minimal_project/assets/project_rules.json`。这个路径来自工程 `feathrise.toml` 的 `asset_roots = ["assets"]`。已有规则的工程应合并变量和规则，保留原内容。

<<< @/public/examples/0.4/project_rules.json

| 规则 | 触发时机 | 结果 |
| --- | --- | --- |
| `start_studio` | `studio_enabled` 从 `false` 变成 `true` | 请求播放 `minimal.studio` |
| `replay_studio` | 收到目标为 `studio` 的 `guide.replay`，且开关已打开 | 再次请求播放 |
| `remember_studio` | 收到目标为 `minimal.studio` 的 `cinematic.finished` | 记录本次会话看过演出 |

`studio` 是我们给重播操作取的目标名。`minimal.studio` 必须与演出文件内部的 `id` 一致。只修改文件名不会更改该 ID。

## 在 Rust 中处理按键

将 <a href="/examples/0.4/gameplay.rs" download>gameplay.rs</a> 保存到 `examples/support/gameplay.rs`。

<<< @/public/examples/0.4/gameplay.rs

`ProjectVariables` 由 SDK 安装，写入接口接收 `&self`，系统取 `Res<ProjectVariables>` 就够了。`just_pressed` 只响应按下的一帧，避免长按反复切换。把系统放入 `ProjectGameplay` 后，嵌入编辑器时能随编辑模式暂停。

打开 [examples/support/mod.rs](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/examples/support/mod.rs)，只加下面两处带 `+` 的行。保留原来的系统。

```diff
 mod treasure_chest;
+mod gameplay;
```

在 `impl Plugin for MinimalProjectPlugin` 的 `build` 中注册系统。

```diff
         treasure_chest::install(app);
+        gameplay::install(app);
```

## 运行并核对结果

从 SDK 根目录执行，改过 JSON 后重新启动工程进程。

```powershell
Set-Location examples/minimal_project
cargo run --locked
```

| 依次操作 | 预期结果 |
| --- | --- |
| 先按 `I`，再按 `R` | 两个变量都为 `Some(Bool(false))`。开关关闭，重播请求被规则拦下 |
| 按一次 `G` | 终端显示 `studio_enabled=true changed=true`，镜头开始移动 |
| 在「定格」处先按 `I` | `enabled` 为真，`watched` 仍为假。此时只播到 1.5 秒 |
| 按 `Enter`，等演出结束后再按 `I` | `enabled=Some(Bool(true)) watched=Some(Bool(true))` |
| 按 `R`，再次完成演出，再按 `G` 和 `R` | 第一次重播成功。关闭开关后再按 `R` 没有新的播放 |

片长 3 秒，等待输入的时间额外计算。示例中的空格还会切换方块旋转，`Esc` 会退出工程。`studio_watched` 表示本次会话里至少完成过一次，重播不会清零。本例没有把它写入存档。

## 定位没有播放的原因

- **按 I 得到 None**。确认启动的是 `minimal_project`，文件在主资产根，并且变量名拼写一致。先看启动时有没有规则解析错误。
- **变量变了，镜头没动**。检查请求的目标 ID 和 `assets/cinematics/`。运行时由 SDK 的[演出播放器](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/src/app/cinematic_runtime/playback.rs)处理 `cinematic.play`。在自己的系统里调用 `take_requests("cinematic.play")` 会提前取走请求。
- **没有完成通知**。先检查是否停在等待字幕。用[无窗口测试](./testing.md)单独核对规则，再检查播放器日志。

想换成自己的镜头，可以在[制作剧情演出](../docs/0.4/cinematics.md)里创建演出，将规则里两处播放目标和一处完成事件目标一起换成新的 ID。另见[变量与规则面板](../docs/0.4/rules.md)、[演出格式](./generated/cinematics.md)和 [Rust API 速查](./reference.md)。
