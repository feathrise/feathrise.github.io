# Buildings, Courtyards, and Walls

## Make a Reusable Building

1. Select a GLB or GLTF model in **Files**, open **Buildings → Single Building** (单栋建筑), and click **New From Selected Model** (从所选模型新建). Check the name, category, and source in the central preset tab.
2. Set the footprint center, half-width, half-depth, foundation height, and allowed ground height difference. Mark the threshold, front door direction, and space to keep clear. To snap modules together, add connection points under **Module Connections** (模块连接) with a compatible type, position, and outward angle. Save the preset.
3. Return to the scene, select the preset, and click **Start Placement** (开始摆放). Rotate in 90° steps, choose grid spacing or enable connector snapping, then click a valid preview on the terrain. For a red preview, check slope, overlapping footprints, and door clearance. On horizontal height terrain, leveling the ground for a single building (单栋整平) also changes the terrain. One undo reverses both changes.
4. To move a placed building, use **Snap to Ground** to pick a new spot or click **Rotate Building 90°** in the Inspector to recheck its placement. Save the scene to record the instance.

## Assemble Courtyards and Lay Walls

- **Reuse a courtyard** — Under **Buildings → Courtyard** (院落组合), choose **Box Select Objects** (框选对象) and drag around the placements. Check the selection, enter a group name, and click **Save Selection as Courtyard Preset**. Choose the preset, click **Stamp Selected Courtyard** (盖印所选院落), check orientation, and place it on the terrain. Move, duplicate, or rotate an existing courtyard as a unit.
- **Lay a wall** — Under **Buildings → Wall Path** (沿线围墙), pick a wall segment and an optional gatehouse. If no modules are available, first create building presets in the wall (围墙) and gate (城门) categories. Modules need two aligned connectors of the same type facing opposite ways. Click **Start Drawing**, then pick the start, right-angle turns, and end. The length snaps to whole segments. Use **Place Gate** to reserve an entrance, then click **Place Walls**. If any segment fails validation, use **Remove Last Point** (撤回上一点) to reroute the preview. Undo reverses the whole placement. You can select individual segments afterward.

[↑ Contents](./index.md#feathrise-editor-user-guide)
