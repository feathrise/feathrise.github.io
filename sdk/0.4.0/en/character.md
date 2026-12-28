# Move a character with the keyboard

Move an orange sphere with WASD and cross the teal pad. The sphere represents the player. On each entry a white marker bounces, a counter updates and a short confirmation tone plays. The entire exercise fits in one Rust file and requires no GLB, texture or sound files.

## Run the complete example

1. Prepare a separate SDK `0.4.0` clone with [Getting started](./index.md). Use `minimal_project` with its original empty scene catalog to avoid conflicts with an existing camera or physics objects.
2. Download <a href="/examples/0.4/gate.rs" download>gate.rs</a> to `examples/minimal_project/examples/gate.rs`. Create the inner `examples` directory if needed. The next four guides show sections of this same file. Save it once.
3. Add `avian3d = { workspace = true }` under the existing `[dependencies]` in `examples/minimal_project/Cargo.toml`. This uses Avian 0.8.0 and the matching patches from the SDK workspace. The SDK already installs the physics plugins.

Run these commands from the SDK root. The initial check lets Cargo add `avian3d` to the `minimal_project` dependencies in the tutorial lockfile. Use `--locked` for subsequent runs. A plain `cargo run --locked` opens the original cube demo.

```powershell
Set-Location examples/minimal_project
cargo check --example gate
cargo run --locked --example gate
```

Hold `D` to move right. Release it on the teal pad. The count should stay at 1 while stationary. Move right until completely clear, then press `A` to return. Expect 2. Close the window to exit. This exercise uses planar motion. The floor is a visual reference with no boundary walls.

## Organize systems in the game plugin

<<< @/public/examples/0.4/gate.rs#setup

[feathrise_runtime::run](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/src/project/app.rs) installs Bevy’s base plugins and Avian. The game spawns entities in `Startup`, writes velocity in `FixedUpdate` and reads contact messages in `Update`. With `chain()` the counter updates before animation, UI and sound read the result. `ProjectGameplay` respects the simulation switch in an embedded editor.

## Move the player using velocity

<<< @/public/examples/0.4/gate.rs#character

| API | Role in the example |
| --- | --- |
| `SceneRuntimeObserver` | Marks the player as the SDK’s location observer. Reuse the existing observer in a game that has one |
| `Single<&mut LinearVelocity, With<Player>>` | Requires exactly one matching player. Zero or multiple matches cannot supply a unique value |
| `ButtonInput<KeyCode>::pressed` | Stays true while held. Opposite directions cancel when pressed together |
| `normalize_or_zero()` | Keeps diagonal speed at three world units per second and returns zero when all keys are released |

The ball uses a dynamic body with `GravityScale(0.0)`. The physics engine integrates velocity over time. Multiplying by frame time again makes movement too slow. The exercise leaves stairs, slopes and jumping to a full character controller.

## Use your own character

Keep the body, collider and observer on the player root. Attach a [character model](../docs/0.4/character.md) as a visual child and adjust its foot position relative to that root. The root still controls movement. Continue with [sensors](./collision.md), [animation](./animation.md), [the counter UI](./ui.md) and [audio](./audio.md).
