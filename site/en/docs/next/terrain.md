# Terrain, Vegetation, and Water

In **Editor 3D**, create or select a terrain or water object, then choose a tool. Use **Select** on the left of the viewport to pick an object and **Edit** to paint. Check the target and mode in the tool's feedback area. Question marks open contextual help. Empty projects ship without art presets. Create your own in the relevant library.

**While terrain loads** — If the editor says the ground height is unavailable, it keeps your current selection. Even if you can see an object beneath the pointer, wait for the terrain above it to load, then click again to select an object or [set a placement point](./scene.md#place-snap-and-apply-transforms). In a scene without terrain, you can select GLB models directly.

## Sculpt Hills and Caves

1. Open the terrain group under **Mesh**. Choose **Height Terrain** for hills and roads or **Voxel Terrain** for multiple surfaces above one another. Set dimensions and orientation. Choose **Enter Coordinates** and click **Create at Coordinates**, or choose **Click in Viewport**, click **Start Placement**, and pick a spot. To adjust existing terrain, select it in the tree and edit its properties.
2. Select height terrain, open the **Sculpt** tab under **Sculpt** (塑形 → 雕刻), and switch the viewport to edit mode. Left-drag with **Raise** or **Lower**. **Smooth** reduces height differences. **Flatten** uses the height at the start of the stroke. Adjust radius and strength in the toolbar.
3. For a cave, try the 3D sculpting tools (preview). Both terrain types support local excavation, filling, smoothing, and leveling. Use a sphere for an opening, a box for a flat passage, or a cylinder for a shaft. Inspect thickness from the side. If needed, enable **Show Terrain Backfaces** in **Settings → General**.
4. To join two height terrains, keep both level and move two full edges of equal length within 2 m of each other. Select the terrain to move. Under **Inspector → Stitching**, click **Preview Full Edge (Within 2 m)**. The reference terrain stays put. Check the gold outline and click **Confirm Stitch** or **Cancel Preview**. You can detach the seam later with **Remove Stitch**.

**Dig a curved tunnel.** On height terrain, choose 3D excavation (三维挖掘), then spatial positioning and path mode (空间定位 → 路径). Choose **Place Brush** (放置笔刷), click the ground, and use the gizmo or XYZ fields to move the brush underground. Click **Add Node** (加入节点), move the brush, and add more points. Use at least two distinct nodes. Choose a polyline or smooth curve and a rectangular or round section. Check the full preview, then click **Execute Sculpt** (执行雕刻). For a straight tunnel, use line mode and set the start and end points. Saving or loading a path affects only the brush route. Execute the sculpt and save the scene to keep the terrain change.

## Paint Ground Materials and Puddles

Choose a global preset under **Sculpt → Surface** and click **New Layer** (新建层). In **Surface Authoring Layers** in the scene tree, select the layer and check which terrain owns it. Switch to edit mode, left-drag to paint a dirt path, and hold `Shift` while painting to erase. Lock layers you want to protect. Use the eye icon to hide a layer temporarily in the editor. Disable participation and save the scene to remove its contribution in the game as well.

- **Create a ground material** — Create a preset or click **Edit Preset** in the layer properties. Pick base color and normal textures, then set roughness, metallic, and normal strength. Under mapping and blending (映射与混合), set tile size and choose world XZ or triplanar projection. Check scale and seams on the slope sample and save the preset.
- **Add rain puddles** — Under **Sculpt → Puddles** (积水), paint where the ground should retain water. Hold `Shift` to erase under bridges and indoors. Switch tools and adjust the [weather](./environment.md#set-the-sky-time-and-weather) to inspect the result. For a permanent pond, use [still water](#paint-still-water-rivers-and-waterfalls).

## Plant Vegetation and Reuse Layers

1. Select height or voxel terrain. In **Vegetation → Global Preset Library**, choose a preset or click **New Herbaceous Preset** for grass. For trees, select a GLB in **Files** and click **New Model Preset**. Depending on the type, set spacing, random scale, LOD appearance, wind motion, ground alignment, and nearby collisions. Save the preset and return to the scene.
2. Click **Create Empty Layer From Preset**. Switch to viewport edit mode, left-drag to paint a tree line, and hold `Shift` while painting to erase. The empty layer needs a stroke before plants appear. Planting requires terrain. Ordinary GLBs and built-in cubes cannot serve as planting surfaces.
3. `Ctrl`-click to pick a layer. Click repeatedly or `Alt`-click to cycle through overlaps. Compare painted density, final output, and group conflicts to see whether low density comes from the stroke, group capacity, or priority. Species can coexist, share capacity, or give precedence to a higher-priority layer.
4. To paint across terrains, choose **Across Meshes · Painting Group**. Click **Create Group From Selected Preset** or bind an existing layer. Hidden and locked meshes are skipped. To change one member's preset independently, dissolve the group and keep the painted vegetation first.

**Grow grass from a ground layer.** Right-click a surface layer in the tree, choose **Fill Vegetation Layer** (填充植被层), and select a preset. The new layer starts with the surface weights as density, so the edges thin out naturally. You can then edit the two layers independently.

**Materials for mesh vegetation**  Under **Model Parts**, newly imported parts follow the material assigned to their source GLB primitive. To pin a material, select it and click **Use Selected**. To follow the source again, clear the material sub-asset path and save. Existing paths stay pinned even when they match the current source. If a path breaks, choose another material or clear the field. Transparency and double-sided settings remain independent.

**Change species and keep the painted area.** In the selected layer's properties, click **Change Preset**, pick a replacement, and click **Apply Change**. To change multiple layers, open **View Usage** (查看使用位置) in the global library, check editable layers in the current scene, and click **Batch Change Preset** (批量更换预设). Entries in other scenes let you jump to those layers.

## Paint Still Water, Rivers, and Waterfalls

![Adjusting a still water level in the Inspector with the bank and vegetation visible](/media/still-water-editing.webp)

- **Lakes and ponds** — Choose **Water → Still Water → New Still Water** (新建静水体). Enter a water level, or click **Sample Terrain Height** and then the terrain. In edit mode, left-drag to paint coverage. Hold `Shift` to erase. You can paint on the water plane even in an empty scene. If terrain hides the water, compare the level with the ground height. Sculpt the bed separately.
- **Surface appearance** — Create or edit a global still water preset. Set water color, opacity, large waves, fine normals, and shoreline falloff. Expand the live preview to check the waves, save, then click **Apply to Current Still Water**. Each water body stores its own level and coverage in the scene.
- **Rivers and rapids** — On the **River** page, click **New River**. Switch to edit mode. In top or perspective view, click empty space to place at least two points downstream. Dragging a point moves it horizontally. Select a point to adjust height, width, depth, and speed. Switch flow with **Normal / Rapids** (普通/急流).
- **Waterfalls** — Click **New Waterfall**. In edit mode, place at least two points from the crest down to the landing pool. Use **Cycle Source Connection** and **Cycle Target Connection** to pick the upstream and downstream bodies. Connections determine endpoint heights. Before saving, check that the two connections are valid and distinct and the end is lower than the start.

**What gets saved.** Global surface, vegetation, water, and building presets are shared across scenes in the project. For a variation, create or duplicate a preset and assign it to the intended layer or object. Deleting a scene layer or instance keeps its preset. If global deletion is blocked, check other scenes, unsaved drafts, undoable operations, and courtyard templates for references.

[↑ Contents](./index.md#feathrise-editor-user-guide)
