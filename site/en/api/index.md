# Get started with Feathrise SDK

The editor and your game use the same SDK to load a scene. Try a small Bevy plugin before adding gameplay to an existing project.

## Run the example

Install Git and Rust/Cargo 1.97.1 or later. On Windows, prepare the MSVC build tools, Windows SDK and a working graphics driver.

```powershell
git clone --branch 0.4.0 https://github.com/feathrise/feathrise_runtime.git
Set-Location feathrise_runtime/examples/minimal_project
cargo run --locked
```

You should see a rotating cube above the ground. Press Space to pause or resume and `Esc` to exit. Cargo fetches the matching Bevy patches on the first build.

## Choose an entry point

| Task | Start here |
| --- | --- |
| Let the SDK set up Bevy | [Run the examples](./generated/quickstart.md) with `feathrise_runtime::run` |
| Manage your own App and window | Call `prepare_project` and add `ProjectRuntimePlugin` in `examples/minimal_project_plugin` |
| Edit game data in the Inspector | [Register custom components](./generated/editor-components.md) |
| React to locations, quests or variables | [Variables and triggers](./generated/project-rules.md) · [Cinematics](./generated/cinematics.md) |
| Extend the editor | [Build a native plugin](./generated/native-plugins.md) · [Install an authoring plugin](./generated/author.md) |

These guides cover [SDK 0.4.0](https://github.com/feathrise/feathrise_runtime/tree/0.4.0) and [editor 0.4.0-preview.1](/en/docs/0.4/). For other releases, check the project's Cargo manifest and lockfile.
