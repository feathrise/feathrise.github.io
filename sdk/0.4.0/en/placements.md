# Read data from each chest

Place the same GLB by a bridge and in a forest. The first chest offers five coins. The second holds twenty but is locked. Use Rust to read each placement’s fields and log how many coins are available when its component is attached.

Prepare the [example project](./index.md), the matching editor and a GLB you can place in a scene. Rust creates the demo cube procedurally. Add a model in the scene to exercise placement components.

## Find the component registration

Open [examples/support/treasure_chest.rs](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/examples/support/treasure_chest.rs). The SDK `0.4.0` example already defines and registers the following type. Keep this code and register the component only once.

<<< @/api/generated/treasure_chest.rs

Both placements share the component type ID `example.TreasureChest`. Each has its own `root.id()`. Keep the type ID stable when moving Rust modules so existing scenes still resolve it. `icon.0` stores an asset-relative path and `opens_door.0` stores a placement ID in the same scene. Empty strings mean unbound fields.

## Read the newly attached component

Replace only the existing `report_chest` function in that file with <a href="/examples/0.4/report_chest.rs" download>report_chest.rs</a>. Keep the imports, type and `install` function.

<<< @/public/examples/0.4/report_chest.rs

1. `On<Add<TreasureChest>>` fires when the component is added. Query `event.entity` directly. Both components must be on that entity.
2. `root.is_active()` excludes retired placements awaiting cleanup. Use `root.id()` to find the object in the same scene. Resolve its Bevy `Entity` again when you reopen a project.
3. The example only calculates and logs `available`. Recreating a placement can attach the component again. Grant rewards on player interaction and persist the claimed state in your game to prevent duplicate payouts.

## Verify both placements in the editor

From the SDK root, run `cargo check --locked -p minimal_project` to check the types. Open `examples/minimal_project` in the editor, rebuild and start **Project 3D**. Wait for the project to connect.

1. Create or open a scene, then [place the same GLB twice](../docs/0.4/scene.md). Select just the first placement root in **Scene Tree**.
2. Under **Inspector → Custom Components**, add `example.TreasureChest`. Enter the values below and apply the fields. Repeat for the second placement.
3. Save and reopen the scene to verify the fields. Restart the project process with the saved scene loaded and check the attachment logs. Your scene generates the `id` values. Log order can vary.

| label | coins | locked | Expected part of the log |
| --- | --- | --- | --- |
| `bridge` | 5 | Off | `label=bridge coins=5 locked=false available=5` |
| `forest` | 20 | On | `label=forest coins=20 locked=true available=0` |

Unlock just `forest`, apply the fields, save and reload. It should now report `available=20`. The value for `bridge` should remain 5.

## Troubleshoot component data

- **The type is missing from the Inspector.** Check that `treasure_chest::install(app)` still runs in your plugin’s `build` method. Rebuild and restart the project to refresh the field schema.
- **Changing a field produced no log.** An `Add` observer does not run on every field edit. Verify the saved value after reopening, then let the project attach the component again.
- **The type is registered but data is missing.** Select the placement root and check that its type ID matches the saved scene. Migrate existing data when renaming a field or changing its type.

See [editor components](./generated/editor-components.md) for more field types. The [Rust API reference](./reference.md) links to the registration and placement implementations.
