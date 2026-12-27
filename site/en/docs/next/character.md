# Characters and Animation

## Create a Humanoid and Basic Motions

1. In **Files**, right-click the project's asset folder and choose **New → GLB scene (.glb)**, or open an existing writable GLB. In the model's own tab, right-click the file root in **GLB Tree** and choose **New → Base Humanoid** (基础人形). Set height first, then adjust shoulder width, waist circumference, and limb lengths. Choose a T-pose or A-pose and click **Create**. Use the [modeling tools](./modeling.md#character-modeling-tools) to shape the unrigged mesh.
2. Save the model and choose **Auto-Rig Humanoid** in its properties. Check joint positions in **Rigging** on the right. Left and right refer to the character's own sides. The native tool defaults to a built-in skeleton with 65 joints named `Hips`, `RightHand`, and so on. Older names such as `mixamorig:RightHand` still work. To keep the bone names of an existing project skeleton, click a compatible reference GLB in **Files**. Blender rigging requires a reference file.
3. Click **Create Rigged GLB** to save a separate file. The reference model's animations stay in the reference file. In that file or another compatible rigged humanoid GLB, right-click the **GLB Tree** root and choose **New → Basic Motions** (基础动作). Click **Generate Current** (生成当前) to append the selected motion, or **Generate All** (全部生成) to add idle, walk, and run. Walk and run loop in place. Your project controls movement through the scene.
4. Click **Edit Clip** on the timeline to adjust keyframes, then save the GLB. Existing clips with the same name are preserved.

To check skinning, pause on a frame where the character bends a knee or raises an arm. Under **Display and compare**, switch between the original and the draft to check the deformation at the same frame.

## Position and Correct Joints

During automatic rigging, check the target model and skeleton source on the right. Inspect the white shoulder, elbow, wrist, hip, knee, and ankle markers from the front and side. Click a joint to see its name and coordinates. Enable **Mirror Joints** (左右对称) to adjust both sides when you drag a marker. **Reset All Joints** (恢复全部关节点) discards manual adjustments and restores the detected positions. Changing the rigging method runs detection again.

## Build a Skeleton and Fix Skin Weights

Open **Edit Skeleton** (手动编辑骨架) in the model properties. For an empty skeleton, click **New Root**. Select a parent joint and click **Extrude Child**. Drag joints or enter local position and rotation, then click **Apply Rest Pose**. Use **Set Parent** to change the hierarchy. Parent indices start at 1, with 0 for the root. **Mirror Joint** updates the opposite joint or duplicates the branch if it has no counterpart. For a new skeleton with one root, click **Bind to Unskinned Meshes** to calculate initial weights. Save the current GLB.

Select a joint in **Names & Structure**. Save any weight edits first. After each change, play a clip with a deep bend to check the result.

| Goal | Steps and checks |
|---|---|
| Organize joint names | Enter a name and click **Rename Joint**. To change a whole branch, select its root, set a prefix or suffix, and click **Rename Branch**. A collision cancels the batch. Check external clips, attachments, and scripts that reference joint names. |
| Add a joint between elbow and wrist | Select the wrist, enter `50` percent, and click **Insert Joint**. The percentage runs from the parent and must be strictly between the endpoints. Assign weights to the new joint as needed. |
| Adjust the local axes | Enter an angle in degrees and click **Apply Roll**. The increment rotates around the segment from the parent to the selected joint. |
| Clean up joints | Use **Dissolve Joint** on an unweighted intermediate joint. An ordinary transform node can remain to preserve independent motion. **Merge into Parent** transfers weights to the parent. Check the bend afterward. A leaf with no attachments, weights, or animation references can be deleted directly. |

If a constraint still needs the joint or merging would lose independent animation, the editor explains why and keeps the draft intact. Remove affected constraints or adjust weights before retrying.

**Organize joints with bone collections**

Open a writable GLB in a central tab and choose **Edit Skeleton → Bone Collections** in the model properties. If you only see a sidebar preview, open the model first. End any external motion preview and save or discard pending weight edits. Wait for rigging, file saves and model tree refreshes to finish.

1. Enter a unique **Name**, such as `Skirt`, and click **Create**. The new collection starts empty. To rename it, change the same field and click **Rename**. Click a swatch to set the collection color.
2. Click a joint in the viewport or use **Previous Joint** and **Next Joint**. Hold `Shift` while clicking a joint or either button to add it to or remove it from the selection. A white ring marks the active joint and cyan rings mark the other selected joints. Click **Add Selected** or **Remove Selected** to change membership in one step. The collection panel only selects joints. Click **Back to Rest Pose** to drag them.
3. With multiple collections, use **Previous Collection** and **Next Collection** to switch groups while keeping your selection. A joint can belong to several groups. **Select Group** replaces the selection with the group's members. **Delete Collection** leaves the bones, skin and animations intact.

| Control | Effect |
|---|---|
| Show | Each group has its own visibility setting. Ungrouped joints are visible by default. A joint in several groups is visible if any of them is visible and takes the color of the first visible group. Hidden joints cannot be picked in the skeleton, animation or weight editing viewports. They still animate and deform the mesh. |
| Solo | Shows only the bones in this group, even if it was hidden. Enable **Solo** on another group to switch to it. Turn it off on the soloed group to restore each group's visibility setting. |
| Lock | You can still select visible joints for inspection. A lock on any group a joint belongs to protects its hierarchy, rest pose, constraints and transform keys. Unlock the relevant groups before deleting a clip that contains those transform tracks. To protect vertex weights, use the separate **Lock** button beside the joint in the weights panel. |

Use the top bar or `Ctrl+Z` and `Ctrl+Y` to undo and redo collection edits. Switching groups and selecting joints leave the history unchanged. Press `Ctrl+S` to save the current GLB. Reopening it restores the collections, their members, colors, locks, visibility and solo setting.

**Fix skin weights**

1. Open **Edit skin weights** (编辑蒙皮权重) in the rigged GLB's properties or use **Rig / Edit Weights** (绑骨 / 编辑权重) on a model in the scene tree. In arrow mode, pick a bone. The heat map runs from blue at 0 to red at 1. Pink marks selected vertices. Click the pencil to edit.
2. Find a frame where the mesh deforms badly. Click a vertex. The editor remembers the frame and viewpoint and switches to the rest pose. Use `Shift` to select more vertices. Choose **Set weight → Apply value** for precise edits, or brush with **Add**, **Subtract**, or **Smooth**. You can also paint directly on an animation frame. Starting a stroke pauses that frame. Use **Mirror** to edit both sides and **Selection only** to protect neighboring vertices. `Esc` cancels the stroke.
3. From the rest pose, click **Return to issue** (返回问题帧). Toggle between **Show original** and **Show draft** to check the raised arm or bent knee. Save from the top bar. Weight edits made from a scene also write to the source GLB and affect every reference.

**Bind a garment from another GLB.** Align the garment and character in their rest poses first. Select the mesh node in the garment's GLB tree and click **Copy as Garment**. In the character's weight editor, switch to the rest pose, select the body primitive, click the pencil, and choose **Bind copied garment**. The garment is copied into the character and bound to its existing joints. Preview a motion before saving. The garment file stays intact.

**Touch up a selection.** For clothing that already has a skin, select the body primitive and click **Use as source**. Switch to the target primitive in this or another GLB. Adjust the transfer strength and click **Transfer to primitive**, or select the cuff vertices, enable **Selection Only** and click **Transfer to selection**. Joints locked in the weights panel keep their original weights. Use **Select weak weights** to inspect influences below the cleanup threshold before removing them.

[↑ Contents](./index.md#feathrise-editor-user-guide)
