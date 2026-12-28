# 触发一次性音效

先用一个 90 毫秒的提示音验证触发时机，再换成工程自己的 OGG 文件。用[角色控制](./character.md)启动 <a href="/examples/0.4/gate.rs" download>gate.rs</a>。进入区域时应听到一次短音，停在里面和离开时保持安静。

## 复用一个提示音

<<< @/public/examples/0.4/gate.rs#audio

| 接口 | 生命周期 |
| --- | --- |
| `Pitch::new(660.0, Duration::from_millis(90))` | Bevy 在启动时创建一个固定频率的短音源，无需外部文件 |
| `Assets<Pitch>::add` | 返回音源句柄。资源 `GateTone` 保留它，进入时只克隆句柄 |
| `AudioPlayer(handle)` | 为这个音源创建一次播放。`Pitch` 使用元组构造形式 |
| `PlaybackSettings::DESPAWN` | 播放完成后移除这个音效实体。音效要单独创建，避免连带移除玩家或区域 |

`Volume::Linear(0.12)` 控制本次播放的线性增益。`entries.is_changed()` 和非零判断一起过滤启动及停留。这里每次更新最多触发一次提示音。如果同一帧进入多个区域且每次都需要独立音效，应逐条处理进入事件。

## 换成自己的 OGG

把有使用权的短音效放到 `examples/minimal_project/assets/audio/entry.ogg`。在 `gate.rs` 进行两处修改。

1. 将 `Startup` 元组中的 `hud, tone` 改为 `hud`。移除用不到的 `audio::Volume` 和 `std::time::Duration` 导入。
2. 用 <a href="/examples/0.4/ogg_chime.rs" download>ogg_chime.rs</a> 的内容替换整个 `audio` 区段，包括 `GateTone`、`tone` 与原来的 `chime`。保留 `Update` 中的 `chime`。在同一工程目录重新执行 `cargo run --locked --example gate`。

<<< @/public/examples/0.4/ogg_chime.rs

`AssetServer::load` 使用相对主资产根的路径。音频文件用 `AudioPlayer::new`，资源就绪后开始播放。要减少首次触发等待，可像上面的 `GateTone` 一样在启动时保存 `Handle<AudioSource>`。

## 排查没有声音或重复播放

- **计数没有变化**。先检查[感应区事件](./collision.md)，确认先离开再重新进入。
- **计数增加，短音正常，文件没声音**。核对文件大小写、编码和资产加载日志。路径从 `audio/` 开始，不再补一层 `assets/`。
- **计数增加，两种音源都没声音**。查看启动日志里的音频设备诊断。播放中的音量和暂停由 `AudioSink` 控制，更改初始 `PlaybackSettings` 不会更新已经开始的声音。

本例是游戏运行时的音效。编辑器[影片导出](../docs/0.4/export.md)的配乐由导出窗口单独指定。
