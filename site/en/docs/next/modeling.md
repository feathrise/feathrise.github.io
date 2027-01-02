# Modeling, UVs, and Materials

## Edit and Save Meshes

To move just one instance, select the whole placement and look for **This Placement Only** in the **Inspector**. Moving one tree changes its position. Reshaping its trunk at the source node changes every tree that references that node. **Source GLB**, **Current Scene**, and **World** change the coordinate system used for transform values. They leave the scope of the edit unchanged.

| Where you start | What to select | Undo and save behavior |
| --- | --- | --- |
| A built-in mesh in the main scene | Select a cube, plane, or other built-in object. | The scene owns the history. Saving the scene writes the mesh to its `scene.glb`. |
| An external GLB placed in a scene | Expand the placement and select its source mesh node, or pick the mesh in the viewport. | Edits use the scene's undo history. During a drag, only the current instance shows the preview. Once you confirm, other instances of that source node in the scene update progressively. Saving the scene writes the source GLB. Other scenes pick up the change the next time they load it. |
| A GLB opened in its own tab | Open the model in **Files** and select a mesh in **GLB Tree** or the viewport. | Undo and save in the file tab. Saving writes to that GLB. |

A built-in cube or plane becomes an embedded scene mesh when you first confirm a change to its geometry, UVs, material, or texture. Undo that edit to restore the creation parameters. Selecting, inspecting, sampling a color, or canceling an operation preserves the parameters.

Choose a tool for the object you want to change. Use [terrain sculpting](./terrain.md#sculpt-hills-and-caves) for land and [skin and skeleton tools](./character.md#build-a-skeleton-and-fix-skin-weights) for character deformation. Entering ordinary mesh modeling pauses animation and shows the rest pose. Existing clip drafts are kept.

### Copy Models to Another GLB

To add a sword and its scabbard to a character, open the weapons and the character in separate tabs from **Files**. You can also create and open a blank GLB from **New**.

1. In the weapons tab, select the sword in **GLB Tree**. Hold `Ctrl` and select the scabbard. Selecting a parent includes its children.
2. Click **Copy Models**, switch to the destination tab, and click **Paste Models**. You can also right-click a node to copy and the destination file root to paste, or drag the selected nodes onto the destination tab. After hovering to switch tabs, you can also release over the file root or its model viewport. With the pointer over a content row or the controls, use `Ctrl+C` and `Ctrl+V`.
3. Inspect the models and clips in the destination tab. **Undo** removes the whole group and **Redo** restores it. Save the destination GLB to use it independently.

`Shift` selects a range of visible rows. If a group or primitive has no resource ID of its own, select the containing node before copying.

**Copy Models** captures the version you see, so you can close the source tab afterward. Keep the source open during a drag. Press `Esc` to cancel. The copy preserves hierarchy, transforms, and complete transferable clips. Models copied together keep shared meshes, materials, and textures. If a skin, an animated parent outside the selection, or a missing dependency prevents the copy, the destination stays unchanged. Follow the message to adjust the selection and try again.

Copying between file tabs leaves the source intact. Dragging a mesh between referenced GLBs in the scene tree still moves it. Both files share that undo and save operation.

### Select and Transform Vertices, Edges, and Faces

1. Select a mesh and press `Tab` or click **Mesh Edit**. Press `1` for vertices, `2` for edges, or `3` for faces. Click a visible element to select it. Hold `Shift` to add or remove elements, press `A` to select all, or press `B` and left-drag a selection box.
2. Drag a gizmo and release inside the viewport to confirm. With the keyboard, press `G` to move, `R` to rotate multiple vertices, edges, or faces, or `S` to scale edges or faces. Press `X`, `Y`, or `Z` to constrain the transform to a world axis. Left-click or press `Enter` to confirm a keyboard transform. Press `Esc` or right-click to cancel.
3. To extrude, select a face or a connected patch of faces, press `E`, adjust the distance, and confirm. The selection needs an outer boundary. Try selecting just the top face of the cube.
4. **Confirmed changes stay in the draft.** Press `Tab` or click **Object Mode** to leave mesh editing with those changes intact. Click **Save** in the top bar or press `Ctrl+S` to write the file. If the file changed on disk, Feathrise blocks the overwrite so you can review the external version.

### Cut, Bevel, and Fill Faces

Pick a tool under **More**. Check the preview and the back of the model. Press `Enter` to confirm or `Esc` to cancel. For practice, make a recessed door panel from a new cube. Select the front face, press `I` to inset, confirm the width, then press `E` to extrude inward.

| Task | Selection and tool |
| --- | --- |
| Create an inner border | In face mode, select one flat convex face and press `I` for **Inset Face**. The inner face stays selected for extrusion. |
| Soften a corner | Select a convex edge and press `Ctrl+B` for **Bevel**. Start with one edge of a cube. The single-segment bevel requires three edges at each endpoint. Selected edges cannot share endpoints. |
| Add a loop | Select an edge, press `Ctrl+R` for **Loop Cut**, and move horizontally to position the cut. The loop ends at open boundaries. Check the path near n-gons and branches. |
| Slice across a model | Press `K` and drag a cut line. The cutting plane passes through the entire active mesh and keeps both sides. Check the back even for a short line on the front. |
| Close a hole | Select a closed boundary without branches and choose **Fill Faces**. To connect two openings, use **Bridge Edge Loops**. |
| Refine triangles | **Subdivide** inserts cuts along selected edges. **Retopologize** adds and reconnects vertices inside selected faces while keeping boundaries and seams. To change a diagonal, select the shared edge of two coplanar triangles and choose **Flip Edge** (翻转共边). |
| Build a symmetric part | With half a model, select faces and use **Mirror Copy X**. If both sides already have corresponding vertices, enable **X Symmetry**. The mirror plane is local X=0. |

Press `O` for proportional editing. Nearby vertices connected by mesh edges follow your selection. Adjust the radius with the minus and plus controls and choose smooth or linear falloff. If a sculpt brush misses all vertices, subdivide first or enlarge the brush.

**Subdivision Surface** changes the shape of the entire mesh. **Shade Smooth** changes normals while keeping vertex positions. Use [modifiers](#keep-the-base-mesh-editable) to alternate between original control points and a subdivided result.

### Precise Transforms, Origins, and Snapping

Click **Precision** on the mesh toolbar. Select vertices, edges, or faces, choose an operation, and enter values along the world X, Y, and Z axes. Each confirmed change is one undo step.

| Goal | Steps |
|---|---|
| Raise a top face by 20 cm | Choose **Move (m)**, enter `0, 0.2, 0`, and click **Apply Transform**. Each click repeats the move. |
| Place the selection center at a specific point | In **Position (m)**, click **Use Selection**, edit the relevant axes, and click **Move to Position**. Each distinct vertex counts once toward the center. |
| Rotate a door around a hinge | Select a hinge vertex. In **Position (m)** click **Use Selection** and choose **Custom Pivot**. Select the door panel, enter a Y angle in **Rotate (°)** and apply. Multi-axis rotation runs in world X, Y, Z order. |
| Make a selection 50% wider along X | In **Scale (×)** enter `1.5, 1, 1` and apply. All factors must be positive. **Reset Values** resets only the current operation's inputs. |

**Temporary pivot and object origin**　Choose **Selection Center**, **Object Origin**, **World Origin**, or **Custom Pivot** for rotation and scaling. To keep a door's origin on its hinge, select the hinge edge and click **Origin to Selection**. You can also enter a point in **Position (m)** and click **Origin to Position**. The mesh stays in place. Click **Use Origin** to check the result. Use a fixed-height static mesh, apply or remove modifiers first, and move children out of a main-scene mesh. If transform animation, skinning, or morph targets prevent safe compensation, the draft stays intact.

**Align to geometry**　Under **More**, choose **Snap to Vertex**, **Snap to Edge**, or **Snap to Face**, then move the selection. A green diamond marks the target on the current mesh. Axis and plane constraints still apply. To fit one corner to an edge, select that vertex and use **Selection Center**. Geometry affected by the move is excluded. If no target is in range, the usual step settings apply. Click the active option again to turn snapping off. Typed precision values remain exact.

### Join, Separate, and Boolean Operations

**Separate a new object.** Press `3` for Face mode, select some faces, and choose **More → Separate Faces**. Leave at least one face on the original mesh. The new object stays aligned with the original and keeps the selected faces' materials and UVs. A new scene placement gets its own ID without copying custom components. Press `Tab` to move it independently in Object mode.

**Use a second mesh as a tool.** To cut a recess in a large cube, start with a smaller cube.

1. Move the small cube so it partly overlaps the large one. Edit the small cube and choose **More → Mark as B**.
2. Press `Tab` to leave Edit mode. Select the large cube and press `Tab` again. This is now mesh A.
3. Choose **More → Difference A−B**. A keeps the result and the operation removes B. Undo once to restore both objects.

| Command on A | Result |
| --- | --- |
| Join B | Combine both sets of faces and materials in A. Internal faces remain where the meshes overlap. |
| Union | Keep the outer boundary of the combined solids and discard internal faces. |
| Difference A−B | Cut B out of A. The cut surfaces use B's materials. |
| Intersect | Keep the volume shared by both solids. |

Choose two embedded objects in the main scene, two source nodes under one external GLB placement, or two nodes in the same scene of one GLB tab. **Editing a referenced GLB affects other instances of the source model.** Use **Clear B** to discard a mark. Mark B again after changing the document.

These commands work with static meshes. Apply or remove modifiers first. The editor blocks operations that would invalidate skinning, morph targets, or animation bindings. In the main scene, custom components or animation tracks on B also prevent its removal. Boolean operations require closed solids. Use **Check Mesh** to locate open boundaries, nonmanifold edges, and inconsistent winding. Resolve self-intersections before retrying. An empty result leaves the meshes intact. Press `Esc` to cancel a calculation in progress.

## Character Modeling Tools

Select a mesh in a scene or GLB tab, press `Tab`, and click **More**. The tools below share the current mesh's undo history.

### Edit Edge Loops and Topology

In **Edge 2** mode, select an edge. Click **Edge Loop** to follow connected edges or **Edge Ring** to select opposite edges across a strip of quads. To adjust a waistline, select the loop around the waist, click **Edge Slide**, and move the pointer left or right. Hold `Ctrl` to snap in 10% steps, or use the 1% and 10% buttons. At a pole, branch, or open boundary, check that the selected edges have neighboring faces on both sides.

- **Bridge openings.** To bridge two openings on a sleeve, hold `Shift` and select one edge on each opening. Choose **Edge Loop → More → Bridge Edge Loops**. The loops can have different vertex counts.
- **Merge nearby vertices.** Switch to **Vertex 1**, select vertices, and click **Merge by Distance**. Move the pointer horizontally to adjust the distance in world units, or use the buttons for 0.1 mm or 1 mm steps. Using a step button locks the value. Click **Use Pointer** to resume mouse control.
- **Join triangles.** In **Face 3**, select adjacent triangles and choose **More → Topology → Tris to Quads**. Adjust the maximum angle between faces, initially 15°, to preview the pairing. The tool skips attribute seams, material boundaries, and hard edges. Rendering keeps the original triangulation.

Press `Enter` to accept a geometry preview or `Esc` to cancel. Selection and inspection leave the file unchanged.

### Sculpt a Surface

Open **More → Sculpt** and choose **Raise**, **Lower**, **Smooth**, **Flatten**, or **Grab**. Hold `Ctrl` when starting a stroke to swap Raise and Lower. Hold `Shift` to smooth temporarily. To limit the brush, first select vertices, edges, or faces and turn on **Selection Only**. With **X Symmetry** enabled, the opposite side also changes. Press `Esc` to cancel the stroke or click **Exit Sculpt** to return to selection.

### Keep the Base Mesh Editable

Open **More** and adjust the controls under **Modifiers**. Each update starts from the base mesh. Enable individual steps or combine them in the following order.

| Modifier | Controls and effect |
| --- | --- |
| Mirror X | Complete a half model across its local X = 0 plane. For a complete symmetrical model, use **X Symmetry** to edit both sides together. |
| Solidify | Adjust thickness in steps of 1 or 10 mm. Adds an inner surface and fills open boundaries with side walls. Set thickness to zero to disable it. |
| Bevel | Adjust width in mm and use **Seg − / +** to change the segment count, initially 3. This rounds noncoplanar creases across the mesh. For a single segment on selected edges, use `Ctrl+B`. |
| Subdivision | Use **Subdiv − / +** to set the number of subdivision levels. |
| Array | Count includes the original. Reduce it to 1 to disable the array. **Axis** cycles through local X, Y, and Z. **Spacing − / +** changes the offset in 0.1 m steps, starting at 2 m. Negative spacing reverses direction. All copies belong to one mesh. |

For a thin panel with rounded edges, start with a plane, add 10 mm of thickness, then add a 1 mm bevel and adjust its segments. A flat plane needs thickness before it has creases to bevel. Excessive bevel widths and corners with both concave and convex folds leave the last valid result intact.

Click **Edit Base** to adjust the original control vertices, UVs, or materials, then **Show Result**. Games and standard GLB viewers load the shape visible when you save. **To deliver the evaluated shape, show the result before saving.** You can still adjust modifier settings after reopening.

**Remove** restores the base mesh. **Apply** turns the result into editable geometry. You can undo either operation. If an external tool invalidates the modifier settings, choose **Keep Result** to clear those settings and retain the current geometry.

### Check Topology and Normals

Click **Check Mesh** and select a result category to locate the affected vertices, edges, or faces. Open collars and cuffs also appear as open boundaries. On a native GLB, **Recalculate Normals** makes adjacent face winding consistent and orients closed surfaces outward. To reverse individual faces, select them in **Face 3** and click **Flip Normals**. Geometry changes invalidate the results, so run the check again after repairs.

## Edit UV Islands and Seams

Select a mesh in a scene or GLB tab, press `Tab`, and click **UV & Materials**. Feathrise switches to face mode and opens the corresponding panel on the right. Click **UV Editor** to see the first set of texture coordinates (UV0) in the central canvas. If the mesh has no UVs, select faces in the 3D viewport and click **Unwrap UV** first.

1. Choose **Island**, **Face**, or **Edge** at the top. Click or drag a box to select. Hold `Shift` to add or remove elements. Press `A` to select all elements of that type. Selecting an island also selects its faces in 3D.
2. In edge mode, select edges and click **Mark Seam**. Selected edges appear cyan and seams appear red. In island or face mode, you can mark the perimeter of the selected faces instead. **Clear Seam** removes the mark. Split texture coordinates stay separate until the next unwrap.
3. Select the faces to unwrap and click **Unwrap by Seams**. A closed surface needs enough cuts to lie flat. Use **Check UV** to locate overlapping or stretched areas.
4. Select an island, click **Move** or press `G`, then drag and release to confirm. Press `Esc` to cancel. **Pack Islands** fits the selection proportionally into the unit square and leaves unselected areas in place. Press `A` in island mode before packing to include every island.

Use the wheel to zoom, middle-drag to pan, and **Fit** to frame the UVs. Click **Back to 3D** to return to the mesh. Seams are saved with the model and remain editable when you [open it in Blender](#edit-a-mesh-in-blender) through Feathrise.

Use the U and V controls to nudge a selection or the rotation and scale buttons to adjust it. Automatic packing uses only the selection and reserves no space for unselected islands. Check overlaps again after packing.

### Check UVs

**Check UV** inspects the entire mesh. Red indicates overlap, orange indicates stretching, and purple dots or lines indicate degenerate UVs. Faces missing UV0 are counted separately. Click **Overlap**, **Stretch**, **Flat UV**, or **No UV** to select the corresponding faces in 3D. Checking and selecting leave the file unchanged. You can keep intentional overlaps for mirrored textures. Separate areas you want to paint independently.

## Materials and Texture Painting

In the 3D viewport, open **UV & Materials** and select faces. Switch to the **Inspector** to confirm which file you are editing, then return to **UV & Materials** to continue.

### Assign and Clean Up Materials

- **Solid color.** Choose a swatch or open **Custom color** and enter integer RGB values from 0 to 255. Click **New & Assign**. To reuse a material, select it and click **Assign to Faces**.
- **Image.** [Unwrap the selected faces](#edit-uv-islands-and-seams), click **Image Material**, and pick a PNG or JPEG from the project. Feathrise embeds the image in the GLB as a base color texture.
- **Cleanup.** In **Scene Tree** or **GLB Tree**, right-click the **Material** group under the target file and choose **Clean Up Unused Materials**. This removes unreferenced materials from that GLB and keeps textures, images, and the object folder hierarchy. You can undo the cleanup. For an external source file, all instances share the result. If the editor cannot tell whether an extension references a material, it stops cleanup and leaves the data intact.

### Replace a Material Slot

To change the material on a whole piece of clothing, select an object with a mesh in **GLB Tree**. Find the primitive under **Inspector → Replace Material Slot** (替换材质槽). Drag a material from that file's **Materials** group onto the slot. Check the viewport and save. The change affects only that slot on the target object. Saving also includes animation drafts in the same file.

To apply a tile material to an inn roof, open the inn and the material library in separate GLB tabs in the same project.

1. In the inn's **GLB Tree**, select the object that contains the roof. Open **Inspector → Replace Material Slot** and select the roof's primitive slot. You can import a material even if every slot shows **Default material**.
2. Switch to the library tab and expand **Materials** in **GLB Tree**. If the group is hidden, turn off **Compact View**.
3. Drag the tile material over the inn tab and hold until the editor switches tabs. Continue dragging to the roof slot. When you see **Release to copy the material and textures to this primitive**, release the mouse button. Releasing on the tab skips the import.
4. Check the roof in the viewport. Only that primitive changes. The walls and other objects sharing the mesh keep their original materials. In the inn's material slot panel, click **Undo** or **Redo** once to reverse or restore the entire import. Click **Save GLB** to keep the change.

The inn GLB stores the material settings, textures, images, and samplers. The roof keeps its appearance even if you move the library file. The import leaves the library unchanged and copies none of its geometry.

If the target primitive lacks a UV set required by a texture, the import stops and the destination draft stays unchanged. If UV0 is missing, [unwrap the mesh](#edit-uv-islands-and-seams) and try again.

### Preview a material on a sphere

Open a GLB in its own tab. If you're previewing a clip from another GLB, end the preview first. Expand **Materials** in **GLB Tree** and click a material name. If the group is hidden, turn off **Compact View**.

The material sphere appears even if the file contains only materials and textures. Right-drag to orbit and inspect surface relief and reflections. Press `F` to frame the sphere. Click another material to compare it from the same angle.

Click the file root or select another type of item to exit the preview. If the previous scene or primitive is still available, the viewport restores it and your original view. A library without a scene returns to the resource list. You can't place the sphere in a scene. It stays out of the saved GLB and the undo history.

### Replace one texture on a primitive

To change the roof's base color map while keeping its normal and roughness maps, drag in a single texture. If you're previewing a clip from another GLB, end the preview first to reveal the material slots.

1. In the inn tab, select the object containing the roof. Open **Inspector → Replace Material Slot** and match the roof's primitive number to the one in the tree. Both lists start at 0.
2. Switch to the source tab and expand **Textures** in **GLB Tree**. If the group is hidden, turn off **Compact View**. Drag one texture row over the inn tab and hold until the editor switches tabs.
3. Five buttons appear under each primitive during the drag. Release on **Base Color** under the roof primitive. For another map, release on **Normal**, **Metallic-Roughness**, **Occlusion**, or **Emissive**. If you release over a tab, the canvas, or the primitive row, the editor shows where to drop the texture and keeps the original map.

The new texture supplies the image and sampler. An existing slot keeps its UV set, texture transform, and material settings. A new slot uses UV0 by default. If the primitive lacks the required UV set, the draft stays unchanged.

If an animation drives material properties through `KHR_animation_pointer`, you can replace a texture in place on an unshared material. If the edit requires a separate copy, the editor cancels the replacement and shows the material index so the primitive keeps its animation.

Other maps and objects sharing the material keep their original appearance. Replacing a baked output preserves the original material and removes the outdated node graph from the edited copy. Click **Undo** or **Redo** once to reverse or restore the entire change. Check the viewport and click **Save GLB**. The new texture remains available even if you move the source file.

### Paint on the Model

1. Open **Paint Texture**. Existing base color textures keep their resolution. If you need a starting image, select faces and click **Blank Texture** to create and assign a white 512 × 512 texture.
2. Choose a color and brush size. Hold the left mouse button to paint on the surface and release to finish a stroke. Press `Esc` to cancel the current stroke. Overlapping UVs that share texture pixels change together.
3. **Save in GLB** writes the texture **and all other unsaved edits to the same GLB**. Review the model and material edits before saving.

Use **Sample** to pick a color from the model and return to the brush. **Fill** affects connected pixels of the same color. **Eraser** clears color and alpha. Enable **Mirror X** to paint symmetrically across the model's local X axis.

Painting uses untransformed UV0 coordinates. If the base color texture uses a different UV set or a texture transform, convert it to untransformed UV0 first.

### Combine Material Nodes

Open **Material Nodes**. Switch nodes with **Previous** and **Next**. Choose a color and click **Set Color**, or add a checker, gradient, noise, mix, or multiply node. Use the parameter buttons to change repetition or mix strength. Use **Input A** and **Input B** to choose upstream nodes. Connect the result to base color, roughness, metallic, or emission.

Click **Bake** to create a material and assign it to the selected faces. After saving, select that material and click **Load** to edit the nodes again. **Loading another node setup or leaving mesh edit mode discards unbaked changes.** Painting directly on a baked texture removes the node setup because it no longer describes the image. Undo the stroke to restore it.

## Make One Placement Unique

Suppose the east, west, and south gates all use one GLB. To edit just the east gate, select its whole placement in the scene tree. In Properties, choose **View References** to find project files that refer to the model directly. Paths generated at runtime may be missing from the results.

1. Choose **Make Unique**. Check the original path and the proposed filename in the same folder. Use **Previous** and **Next** to review placements in this scene draft and files that will stay shared.
2. Choose **Use New Copy**. Only the east gate switches to the copy. External images, buffers, and animation controllers still point to the same files. Check who uses them before editing those files.
3. Check the new path on the east gate, then edit the model and save the scene. Undo restores the previous reference and leaves the new file on disk.

Cancel before confirming to leave the folder unchanged. If you cancel after confirming or a binding check fails, the east gate keeps its original reference. If the copy was already written, its path appears in Properties. Resolve any unsaved model changes before trying again.

## Edit a Mesh in Blender

Install Blender, then choose how to open the model based on what you want to change. Feathrise loads its bundled exporter for the current Blender session. No manual plugin installation is required.

| What you want to edit | Where to open it | What happens after you save in Blender |
| --- | --- | --- |
| A cube, plane, or embedded mesh in the main scene | In **Scene Tree**, right-click **Main Scene · scene.glb** and choose **Edit in Blender**. Blender opens the entire main GLB. Select the mesh there. | Save and exit Blender. Feathrise then reads the final version of the main scene. |
| One complete placement of an external GLB | In **Scene Tree**, right-click the whole placement and choose **Edit in Blender**. | Press `Ctrl+S`. Once export succeeds, the new model appears in the same place. You can undo this replacement. **Save the scene in Feathrise** to keep the new model reference. |
| A standalone GLB file | Choose **Edit in Blender** on the file root in **GLB Tree**, or right-click the file in **Files** and choose **Open in Blender**. | Saving updates the source GLB. All instances referencing the file use the saved model. |

Replacing one placement preserves its ID, position, orientation, instance scale, and collision setting. Local node transforms come from the returned GLB. To enable collision, select the whole placement, turn on collision in the **Inspector**, and save the scene.

If the target has unsaved edits, choose **Save and Open** to send the latest saved version to Blender, or **Discard and Open** to start from the existing version on disk. **Cancel** preserves your draft and undo history. While Blender has the file, placements and file tabs sharing that source are read-only in Feathrise. Editing resumes after Blender exits and Feathrise processes the final export.

When you open Blender from Feathrise, saving checks placements, folders, bone collections, humanoid mappings, constraints, and animation events. References follow renamed bones and reordered nodes when Feathrise can identify their targets. Manual GLB imports and exports in Blender lack these checks.

**Editing a main scene in Blender**  Pressing `Ctrl+S` after inspecting a scene or scrubbing the timeline leaves the GLB unchanged. When you rename, move, or reshape a static object, other objects keep their triangles, normals, animation keys, and scene membership. Use Feathrise to add or remove scene objects, change parents, move animated objects, or edit scene animation. If verification fails, keep the `.blend` working copy, undo the conflicting change, and save again in the same session.

**Editing a shared model**  Saving from a file entry updates all instances that reference that file. To change a single instance, open the entire linked placement from the scene tree. Check its controller, collision and preview after it returns, then save the scene. Once the new file is in use, obsolete redo entries for the old model are cleared. Canceling or returning without changes keeps the history.

Objects linked to the same mesh in Blender deform together and remain linked when reopened. You can rename objects or move vertices in a standalone Feathrise model. If a material uses a base color texture, you can still adjust an unconnected roughness input. Use Feathrise to add, remove or reparent protected objects.

**Colors, normals, and face materials**  In a main scene without skins, keep the topology intact to reassign faces to existing material slots or edit positions, UVs, and custom normals together. Painting vertex colors or reassigning a face keeps the original triangulation and normals. Feathrise displays the first vertex color layer. Keep existing UV and color layers in their original order and retain their names.

Built-in meshes keep their creation parameters when you rename a material or change its base color or roughness to an exactly representable value. Use 8-bit sRGB colors and roughness in increments of 0.001. Objects sharing the material change together. An unsupported shader edit, such as a change to Subsurface Weight, stops the entire update. Undo that edit and save again.

**Keep Feathrise running while editing in Blender.** Meshes with Feathrise modifiers show their base geometry. Partitioned skins show the full mesh and its vertex groups. Press `Ctrl+S` to update the objects you edited and their dependencies. You can edit a building’s UVs independently even if a character in the same scene has a modifier.

- **Mesh and UVs** — Move vertices, extrude, subdivide, delete individual faces, edit multiple UV layers, or mark seams. Feathrise tracks the original face corners and keeps modifiers editable. Leave the hidden source attributes in place and keep the original objects.
- **Skin weights** — Paint weights on existing vertices or on vertices created by subdivision. Normalize weights per vertex before saving. Feathrise preserves small weights and more than four joint influences per vertex. It rebuilds skin partitions when needed.
- **Bones** — Rename bones, adjust rest poses when the animation can be preserved, reparent bones, add child bones, or delete unreferenced leaf bones. Create a vertex group with the new bone’s name to paint weights and save both changes together. Resolve any weights, animation channels, constraints, or mappings that refer to a bone before deleting it.

If an edit loses its source information or breaks a reference, Feathrise holds back the entire save. Examples include remeshing that loses the original face corners and deleting a bone that still influences vertices. Feathrise applies edits to the original skinned character even when each vertex has four or fewer joint influences. Use Feathrise to add or remove character objects, rebuild materials, or edit animation curves. The same applies to files with modifiers or skin partitions.

Moving, rotating, or scaling a built-in object preserves its creation parameters. After you change its shape, continue editing vertices, edges, and faces in Feathrise. The GLB retains the original parameters as a record of how the object was created. They no longer drive the edited shape.

**If a save is interrupted**

- If Blender could not save the `.blend` file, keep the window open. Check free space, file locks and write permissions, then press `Ctrl+S` again.
- If Blender saved the working copy but could not replace the GLB, the last successful GLB is still available. Undo the conflicting change in the same window and retry. If a shading change invalidates an ordinary standalone model's material graph, save the `.blend` under a new name with no matching GLB.
- If the file was replaced or confirmation is pending, check the model Feathrise reopens first. After an unexpected exit, keep the working folder and check the source path in `中断恢复.txt`. Avoid copying a temporary GLB over the original. If the session ended, reopen the source from Feathrise and use the working copy as a reference to redo any missing edits.

Opening the model again uses the version Feathrise currently references. To keep Blender modifiers or geometry nodes, save a separate `.blend` file before the temporary working copy is cleaned up.

If Feathrise cannot find Blender, choose `blender.exe` under **Settings → General → Blender Executable**. Blender rigging uses the same path. Click **Auto-detect** to clear the manual path and display the executable found. Setting `BEVY_LEARN5_BLENDER_PATH` before launch overrides this preference.

[↑ Contents](./index.md#feathrise-editor-user-guide)
