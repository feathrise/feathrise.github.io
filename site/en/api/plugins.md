# Build a native editor plugin

Add a counter with `+1` and `Reset` buttons to the editor. Each project session has its own counter. Closing the session discards the count. The tool adds no logic to the exported game. This exercise uses SDK `0.4.0` and editor `0.4.0-preview.1`. You can build the plugin without compiling the editor.

## Keep the example build files

Follow [Getting started](./index.md) to prepare a separate SDK checkout. In [examples/native_plugin/](https://github.com/feathrise/feathrise_runtime/tree/0.4.0/examples/native_plugin), replace only `examples/native_plugin/src/lib.rs` with the contents of <a href="/examples/0.4/counter_plugin.rs" download>counter_plugin.rs</a>. Keep both of the following files.

| File | Purpose |
| --- | --- |
| `Cargo.toml` | The example has its own workspace. Both `[dependencies]` and `[build-dependencies]` point to the same `feathrise_plugin_api` source for the plugin and build script respectively |
| `build.rs` | Calls `write_plugin_metadata` to generate metadata with the ID `example.counter`, tool name `计数示例` and ABI major version. No separate `plugin.json` is needed |

The exercise reuses the example ID. For your own tool, pick a unique stable ID. Use it in the build metadata, the `SessionConfig.plugin_id` check and `Snapshot.plugin_id`. See [Native plugins](./generated/native-plugins.md).

## Respond to requests with a snapshot

<<< @/public/examples/0.4/counter_plugin.rs

The host calls `NativeTool::create` for a new session. The tool checks the plugin ID and initializes the count and revision to zero. `Request::Open` reads the current state. Opening the tool again in the same session preserves the count. `Request::Action` changes the count based on the action ID. Every request returns a `Snapshot` describing the current status and buttons.

| Request | `status` | `revision` | `Reset` |
| --- | --- | --- | --- |
| First open | `Count: 0` | 0 | Disabled |
| `increment` | `Count: 1` | 1 | Enabled |
| `reset` | `Count: 0` | 2 | Disabled |
| Test sends `reset` again | `Count: 0` | 2 | Disabled |

`Action.enabled` tells the host whether the button accepts clicks. The tool also handles duplicate requests and increments `Snapshot.revision` only when the count changes. A reset takes the count back to zero while advancing the revision. `export_plugin!(CounterTool, embedded)` exports the plugin entry points and function table using the same embedded metadata.

## Test the tool and inspect the library

Run these commands from the SDK root. The first two use the plugin manifest and share the SDK's `target` directory. The last command reads the Windows DLL without loading the plugin.

```powershell
cargo test --manifest-path examples/native_plugin/Cargo.toml --target-dir target --lib
cargo build --manifest-path examples/native_plugin/Cargo.toml --target-dir target --lib
cargo run --locked -p feathrise_plugin_api --features reader --bin feathrise-plugin-meta -- inspect target/debug/feathrise_example_author_plugin.dll --json
```

The two tests cover repeated resets and session isolation. On Windows x64, expect `id = "example.counter"`, `target_os = "windows"`, `target_arch = "x86_64"`, `abi_major = 2` and `runtime = null`. On Linux or macOS, inspect the corresponding `.so` or `.dylib` file. You still need to open the editor to verify that the tool loads.

## Try it in a practice project

1. Open a practice project and choose **Project → Plugin Manager**. Select the current project scope. Native code runs inside the editor process, so install only a trusted local build. Check the scope and ID first. Installing the same ID can update an existing plugin.
2. Install the library you built and check that it is enabled. Reopen the project if prompted, then open `计数示例`, the name embedded by the example.
3. Confirm that the status starts at `Count: 0` and Reset is disabled. Click `+1`, then `Reset`. The count should rise to 1 and return to 0. A fresh project session should start at 0.

If the tool is missing, check the manager's error details, architecture and ABI. A project copy with the same ID takes precedence over the global copy even if it is disabled or broken. See [Install an authoring plugin](./generated/author.md).
