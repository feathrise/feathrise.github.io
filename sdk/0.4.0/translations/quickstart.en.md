# Run the SDK examples

Follow the [setup guide](/en/api/) to check out tag `0.4.0` and verify `Cargo.lock` first. Then run `cargo run --locked` in either directory below. Both projects share a Cargo lockfile, build directory and demonstration plugin.

| Directory | Who creates the Bevy App? |
| --- | --- |
| `examples/minimal_project` | `feathrise_runtime::run` sets up the window and registers your project plugin. Use this for editor-managed project preview. |
| `examples/minimal_project_plugin` | The host calls `prepare_project`, configures the window and adds `ProjectRuntimePlugin`. The host controls presentation mode. |

Both examples display a rotating cube. Press Space to pause or resume, or Esc to quit. The sample creates a `PrimarySceneView` in an empty scene. When loading an existing scene, initialize its primary camera to avoid a second camera on the same window.

## Build features

The default features are `raytracing` and `default_font`. Ray tracing also requires suitable hardware and settings. The default font includes Chinese glyphs. Run one of these commands from an example directory.

```powershell
# Keep the font without ray tracing
cargo run --locked --no-default-features --features default_font
# Use the English labels and Bevy font
cargo run --locked --no-default-features
```

## Capture a frame

Choose a new PNG filename in an existing directory.

```powershell
cargo run --locked -- --capture "$env:TEMP/feathrise-minimal.png"
```

The sample warms up, reads back a frame from the window GPU target, writes the file and exits. It fails if readback takes longer than 45 seconds.
