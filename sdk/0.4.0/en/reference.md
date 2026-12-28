# Rust API reference

These [public SDK 0.4.0 APIs](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/src/lib.rs) use Bevy `0.20.1`. Signatures omit the `self` parameter. Search by type name or see the call sites in [startup](./index.md), [cinematic input](./gameplay.md), [chest components](./placements.md) and [rule tests](./testing.md).

## Find an example by call site

| Call site | Starting point |
| --- | --- |
| After loading the project, before opening a window | [Scene checks](./scenes.md) validate an ID with `validate_saved_scene`. Observe the current scene at runtime with `active_scene()` |
| `FixedUpdate` in the game plugin | [Character controls](./character.md) set Avian's `LinearVelocity` with zero vertical speed |
| Physics messages in `Update` | [Collision detection](./collision.md) uses `MessageReader<CollisionStart>` to identify the player and sensor |
| After the counter changes | [Animation playback](./animation.md) uses `AnimationPlayer::start`. For a bound character, request a state with `ControllerInputs::set_next` |
| Visual and audio feedback | [UI binding](./ui.md) finds text by `gate.entries`. [One-shot audio](./audio.md) plays a tone or an OGG from your project |
| Save and load commands | [Save files](./saves.md) use `snapshot()` and `restore` to pass rule progress between processes |
| Editor tool session | [Native plugins](./plugins.md) implement `NativeTool::create` and `request` and return a `Snapshot` to the host |

## Load and start a project

### ProjectContext

Import from `feathrise_runtime`. See [context.rs](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/src/project/context.rs#L47).

| Call and return type | When to use it |
| --- | --- |
| `ProjectContext::load(manifest_dir: &Path, package: &str) -> Result<Self, String>` | For source projects, supply the directory containing the entry point’s `Cargo.toml` and the package name. Exported builds check for a marker beside the executable first |
| `project.asset_root() -> &Path` | Find the primary asset root used for the rules file and cinematic catalog |

At the project entry point, `env!("CARGO_PKG_NAME")` expands to the current package name. If the project identity check fails, verify the working directory, `package` and `cargo_manifest` in `feathrise.toml`. See [project configuration](../docs/0.4/config.md).

### run and prepare_project

Both entry points live in [project/app.rs](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/src/project/app.rs#L24). Choose one startup path per App.

- **Use editor-managed preview or run a standard project.** `feathrise_runtime::run(project: ProjectContext, project_plugin: impl Plugin) -> Result<(), String>` takes ownership of the context and installs the runtime and game plugin. See the [minimal project](./index.md).
- **Manage your own window.** First call `prepare_project(app: &mut App, project: &ProjectContext) -> Result<AssetPlugin, String>`. Pass the result to `DefaultPlugins.set(assets)` and install those plugins before adding `ProjectRuntimePlugin` and the game plugin. Otherwise asset sources or `AssetServer` may be unavailable. The [full host](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/examples/minimal_project_plugin/src/main.rs) also initializes the window and graphics environment.

### ProjectGameplay

`feathrise_runtime::project::embedded::ProjectGameplay` is a Bevy system set. Add active input, movement and AI to this set in `Update` or `FixedUpdate`. Standalone games keep it enabled. The embedded editor controls it according to the simulation state. [Scheduling source](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/src/project/embedded/mod.rs#L81)

```rust
// In the plugin's build method. See the cinematic example for controls.
app.add_systems(Update, controls.in_set(ProjectGameplay));
```

## Read and write variables

### ProjectVariables and Value

```rust
use feathrise_runtime::project_rules::{ProjectVariables, Value};
```

Game systems access the session through `vars: Res<ProjectVariables>`. At startup the SDK reads `project_rules.json` from the primary asset root. A missing file gives an empty configuration. Invalid content returns a startup error. [Installation](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/src/project/assets.rs) · [Resource methods](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/crates/feathrise_project_rules/src/resources.rs#L81)

| Method | Result and side effects |
| --- | --- |
| `ProjectVariables::from_json(text: &str) -> Result<Self, String>` | Parse declarations into an independent session for testing |
| `get(key: &str) -> Option<Value>` | Clone the current value in scope. A missing key yields `None`. A switch that is off yields `Some(Value::Bool(false))` |
| `validate_value(key: &str, value: &Value) -> Result<(), String>` | Validate without writing. Useful for checking forms before submission |
| `set(key: &str, value: Value) -> Result<bool, String>` | `Ok(true)` signals a change and `Ok(false)` an unchanged value. An undeclared key, wrong type or invalid choice returns `Err` |
| `set_batch(values: BTreeMap<String, Value>) -> Result<(), String>` | Validate all entries before writing any. Rules see the complete new set of values |

[Value](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/crates/feathrise_project_rules/src/types.rs#L15) supports `Bool(bool)`, `Number(f32)` and `Text(String)`. A named choice is a `Text` value from the declared `choices`. The following call requires a declared `studio_enabled` key.

```rust
let changed = vars.set("studio_enabled", Value::Bool(true))?;
```

Use `?` inside a function returning `Result<_, String>`. In a system returning unit, see how [controls handles both outcomes with match](./gameplay.md).

## Publish events and handle requests

### event and event_in_instance

- `event(event: &str, target: &str)` tells rules what happened. For example, `vars.event("guide.replay", "studio")` reports a replay input. Rules decide whether to request `cinematic.play`. The method returns unit. Playback completion is a separate event.
- `event_in_instance(event: &str, target: &str, instance: &str)` also accepts a stable scene instance path. Use it to preserve the origin when multiple copies of a subscene exist. Batch writes can carry that origin with `set_batch_in_instance(values, instance)`.

### take_requests and handle_requests_with_instances

| Method | When to use it |
| --- | --- |
| `take_requests(action: &str) -> Vec<String>` | Drain pending requests for the action and return their targets. To check for changes without draining, use `requests_revision()` |
| `take_requests_with_instances(action: &str) -> Vec<(String, Option<String>)>` | Drain the same requests with an optional instance path for each target |
| `handle_requests_with_instances(action, handler) -> usize` | Pass an `&str` action. The callback receives `(&str, Option<&str>)` for the target and instance. Return `true` to acknowledge or `false` to keep the item in place. The method returns the success count |

Give each action a designated consumer. The default player acknowledges `cinematic.play` after a successful finish and emits `cinematic.finished`. Draining requests early can prevent playback. New requests for the same action wait for the next pass. [Request implementation](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/crates/feathrise_project_rules/src/resources.rs#L321) · [Retry example](./testing.md)

## Save progress and detect changes

### ProjectVariablesSnapshot

`vars.snapshot() -> ProjectVariablesSnapshot` copies rule progress, including pending requests. `vars.restore(snapshot)` consumes the snapshot and restores progress using current declarations. Restoring values emits no change events. Pending requests in the snapshot still need handling. Your project handles file I/O. [Restore example](./testing.md) · [Snapshot implementation](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/crates/feathrise_project_rules/src/resources.rs#L416)

Cache the last `values_revision()` and refresh UI data when it changes. `requests_revision()` and `events_revision()` separately track requests and events. All three return `u64`. For work spanning frames, compare `session_revision() -> (u64, u64)` to avoid applying stale results. Its two counters track restores and active scene changes.

## Register and read placement components

### EditorComponentAppExt

Import `feathrise_runtime::EditorComponentAppExt` in the plugin. Component types must satisfy `Component + Reflect + GetTypeRegistration + TypePath + Default`. See [derives and registration](./placements.md) and the [registration implementation](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/src/project/editor_component.rs#L26).

- `app.register_editor_component_as::<T>(id: &str) -> &mut App` assigns a stable ID. Each type maps to one ID and vice versa. Conflicts trigger an assertion during registration.
- `app.register_editor_component::<T>() -> &mut App` uses the full Rust type path. Account for old paths in saved scenes when moving types.
- Import `EditorAssetPath(pub String)` and `EditorPlacementId(pub String)` from `feathrise_runtime`. They store an asset-relative path and a placement ID in the same scene, respectively. Your project resolves the references.

### ScenePlacementInstance

Import from `feathrise_runtime`. Use `Query<(&ScenePlacementInstance, &TreasureChest)>` to fetch the root and its gameplay data together. [Placement source](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/crates/feathrise_scene/src/shared/placement_data/components.rs#L154)

| Call | Use |
| --- | --- |
| `root.is_active() -> bool` | Process active roots and skip retired entities awaiting cleanup |
| `root.id() -> &str` | Identify this placement within its scene |
| `root.asset_path() -> &str` | Read the model asset path. Separate placements can use the same asset |
