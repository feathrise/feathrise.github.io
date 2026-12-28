# Use Feathrise SDK from Rust

For a hands-on example, start with [keyboard controls](./character.md). Install `gate.rs` once, then walk into the sensor to trigger an animation, update a counter and play a sound. Without a graphics environment, start with the rule tests or save exercise. These guides use [SDK tag 0.4.0](https://github.com/feathrise/feathrise_runtime/tree/0.4.0). For editor instructions, see the [companion manual](../docs/0.4/).

| Task | APIs used |
| --- | --- |
| [Check scenes at startup and observe transitions](./scenes.md) | `validate_saved_scene`, `active_scene`, `session_revision` |
| [Move a character with WASD](./character.md) | `FixedUpdate`, `LinearVelocity`, `ProjectGameplay` |
| [Count each entry into a sensor once](./collision.md) | `Sensor`, `CollisionEventsEnabled`, `CollisionStart` |
| [Play a bounce and request a walk on a bound character](./animation.md) | `AnimationPlayer`, `ControllerInputs`, `ControllerStatus` |
| [Update a counter and bind an editor layout](./ui.md) | `Text`, `ui_scene`, `UiBind("gate.entries")` |
| [Play a tone or use your own OGG file](./audio.md) | `Pitch`, `AudioPlayer`, `AssetServer` |
| [Play a cinematic and read its result](./gameplay.md) | `ProjectGameplay`, `ProjectVariables::set`, `event` |
| [Read different values from two chests](./placements.md) | `register_editor_component_as`, `ScenePlacementInstance` |
| [Test trigger rules without a window](./testing.md) | `from_json`, `take_requests`, request acknowledgement |
| [Save progress and load it in a new process](./saves.md) | `ProjectVariablesSnapshot`, `snapshot`, `restore` |
| [Add a resettable counter to the editor](./plugins.md) | `NativeTool`, `Request`, `Snapshot`, `export_plugin!` |
| [Look up a Rust API](./reference.md) | Imports, parameters, return values, errors and versioned source |

## Prepare a separate example project

Install Git and Rust/Cargo 1.97.1 or later. On Windows, install the MSVC build tools and Windows SDK. Opening a window also requires a working graphics driver. The commands use PowerShell. In these guides, **SDK root** means the new `feathrise-sdk-guide` directory.

```powershell
git clone --branch 0.4.0 https://github.com/feathrise/feathrise_runtime.git feathrise-sdk-guide
Set-Location feathrise-sdk-guide
cargo check -p minimal_project
git diff -- Cargo.lock
```

::: warning First build and Cargo.lock
On tag `0.4.0`, Cargo 1.99.1 reports that the lockfile needs an update if you start with `--locked`. The initial check above lets Cargo record the missing `async-channel` dependency of `feathrise_scene_core` in the **tutorial clone**. In our check this added one line and changed no package versions. If versions change, check the tag and local Cargo configuration. After adding a dependency in the character or animation guide, run the indicated `cargo check` once to update the lockfile before using `--locked` again.
:::

## Open a window

From the SDK root, enter the example directory. The program starts its search for `feathrise.toml` in the working directory.

```powershell
Set-Location examples/minimal_project
cargo run --locked
```

You should see a rotating cube above the ground. Press Space to pause or resume rotation and `Esc` to exit. For a rules-only exercise, skip the window and go to [headless tests](./testing.md).

## Find the gameplay entry point

Open [examples/minimal_project/src/main.rs](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/examples/minimal_project/src/main.rs). Here is the entire entry point.

<<< @/api/generated/main.rs

1. [demo::load](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/examples/support/mod.rs) passes the current directory and `env!("CARGO_PKG_NAME")` to `ProjectContext::load` and creates `MinimalProjectPlugin`.
2. `run` sets up Bevy and the project runtime, then installs your plugin. To register input, components or systems, edit `build` under `impl Plugin for MinimalProjectPlugin` in `examples/support/mod.rs`.
3. Both examples share the Rust code in `examples/support/`. Each has its own project descriptor, rules and scenes. This guide runs `minimal_project`. Changes to the other example’s `assets/` have no effect here.

## Further reading

| Task | Guide and source |
| --- | --- |
| Create your own App and window | [Entry points, fonts and screenshots](./generated/quickstart.md) · [Complete host](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/examples/minimal_project_plugin/src/main.rs) |
| Expose gameplay fields in the Inspector | [Custom components and field types](./generated/editor-components.md) |
| Advance a story using locations, variables and playback results | [Variables and triggers](./generated/project-rules.md) · [Cinematic files](./generated/cinematics.md) |
| Extend the editor | [Build a native plugin](./generated/native-plugins.md) · [Install an authoring plugin](./generated/author.md) |

## Example verification

On 2026-12-28 we checked the [pinned SDK 0.4.0 source](https://github.com/feathrise/feathrise_runtime/tree/b831cc3e1aae2ab135c68133fffba5f38199e383) on Windows x86-64 after preparing the lockfile as described above.

- The minimal project and its examples passed `cargo check --locked -p minimal_project --bin minimal_project --examples`, including the UI binding and audio substitutions.
- Three rule tests passed. Separate processes saved and restored a slot. The example rejected an overwrite, a mismatched project ID, an incompatible format version and malformed JSON.
- Two native plugin tests passed. The metadata reader identified ABI major version 2 in the built DLL.

These checks did not cover window interaction, speaker output or use of the installed plugin inside the editor.
