# Project variables and trigger rules

The optional `project_rules.json` in the main asset root defines variables, locations, rules and scene overrides. Use the Interact panel to edit it. Save and restart the project process to load changes.

## Example

The player crosses the east gate, then delivers a sword to the smith. The second rule requests the reforge quest only when the recipient changes from `none` to `smith` after the visit.

@example:json

## How rules run

The SDK observes the player marked `SceneRuntimeObserver`. A box boundary crossing emits `location.entered` or `location.exited`. The initial position after loading, respawning or changing scenes establishes a baseline.

- `when.changed` matches an actual change. Either `from` or `to` can be omitted.
- `when.event` matches a game event. Omit the target to accept any target for that event.
- All conditions must pass. Rules responding to one fact evaluate the same input state and execute in declaration order. Each rule can run once per external input.
- A scene rule with the same ID replaces a project rule in place. Scene-only rules follow it. The SDK validates every assignment before applying a rule.

## Integrate with gameplay

Use `Res<feathrise_runtime::project_rules::ProjectVariables>`. Once delivery succeeds, call `vars.set("sword_recipient", Value::Text("smith".into()))?`. Publish facts such as `vars.event("quest.completed", quest_id)` after game logic succeeds.

Use `handle_requests_with_instances` to acknowledge requests only after success. Failed requests remain pending for a later retry. Use `take_requests` when your own persistent queue takes responsibility for the requests.
