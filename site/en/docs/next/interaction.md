# Interaction, Collision, and Regions

Open **Interact** in the top bar. Portal, Invisible Wall, Animation Triggers, Location Regions, Project Variables, and Trigger Rules switch tools on the right while the scene or document stays in the center. Collision management (碰撞管理) opens a separate project tab. The [sidebar example](/media/interaction-tool-directory.webp) predates the collision management button.

## Connect Scenes with Portals

1. Open the departure scene. **Single-click** the destination in **Scenes** on the left to highlight it. The central viewport should still show the departure scene.
2. Under **Interact → Portal**, select the default ground-level origin (默认落点 · 原点贴地) or an existing portal from the destination list. Once the connection details are ready, switch the viewport to edit mode and click the ground in the departure scene to place the source.
3. Select an existing source in the current scene's list to rename it and apply the name, or to delete it. Save the departure scene. Choosing a destination affects the next new portal. For a round trip, open the other scene and create a return portal separately. Test both directions in the project.

## Block Passage with Invisible Walls

Under **Interact → Invisible Wall**, create a wall (新建空气墙), or right-click the main scene and choose **New → Invisible Wall**. A pending row in the tree means drawing is still in progress. Click the ground at the start, corners, and end. After at least two points, click **Finish Wall** (完成空气墙). Press `Esc` to cancel.

Select the wall to set bottom and top heights. Toggle collision and guide visibility independently. Closing an internal polyline joins the ends and leaves the interior walkable. Move the whole wall with object gizmos. For a sloping edge, press `Tab` to [edit mesh elements](./modeling.md#select-and-transform-vertices-edges-and-faces), move the upper vertices, and return to object mode. With collision enabled, the saved wall blocks passage from both sides.

## Configure Collision Layers and Pairs

1. Open **Interact → Collision Management** (碰撞管理) or manage the project layers from an object's collision layer menu. Create or find a layer in the split view. In the matrix (关系矩阵), find the cell where two layers meet. Same-layer pairs are on the diagonal. Use `Shift` plus the wheel to scroll horizontally.
2. Choose **Block** (阻挡) for physical contact, such as a character meeting a wall. **Sense** (感应) allows passage and reports the start and end of overlap. **Ignore** (忽略) skips both contact and sensing. To turn an overlap into gameplay such as opening a door, handle the event in the project or use an animation trigger below.
3. Enable collision and choose a layer when creating a cube or plane. For an existing object, use **Inspector → Collision**. Temporarily disabling collision keeps the layer choice. Before deleting a layer, check references in the current scene or all scenes.

A parametric cube uses a box collider. Planes, converted editable meshes, and regular GLB models use triangle meshes. Turn on collision display in **Scene Preview**. Save the scene before testing collision changes on a regular GLB placement.

**Project layers and relationships save automatically to `assets/config/project.collision_layers.json`.** A placement's layer assignment belongs to scene undo history and takes effect in the saved scene.

## Draw an Animation Trigger

Try the [lift](./timeline.md#animate-scene-objects). In **Interact → Animation Triggers**, select the main scene clip. Click **Draw Region** (绘制新区域) first, then set the base elevation, height, and entry and exit actions. Click two opposite corners of the base in the viewport. Changing parameters without starting a new region edits the selected one.

By default, entry plays forward and exit plays in reverse. Either action can do nothing, play forward or backward, pause, or stop. Choose **Adjust Region** (调整区域). Drag the center to move the region or the middle of a side to change its width or depth. Use the previous and next region controls to switch between regions on one clip. Save the scene. In project preview, move the empty project's free camera or a designated character in and out of the outlined region and check the feedback. If multiple observers are inside, exit fires when the last one leaves.

For dialogue, quests, or a cinematic at a location, use [location regions and trigger rules](./rules.md#trigger-a-rule-when-the-player-enters-a-location).

[↑ Contents](./index.md#feathrise-editor-user-guide)
