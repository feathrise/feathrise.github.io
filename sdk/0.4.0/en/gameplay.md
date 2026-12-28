# Trigger a cinematic from code

Press `G` to move the camera around the cube. When the subtitle reads “定格” (hold), press `Enter` to continue. After the shot ends, press `I` to check completion in the terminal.

Use the separate SDK `0.4.0` clone from [Getting started](./index.md). The example reuses [studio.cinematic.json](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/examples/minimal_project/assets/cinematics/studio.cinematic.json). You need no additional assets or Cargo dependencies.

## Declare variables and rules

Save <a href="/examples/0.4/project_rules.json" download>project_rules.json</a> as `examples/minimal_project/assets/project_rules.json`. The project’s `feathrise.toml` declares `asset_roots = ["assets"]`. If you adapt this to an existing project, merge these variables and rules with your own.

<<< @/public/examples/0.4/project_rules.json

| Rule | Trigger | Result |
| --- | --- | --- |
| `start_studio` | `studio_enabled` changes from `false` to `true` | Request playback of `minimal.studio` |
| `replay_studio` | `guide.replay` targets `studio` while the switch is on | Request another playback |
| `remember_studio` | `cinematic.finished` targets `minimal.studio` | Remember that playback completed in this session |

We chose `studio` as the target of the replay input. The string `minimal.studio` must match the `id` inside the cinematic file. Renaming the file leaves that ID unchanged.

## Handle input in Rust

Save <a href="/examples/0.4/gameplay.rs" download>gameplay.rs</a> as `examples/support/gameplay.rs`.

<<< @/public/examples/0.4/gameplay.rs

The SDK installs `ProjectVariables`. Its write methods take `&self`, so the system can use `Res<ProjectVariables>`. With `just_pressed`, holding the key toggles the switch only once. The `ProjectGameplay` set pauses active gameplay in the embedded editor’s edit mode.

Open [examples/support/mod.rs](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/examples/support/mod.rs). Add just the two lines marked `+`. Keep the existing systems.

```diff
 mod treasure_chest;
+mod gameplay;
```

Register the system in `build` under `impl Plugin for MinimalProjectPlugin`.

```diff
         treasure_chest::install(app);
+        gameplay::install(app);
```

## Run and check the result

Start at the SDK root. Restart the project process after editing the JSON.

```powershell
Set-Location examples/minimal_project
cargo run --locked
```

| Try these steps in order | Expected result |
| --- | --- |
| Press `I`, then `R` | Both values read `Some(Bool(false))`. The switch is off, so the rule blocks replay |
| Press `G` once | The terminal prints `studio_enabled=true changed=true` and the camera moves |
| Press `I` during “定格” | `enabled` is true and `watched` is still false. Playback has reached 1.5 seconds |
| Press `Enter`, wait for the end, then press `I` | `enabled=Some(Bool(true)) watched=Some(Bool(true))` |
| Press `R`, finish the replay, then press `G` and `R` | The first replay succeeds. With the switch off, `R` starts no new playback |

The sequence lasts three seconds plus time spent waiting for input. Space also toggles cube rotation and `Esc` exits this demo. Once set, `studio_watched` stays true across replays in this session. This example does not write a save file.

## Diagnose a missing cinematic

- **I prints None.** Check that you launched `minimal_project`, put the file in its primary asset root and spelled the keys correctly. Look for rule parsing errors at startup.
- **The value changed but the camera stayed still.** Check the target ID and `assets/cinematics/`. The SDK’s [cinematic player](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/src/app/cinematic_runtime/playback.rs) handles `cinematic.play`. Calling `take_requests("cinematic.play")` in your system can remove the request before the player sees it.
- **Playback never completes.** Check whether a subtitle is waiting for input. Run the [headless tests](./testing.md) to isolate the rules, then inspect playback logs.

To use your own camera sequence, [create a cinematic](../docs/0.4/cinematics.md) and change both playback targets and the completion event target to its ID. See also [variables and rules in the editor](../docs/0.4/rules.md), [cinematic format](./generated/cinematics.md) and [Rust API reference](./reference.md).
