# Test variables and rules without a window

After editing a story condition, use Cargo to check which requests it generates, what happens on failure and whether restoring progress replays a completed shot. The tests read the game’s JSON directly and require no editor or Bevy window.

## Place two files

Prepare the SDK `0.4.0` tutorial clone and complete the first lockfile check in [Getting started](./index.md). These tests run independently of the keyboard system.

| File | Location relative to the SDK root |
| --- | --- |
| <a href="/examples/0.4/project_rules.json" download>project_rules.json</a> | `examples/minimal_project/assets/project_rules.json` |
| <a href="/examples/0.4/studio_rules.rs" download>studio_rules.rs</a> | `crates/feathrise_project_rules/tests/studio_rules.rs` |

Create the `tests` directory if needed. If you completed the [cinematic tutorial](./gameplay.md), reuse its rules file. `include_str!` resolves the path relative to the Rust source file and embeds the JSON in the test binary.

## Run three checks

Run this command from the SDK root.

```powershell
cargo test --locked -p feathrise_project_rules --test studio_rules
```

Expect `3 passed; 0 failed`. Each test creates a separate `ProjectVariables` instance, so execution order is irrelevant.

| Test | Failure it can catch |
| --- | --- |
| `play_replay_and_finish` | Replay before enabling, duplicate playback on an unchanged value, premature completion |
| `reject_invalid_values_and_keep_unconfirmed_requests` | Writing a number to a boolean or losing a failed request |
| `restore_a_choice_without_replaying_it` | Partial batch updates or repeating a completed cinematic on restore |

## Read the complete test

<<< @/public/examples/0.4/studio_rules.rs

The test imports its own crate, `feathrise_project_rules`. In the game, use the SDK re-export `feathrise_runtime::project_rules::{ProjectVariables, Value}`.

## Understand the test scope

- `take_requests` removes the pending requests for an action. Since there is no player here, the test drains requests and calls `event` to simulate completion. In a running game, leave `cinematic.play` to the player so it can start the shot.
- When the callback returns `false`, `handle_requests_with_instances` keeps the request for a retry. The test then drains the queue to confirm the request survived.
- `snapshot` and `restore` round-trip state in memory. These tests do not cover save files, rendered frames, subtitles or keyboard input. Follow the [cinematic tutorial](./gameplay.md) to check the interactive steps.

When changing variable names or the cinematic ID, update the assertions too. If the compiler cannot find the JSON, check both relative paths in the table. See the [Rust API reference](./reference.md) for more methods.
