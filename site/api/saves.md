# 保存与恢复游戏进度

让玩家打开一道门，退出程序，再启动一个新进程。新进程里的门默认关闭，读回存档后应重新打开。这个练习只保存工程规则的进度，无需开启编辑器或游戏窗口。

## 写入第一个存档

按[接入指南](./index.md)准备 SDK `0.4.0` 的独立副本。在 SDK 根目录下新建 `crates/feathrise_project_rules/examples/`，把 <a href="/examples/0.4/save_slot.rs" download>save_slot.rs</a> 放到这个目录。该包已经依赖 `serde` 和 `serde_json`。例子内置了一条变量声明，无需创建场景或规则文件。

在 SDK 根目录用同一个 PowerShell 窗口依次执行。`$slot` 保存新文件的完整路径，两条 Cargo 命令各启动一个进程。

```powershell
$slot = Join-Path $env:TEMP ("gate-" + [guid]::NewGuid() + ".json")
cargo run --locked -p feathrise_project_rules --example save_slot -- save $slot
Get-Content -LiteralPath $slot
cargo run --locked -p feathrise_project_rules --example save_slot -- load $slot
```

| 步骤 | 预期输出 |
| --- | --- |
| 首次保存 | `gate_open=Some(Bool(true))` |
| 新进程读档前 | `before=Some(Bool(false))` |
| 同一进程读档后 | `gate_open=Some(Bool(true))` |

中间的 `false` 说明第二次启动确实创建了新会话。若第一条命令提示找不到示例，检查文件是否放在 `feathrise_project_rules` 包的 `examples` 目录下。

## 从变量到文件，再回到变量

<<< @/public/examples/0.4/save_slot.rs

1. `ProjectVariables::from_json` 按声明建立会话，`gate_open` 的默认值为 `false`。保存时先用 `set` 开门，再用 `snapshot()` 取得一份 `ProjectVariablesSnapshot`。
2. 外层 `Save` 写明存档格式 `format = 1` 和工程标识 `project = "guide.gate"`。示例先序列化，再用 `File::create_new` 创建新文件，最后调用 `write_all` 和 `sync_all`。已有文件会被保留。
3. 读档先解析 JSON，再核对格式和工程标识。`restore` 按当前声明恢复进度，不触发变量变化事件。已完成的规则不会仅因读档再次执行，但快照里的未确认请求仍需消费。可用[无窗口测试](./testing.md)检查请求确认和恢复行为。

## 验证失败时保留原档

保留前面的 `$slot`。先记录原文件摘要，再重复保存。第二条命令应报文件已存在，最后一行应输出 `True`。

```powershell
$before = (Get-FileHash -LiteralPath $slot).Hash
cargo run --locked -p feathrise_project_rules --example save_slot -- save $slot
(Get-FileHash -LiteralPath $slot).Hash -eq $before
```

用副本检查读档失败。每次只改一项，然后重新运行最后一条命令。

```powershell
$copy = "$slot.test"
Copy-Item -LiteralPath $slot -Destination $copy
# 在文本编辑器里修改并保存 $copy
cargo run --locked -p feathrise_project_rules --example save_slot -- load $copy
```

| 对副本的改动 | 预期结果 |
| --- | --- |
| 把 `project` 改成 `"other.game"`，或把 `format` 改成 `2` | 返回 `incompatible save`，不会调用 `restore` |
| 删除最后一个右花括号 | JSON 解析失败，错误中包含行号和列号 |

## 接到运行中的游戏

从运行时已有的 `ProjectVariables` 取得快照，给存档写入游戏自己的稳定工程 ID。把背包、玩家位置和自定义资源作为其他字段一起保存。读档时先核对整个存档及目标会话，再应用其中的数据。跨帧工作可以用 [`session_revision()`](./reference.md) 识别期间发生的读档或场景切换。

把序列化和磁盘读写放到后台。示例只创建新文件，写入中断仍可能留下残缺文件。若游戏需要覆盖同一槽位，可先在同一目录写入临时文件，写完并同步后再用平台支持的原子替换操作发布，保留能回退的旧档并单独验证断电恢复。
