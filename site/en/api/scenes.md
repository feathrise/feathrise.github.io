# Manage scenes and check startup

Check the startup selection before shipping a map, then watch the active scene as a player uses a portal. The first exercise reads project files from a command line. The second runs in a game plugin. You can use them independently.

## Validate startup or a specific scene

Prepare SDK `0.4.0` with [Getting started](./index.md). Save <a href="/examples/0.4/scene_check.rs" download>scene_check.rs</a> as `examples/minimal_project/examples/scene_check.rs`. Create the inner `examples` directory if needed. This separate Cargo example uses the project package name and leaves the game’s `main.rs` intact.

<<< @/public/examples/0.4/scene_check.rs

Start at the SDK root. Replace `town` on the last line with an ID from `scenes[].id` in `assets/scenes/catalog.scene_catalog.json`. Display names and file paths will fail the lookup.

```powershell
Set-Location examples/minimal_project
cargo check --locked --example scene_check
cargo run --locked --example scene_check
cargo run --locked --example scene_check -- town
```

| Input | Expected result |
| --- | --- |
| Fresh empty example, no ID | `Startup OK (an empty catalog is valid)` |
| Empty example with `town` | Expect an error because the catalog has no such scene |
| Registered ID with a valid manifest | `Scene OK` followed by the ID |

`validate_saved_startup_with_check` reads the optional `startup.scene.json` at the project root. With no selection, it picks the first published scene in catalog order. An empty catalog with no selection is valid. A nonempty catalog with no eligible fallback produces an error. `validate_saved_scene` checks the requested ID, catalog entry, manifest identity, structure and world bounds. An existing startup file must also be valid when you specify an ID.

These synchronous checks belong before startup or in a worker. A host can call `validate_saved_scene_with_check` and return `Err` from the callback when cancelled. Passing the [startup checks](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/src/project/startup.rs) still leaves model loading and collision to verify in the game.

## Observe the running scene

Save <a href="/examples/0.4/scene_scope.rs" download>scene_scope.rs</a> next to the game plugin module. For the SDK example, use `examples/support/scene_scope.rs`. Add `mod scene_scope;` at file scope in `examples/support/mod.rs` and `scene_scope::install(app);` inside `MinimalProjectPlugin::build`. Rebuild the project.

<<< @/public/examples/0.4/scene_scope.rs

The [runtime](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/src/app/game_plugins/project_locations.rs) updates `ProjectVariables` when a scene becomes active. `active_scene()` may return `None` in an empty project or during a transition. `session_revision()` tracks restores and scene changes. The system reads the name on its first run and when those counters change. Its `Local` value belongs to this system alone.

## Verify a scene change

In a game with maps, [connect two scenes with portals](../docs/0.4/interaction.md) and save both. Walk through the portal and return. For IDs `town` and `forest`, expect `Some("town")`, `Some("forest")` and `Some("town")` in order. You may also see `None` during a transition.

Use portals to trigger travel. Calling `set_active_scene` alone only changes the rules scope. The empty example covers validation and the empty scope. Testing travel needs saved scenes and a movable character.
