# Register editor components

Define editable data in your game plugin. The Inspector uses the schema and defaults supplied by the game. Your systems decide how to grant coins or unlock a door.

## Register a stable ID

Call the registration code from your plugin's `build` method.

@example:rust

The default `register_editor_component` uses the full Rust type path. Assign a stable ID with `register_editor_component_as` to retain scene data if the module or package moves.

## Check two instances

1. Open `examples/minimal_project` in Project 3D. Rebuild and restart after changing a registration so the editor sees the new schema.
2. Place the same GLB twice. Select the first placement root and add `example.TreasureChest` in the Inspector.
3. Set `coins` to 5 and apply the fields. Give the second placement 20 coins.
4. Save and reopen, then remove one component and try undo and redo. Verify the other placement and source model stay unchanged.

## Fields and runtime behavior

Scalars, single-line strings, named structs, vectors, sRGBA, data-free enums and lists are editable. A custom list element needs reflected defaults to add items to an empty list. Use `EditorAssetPath` for an asset-relative path and `EditorPlacementId` for a stable placement ID in the same scene. Exclude caches with `#[reflect(ignore)]`.

Initialize on `On<Add<TreasureChest>>` if needed. Check `root.is_active()` on `ScenePlacementInstance` to skip retired roots. Add active game systems to `ProjectGameplay`. Runtime changes stay in the game. Migrate existing data when changing field names or types.
