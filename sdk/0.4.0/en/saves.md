# Save and restore game progress

Open a gate, exit, then start a new process. The gate should start closed and open when you load the save. This exercise stores rule progress and runs without an editor or game window.

## Write the first save

Follow [Getting started](./index.md) to prepare a separate SDK `0.4.0` checkout. Create `crates/feathrise_project_rules/examples/` under the SDK root and put <a href="/examples/0.4/save_slot.rs" download>save_slot.rs</a> there. The package already depends on `serde` and `serde_json`. The example declares its own variable, so it needs no scene or rules file.

Run these commands at the SDK root in the same PowerShell window. `$slot` holds the full path to a new file. Each Cargo command starts a separate process.

```powershell
$slot = Join-Path $env:TEMP ("gate-" + [guid]::NewGuid() + ".json")
cargo run --locked -p feathrise_project_rules --example save_slot -- save $slot
Get-Content -LiteralPath $slot
cargo run --locked -p feathrise_project_rules --example save_slot -- load $slot
```

| Step | Expected output |
| --- | --- |
| First save | `gate_open=Some(Bool(true))` |
| Before loading in the new process | `before=Some(Bool(false))` |
| After loading in that process | `gate_open=Some(Bool(true))` |

The middle line shows that the second run started a fresh session. If Cargo cannot find the example, check that you placed it in the `examples` directory of the `feathrise_project_rules` package.

## Follow the data from variables to disk and back

<<< @/public/examples/0.4/save_slot.rs

1. `ProjectVariables::from_json` creates a session where `gate_open` defaults to `false`. The save command opens the gate with `set` and calls `snapshot()` to get a `ProjectVariablesSnapshot`.
2. The outer `Save` structure records the file format (`format = 1`) and project ID (`project = "guide.gate"`). The example serializes first, creates a new file with `File::create_new`, then calls `write_all` and `sync_all`. An existing file stays intact.
3. Loading parses the JSON and checks the format and project ID before calling `restore`. Restoration uses the current declarations without emitting variable change events. Completed rules do not run again just because you loaded the save. Pending requests in the snapshot still need handling. See [headless tests](./testing.md) for acknowledgement and restore checks.

## Verify that a failure leaves the original intact

Keep the previous `$slot`. Record its hash and try saving again. The second command should report that the file already exists. The last line should print `True`.

```powershell
$before = (Get-FileHash -LiteralPath $slot).Hash
cargo run --locked -p feathrise_project_rules --example save_slot -- save $slot
(Get-FileHash -LiteralPath $slot).Hash -eq $before
```

Use a copy for load failures. Change one thing at a time, then repeat the last command.

```powershell
$copy = "$slot.test"
Copy-Item -LiteralPath $slot -Destination $copy
# Edit and save $copy in a text editor
cargo run --locked -p feathrise_project_rules --example save_slot -- load $copy
```

| Change to the copy | Expected result |
| --- | --- |
| Set `project` to `"other.game"` or `format` to `2` | Returns `incompatible save` before calling `restore` |
| Remove the final closing brace | JSON parsing fails with a line and column number |

## Integrate saves into a running game

Take the snapshot from the existing `ProjectVariables` resource and use your game's stable project ID. Store inventory, player position and custom resources in additional fields. Validate the entire save and the destination session before applying it. For work spanning frames, [`session_revision()`](./reference.md) lets you detect an intervening restore or scene change.

Run serialization and disk I/O in the background. This example creates new files only. An interrupted write can still leave a partial file. To reuse a slot, write and sync a temporary file in the same directory, then use a platform-supported atomic replacement. Keep a recoverable previous save and test power loss separately.
