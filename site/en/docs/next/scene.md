# Viewport and Scene Organization

## Navigate and Inspect the View

In **Editor 3D**, right-drag in the central viewport to orbit, middle-drag to pan, and scroll to zoom. Click either end of an axis on the orientation gizmo to view the model from the front, back, sides, top, or bottom. Orthographic projection helps when aligning walls. If you lose sight of an object, select it and press `F` to frame it. `Home` frames the whole scene. Scenes and GLB tabs retain their own viewpoints and display settings.

| Top-right viewport mode | What to check |
| --- | --- |
| Wireframe | Inspect the topology. Turn off **X-Ray Wireframe** to reduce clutter from edges behind the surface. |
| Solid | Check the silhouette and surface relief without material detail. |
| Material Preview | Inspect texture seams and materials on the model. |
| Rendered | Check the scene lighting, sky, and reflections. |

Open **Scene Tree → Scene Settings → Scene Preview**. Switch between smooth and flat shading, overlay triangle edges, or display colliders. Flat shading leaves the model's normals intact. If a standalone GLB has no loaded colliders, check the instance in the scene. Change the selection color (选中颜色) in the viewport toolbar for better contrast.

![The lift in Solid mode with the scale gizmo](/media/scene-animation-solid.webp)

## Find and Organize Objects in the Tree

- **Locate** — With the scene active, press `Ctrl+F` to look up a name, asset path, or ID. Click a result or use the arrow keys and `Enter`. Enable **Follow Viewport Selection** to reveal parents automatically. Turn off **Compact View** to inspect meshes, primitives, and nodes outside the scene hierarchy. Double-click the name of a viewable object to frame it.
- **Select** — `Ctrl`-click placement rows to toggle items. `Shift`-click to select a visible range. Right-click the selection to show, hide, lock, unlock, or move the group to a folder. Right-click a branch to expand or collapse its subtree or collapse other branches.
- **Pick through overlaps** — Click the same spot repeatedly or `Alt`-click to cycle through overlapping items. You can also expand the list (重叠对象) at the top of the **Inspector** to choose a target. If the model reloads or you switch scenes while the list is open, click the target in the viewport again to refresh the list.
- **Copy groups** — Select visible, unlocked placements as whole objects. Transform the group with `W`, `E`, or `R`, or duplicate it with `Ctrl+D`. To reuse it elsewhere, press `Ctrl+C`, switch scenes, and press `Ctrl+V`. Move the pointer to preview the placement. Left-click to confirm or press `Esc` to cancel. One undo reverses the entire paste.
- **Group** — Right-click empty space to create a top-level folder. Drag whole placements or subfolders into it. Drag them onto **Main Scene · scene.glb** to return them to the root. Folders **inside** an external GLB belong to the model. Moving internal nodes changes the source file.

| Row control | Effect |
| --- | --- |
| Participation | Disabling a placement keeps its data. After saving, the runtime skips that placement. |
| Eye | Controls editor visibility. Right-click the eye to isolate an object or group. Use the main scene eye to show everything again. |
| Lock | Prevents accidental edits. You can still select and unlock the row in the tree. |

## Place, Snap, and Apply Transforms

In object mode, press `W`, `E`, or `R` to move, rotate, or scale. Choose **Transform** to show all three gizmos together. Drag an arrow to move along an axis, a square to move in a plane, a ring to rotate, or an axis cap to scale. Enter exact values under **Inspector → Transform**.

- **Line up columns** — Press `Y` to toggle snapping. Set the translation, rotation, and scale increments in **Settings → General → Transform Snapping** (变换吸附). Choose **Snap to Ground** (吸附地面), then click the new spot on the terrain. **Follow Terrain** keeps the ground offset. **Fixed Height** maintains world Y.
- **Bake scale into geometry** — Select an editable static mesh and choose scale under **Inspector → Transform → Apply**. The shape stays in place and scale returns to 1. You can also apply translation, rotation, or a combination. Applying a source node's local transform affects all instances. Animation, skinning, or morph targets can make this operation unavailable.

## Create Objects and Manage Scenes

To set dimensions before placement, choose a cube or plane under **Mesh**. Enter dimensions, color, and roughness. Planes use X and Z dimensions. Choose **Click in Viewport**, start placement (开始点放), then click the ground. Alternatively, choose **Enter Coordinates**, specify the center, and create the object (按坐标创建). In an empty scene, viewport placement rests the object on the Y=0 plane. `Shift+A` also opens the **Mesh** tools. Changes to creation settings affect the next object. Edit an existing object through the **Inspector**.

Use folders in **Scenes** to organize scenes. Before deleting a scene, resolve drafts and close its tab. Remove incoming subscene or portal references first. Check the name and ID in the confirmation dialog. **Move to Trash** keeps the private directory under `scenes/.trash/` in the asset root. **Delete Permanently** removes the scene's private files.

After confirmation, check the removal method and scene name in the status bar. While **Releasing scene resources** appears, the files stay in place. There is no need to click again. The same method and target stay visible during processing. Open **Details** to check the scene ID. The latest result may belong to an earlier operation.

Reopening the target or editing or saving the current scene while waiting cancels the deletion. Resolve any changes and close the target tab before confirming again. After deletion, the background refresh leaves the result visible. Check that the original scene tab is active before you continue editing.

Before deleting a placement, check its transform tracks on the timeline. If saving reports a link from an animation, a skeleton, or another scene, undo the deletion or resolve those links before saving. Deleting a placement also removes its own material keys. Temporarily detached objects stay in the file.

An older animation may still target a detached object. When the original hierarchy is unambiguous, saving retains it in a separate, non-default scene, usually named `Feathrise · Detached`. You may see this scene in Blender. Keep it so the animation can find its target. It adds no placements to the active map. If a node is missing or two animation paths conflict, keep the original file and recover the object from a known good version or correct the binding.

## Add a GLB to the Scene Tree

Right-click empty space or a top-level folder in **Scene Tree**, then click **Choose Existing GLB**. Select a model in the project and confirm. The editor adds the entire first scene in the file (`Scene0`) at that level of the tree. Select the instance and use the **Inspector** to adjust its position, rotation, and scale.

To reference another project scene, select it in **Scenes** on the left and click **Add as Subscene** in the **Inspector**.

**Use a single static primitive.** Suppose a GLB contains a gatehouse and a wall, and you want a [building preset](./buildings.md#make-a-reusable-building) for just the gatehouse. Open the model, turn off **Compact View** in **GLB Tree**, expand the mesh, and select the gatehouse primitive. Selecting the row only shows its properties. Click **Preview Selected** (预览所选) in the **Inspector**. The editor checks the mesh and loads its original material. Once the preview shows the gatehouse alone, open **Buildings → Single Building** and click **New From Selected Model**.

- While the primitive is loading or if its preview fails, you cannot place it or create a preset from it. The editor will not substitute the full scene. If you switch files, the source model reloads, or the preview becomes invalid, select and preview the primitive again in the current file.
- A skinned primitive needs its skeleton, so you cannot place it on its own. Select the `Scene0` row in **GLB Tree** and click **Preview Selected** to return to the full scene before placing the model.

Select an object node with a mesh in the tree to edit its transform. Select the mesh data row below it to inspect the primitive count and source path. Right-click the main scene or a complete external GLB root and choose **New** to add a cube at the GLB's local origin or a plane at the scene center. Objects created inside an external GLB are saved with the source model.

## Add a Custom Component to One Placement

Two chests can share a GLB and award different amounts of gold. Register the chest component in the project, rebuild it, and start **Project 3D**. Once connected, the editor can list the components and fields declared by the project.

1. In **Scene Tree**, select just the first chest's placement root. Under **Inspector → Custom Components**, add the chest component, enter `10` coins, and apply the fields.
2. Select the second chest, add the same component, enter `50`, and apply. Save the scene and reselect each chest to verify its values. Adding, removing, and applying fields all support undo.
3. Run the project and check the coin count for each chest. Asset fields store project paths. Object fields store placement IDs from the same scene. Project code loads assets, resolves the IDs, and handles the reward.

Switching to Editor 3D or disconnecting clears the field descriptions supplied by the project. Saved values stay in the scene. Rebuild and reconnect the project process after changing a Rust registration or field definition.

## Compare Render and Collision LOD

To change one setting on several mesh placements of the same type, select them in the scene tree with `Ctrl` or `Shift`. Check the editable, locked, and read-only counts in the **Inspector**. For example, choose **Render LOD → Keep Original** for two chests. Each chest keeps its own coin count, collision settings, and source model. Locked and read-only chests are skipped. Press `Ctrl+Z` once to restore each original setting or `Ctrl+Y` to redo the batch.

**Mixed** means the editable placements have different values. When all of them use **Custom** for the same LOD setting, you can enter a shared value for just one parameter. Leaving a field untouched, pressing `Esc`, or dragging a number back to its starting position preserves the differences.

In **Editor 3D**, select a mesh in object mode and open **Inspector → Render LOD → Preview LOD**. Move the camera to inspect the active level of detail (LOD), triangle edges, and triangle count. Hold the same viewpoint and click **Compare Original** to see how simplification changes the shape. You can set **Render LOD** and **Collision LOD** independently. To keep full collision detail while simplifying the visible mesh, set **Collision LOD** to **Keep Original**.

Set defaults under **Settings → General → Global Mesh LOD**. A placement can inherit them, keep the original mesh, or use custom values. Individual meshes inside an external model can also override height, collision, and both LOD settings. These overrides go into the source GLB, so check which references should change first.

## Reuse and Organize Source Models

Right-click empty space or an outer folder in the scene tree to create an empty GLB under the scene's `models/` directory. Use **Reveal GLB File** (定位 GLB 文件) on a placement to reveal its file in the browser. To edit it, right-click the whole placement or a mesh node and choose **Edit Source GLB** (编辑源 GLB). Save the current scene when prompted. Starting from a node selects it in the standalone tab.

Drag a mesh node to a folder in the same file to change its parent. Dropping it on the root or an internal folder of **another external GLB** moves the subtree, materials, embedded textures, and transferable animation channels to that file. Undo applies to both models. Saving the scene writes both files. If the move would require rebuilding a skeleton across files or break animation bindings, the editor explains why and keeps the node in place.

> **Check before deleting a model.** To remove one tree from a forest, use **Remove** (移除) on the external GLB root. The red **Delete** (删除) command also schedules the source file for deletion. Undo is available before saving. Once the reference checks pass and the scene saves successfully, the editor permanently deletes the source `.glb` from the project.

Turn off **Compact View**, right-click **Unassigned nodes** under the main scene, and choose **Clean Up Unreferenced Placement Nodes**. This clears obsolete placement records while preserving nodes used by animation or skinning and leaving external files intact. You can undo the cleanup. Save the scene to write the result.

## Reuse a Set as a Subscene

1. Open the parent scene, select another scene in **Scenes**, and click **Add as Subscene** in the **Inspector**. Wait for the reference check. Avoid direct or indirect links back to the parent.
2. Position the set and rotate it around Y in the parent. **Duplicate Reference** (复制引用) places another copy. **Remove Reference** (移除引用) removes only that instance. Save the parent to record the placements.
3. To change the contents, select a reference and choose **Edit Source Scene** (打开源场景编辑). World coordinates now include that reference's transform. Opening the source independently from **Scenes** uses its own coordinate frame. Saving source changes affects every reference. For a unique variant, duplicate the scene first and reference the duplicate.

## Duplicate a Scene

In **Scenes**, right-click a scene and choose **Duplicate as New Scene…**. Enter a name and confirm. Double-click the selected copy to open it. If the original has unsaved changes, choose **Save and Duplicate** or **Duplicate Saved Version**. The latter preserves the original draft.

The copy has its own scene ID and scene-specific data, including an independent copy of the animations in `scene.glb`. Shared assets such as external models, textures, and motion clips remain shared. To use the copy in a parent scene, open the parent, select the copy in **Scenes**, and click **Add as Subscene** in the **Inspector**.

## Keep data from other tools

Scene catalogs and manifests can include a UTF-8 byte order mark. When you save or duplicate a scene, unedited extension fields stay with the corresponding scene or object. Duplicate keys, unsupported versions, or extensions that cannot be matched safely block the write. Keep the original and check the reported file with the tool that created it before reopening the scene.

Opening a compatible older scene leaves its files unchanged. Review the scene and save it explicitly to write the upgrade. For an incompatible legacy map file, ask the project maintainer to convert and inspect a copy in a separate directory first.

[↑ Contents](./index.md#feathrise-editor-user-guide)
