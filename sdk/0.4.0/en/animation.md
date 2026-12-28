# Play animations and switch character states

Try two independent examples. The first makes the marker above a sensor bounce for half a second. The second controls a character with an editor-authored animation state machine and reads actual playback and transition diagnostics.

## Play a marker animation once

Run <a href="/examples/0.4/gate.rs" download>gate.rs</a> using [character controls](./character.md). Press `D` to enter the pad. The white cube rises from height 1.2 to 2.0 and returns to 1.2. It should stay there while the character remains inside.

<<< @/public/examples/0.4/gate.rs#animation

| Bevy API | Use in this example |
| --- | --- |
| `AnimationTargetId` and `AnimatedBy` | The curve and the target entity share an ID. `AnimatedBy` identifies the player entity controlling that curve |
| `AnimationClip::add_curve_to_target` | Add translation keys to `Transform::translation` at 0, 0.2 and 0.5 seconds |
| `AnimationGraph::from_clip` | Return a graph and a node index belonging to that graph. Put the graph handle and player on the same entity |
| `AnimationPlayer::start` | Restart on each entry. `play` preserves an active animation’s progress. Use `player.play(node).repeat()` for a loop |

Only the white marker moves. The sensor stays in place. Bevy treats a newly inserted resource as changed, so `entries.0 > 0` also prevents bouncing on startup.

## Request a walk on a bound character

[Create idle and walk states](../docs/0.4/animation.md) with a return condition. Bind the controller to a complete GLB placement in a scene and save it. Make these changes in the project that loads that scene.

1. Inside the SDK example workspace, add `feathrise_scene = { workspace = true }` under `[dependencies]`. Run `cargo check` once to update the tutorial clone’s package dependencies and use `--locked` after that. Outside this workspace, declare the `feathrise_scene` dependency matching your SDK explicitly.
2. Place <a href="/examples/0.4/controller_keys.rs" download>controller_keys.rs</a> beside the game plugin module. Declare `mod controller_keys;` and call `controller_keys::install(app);` in `Plugin::build`.
3. Replace `town`, `guide` and `walk` with your scene ID, placement ID and the base track’s state ID or unique display name. Use the keys in play mode. The empty `gate.rs` example has no bound character.

<<< @/public/examples/0.4/controller_keys.rs

## Compare requests with playback

| Key | Expected result |
| --- | --- |
| `J` | `ControllerInputs::set_next` requests walking. Repeating the same target preserves progress |
| `L` | Read `ControllerStatus` on a later frame. Inspect `ready`, each layer’s `state` and `progress`, `request_blocker` and `error` |
| `K` | `clear_next` releases the explicit target. The transition back to idle still requires its return condition |

If no controller matches, check the placement ID, binding file and model readiness. The example refuses ambiguous matches across repeated scene instances. If `ready` is true but the character stays put, inspect the blocker. Drive an SDK-managed character through [controller inputs](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/crates/feathrise_scene/src/character_animation/evaluate.rs) so the [runtime](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/crates/feathrise_scene/src/character_animation/runtime.rs) retains control of its player.
