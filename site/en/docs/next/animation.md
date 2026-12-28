# Model Animation and State Machines

## Preview, Import, and Save Clips

- **Inspect a clip** — Expand **GLB Tree**. Click a clip for details or double-click it for a read-only timeline. An animation-only file displays its skeleton. To try a motion on another character, click **Choose Animation** in a skinned model's properties. Expand the source GLB, select a clip, and confirm. Check shoulders, elbows, knees, and feet. **Previewing leaves the clip in its original file.** If you click **Edit Clip** here, saving writes to the animation source shown on the timeline.
- **Bring clips into another model** — Use `Ctrl` or `Shift` to select source clips. Click **Copy Clips** (复制动作), switch to the target GLB, and click **Paste Clips**, or drag the clips onto the open target tab. Direct matching requires the same names, hierarchy, and rest transforms. If bone lengths, facing directions, or rest poses differ, preview the motion and check the shoulders, wrists, and feet. Choose **Paste Retargeted** (按预览适配粘贴) to copy rotations into a new clip. The target keeps its bone lengths and scale. The new clip plays in place. Review and save the target GLB.
- **Identify joints on a character.** Open a skinned GLB and choose **Humanoid Definition**. Check the torso and both sides of the body. Use **Choose Target Bone** to correct a joint, fill in the starred entries, then choose **Apply Mapping** and save. The file keeps its original bone names. Motion generation and attachment lookup use the roles you assigned.
- **Prepare interchangeable clothing.** Keep a copy of the character without the garment. In a separate skinned file, select a garment primitive in the weights panel and open **Garment**. Enter one body node name per line to hide covered areas. Leave tint empty to keep the original color or enter RGBA multipliers such as `1,0.5,0.25,1`. Choose **Mark as garment** and save. In the project's character preview, only the marked nodes contribute skinned meshes to the outfit.
- **Position a handheld prop.** In the character's GLB tree, right-click the hand bone and create `Socket_RightHand`. In the weapon file, place `Socket_Grip` at the handle. Adjust each local position and orientation with the viewport gizmo or property fields and save both files. A project can use `Socket_OffHand` for the second hand and `Socket_Tip` for the trail.
- **Match different bone names.** After copying clips, open **Skeleton Mapping** on the target. Check the source and target columns. Select a row and use **Choose Source Bone** or **Choose Target Bone** to correct it. You can explicitly leave optional joints unassigned. Click **Apply Mapping**, preview, then **Paste Retargeted**. Save the target GLB to reuse this mapping for other clips with the same source skeleton. Animation controllers also read it when playing external clips directly. If a joint is missing or assigned twice, check the bone names in both columns. Leave an optional target blank only if you want to skip it, then apply the mapping again.
- **Select content** — Hold `Ctrl` to toggle individual items or `Shift` to select a range of visible rows. With the pointer over a content row or its controls, press `Ctrl+A` to select everything in the current category and keep your selections in other categories. Select only clips to copy animations. You can check dependencies or save a copy with models, materials, and clips selected together.
- **Check dependencies** — Select one or more items in a GLB content tree and choose **Check Dependencies** in the properties panel. Use **Previous** and **Next** to see your selections and their dependencies. **Previous User** and **Next User** show which items refer to a resource, including items outside the selection. For example, `meshes[2]` with `/primitives/0/material` means the first primitive of the third mesh uses this material. Indices start at zero.
- **Review issues** — Missing external files, out-of-range indices, and fields the editor could not fully check appear before the resources. The check leaves your document unchanged. Choose **Close Checks** or press Esc to exit. Run the check again after changing the selection.
- **Save a combination** — Select objects, skeletons, animations, materials, textures, images, or cameras in one file. Choose **Save Selection As…** (所选另存为…) and enter a relative `.glb` path under the project asset root. Objects include the meshes, skins, and textures they use. Clips include the required node hierarchy, plus the meshes needed for morph or material tracks. The copy includes applied animation drafts. The original tab remains editable.

## Check an Entire GLB and Locate Issues

Open a GLB and choose **Check GLB** in the properties panel. You can start with no selection. Even if you select just one clip, the check covers unused resources in the current draft. To see who uses a particular item, select it and choose **Check Dependencies**.

Use **Previous** and **Next** to review out-of-range references, missing external resources, and extensions the editor cannot fully inspect. For example, `materials[1] /normalTexture/index → textures[99]` points to the second material’s normal map. **Locate** expands the tree and selects that material. On a dependency page, **Locate** selects the user currently shown. For resources without a tree row, such as buffers, use the table index and field in the report.

Choose **Close Checks** or press Esc to exit. Run the check again after changing the selection. The check leaves your file unchanged. If the file fails to load, resolve the error and reopen it. If only the model preview fails, the report covers the references the editor could read.

## Clean Up Unused GLB Resources

- **Clean up unused resources** — Open the full model in its own GLB tab and choose **Clean Up Unused Resources…**. The preview covers the entire file. Use **Previous** and **Next** to review the meshes, materials, textures, and images marked for removal, then compare old and new indices for the resources you keep. For items with a tree row, choose **Locate** to select it. Run the preview again to continue after changing the selection. If two objects share a texture and you delete one object, the other keeps the texture.
- **Before confirming** — The list can include unassigned library resources. Press Esc to cancel if you need to keep them. If indices change, check for references to the old indices in closed scenes and scripts. If an open scene still uses an affected index, resolve the reported reference first. Choose **Confirm Cleanup** to update the draft. You can undo or redo the whole change in one step. Save to write it to disk. Saving alone never removes unused resources.

## Add Clips from Two Files to One Character

1. Open the character and both animation files in separate tabs. Choose **Copy Clips** in the first animation file, then **Paste Clips** on the character. Compatible clips with no conflicts go straight into the draft.
2. Paste from the second file. If both clips are called `Move`, the proposed name for the second is `Move_2`. Edit it, choose **Skip This Clip**, or choose **Replace Clip** and check the destination name and ID. Use **Previous Clip** and **Next Clip** to review a group.
3. If the character has multiple skeletons, choose one by name and ID. Choose **Preview Clip** to see the result. In-place retargeting and replacement prepare the entire batch for preview. Check the result, then choose **Confirm Import**. Review again after changing a name, skeleton, or replacement target. **Cancel Import** or `Esc` leaves the draft unchanged.
4. Each import is one undoable edit. Select the character node, its skeleton, both clips, and any additional materials. Choose **Save Selection As…**. Check the output path, resource count, and clip indices, then open the copy and play each clip.

Within the same tab, **Paste Clips** keeps each track on its original node, even if two skeletons have joints with identical names. To target a different humanoid skeleton, copy the clips from the current draft, choose **Paste Retargeted**, select the skeleton, and preview the result before confirming.

Select the skeleton in the source tree to copy it on its own. You can then paste clips with a matching hierarchy and rest pose, even without a mesh. Humanoid retargeting requires a skinned character. Hold `Ctrl` to add the character node, material, and clips from that file. Choose **Copy Models**, switch to the target tab, and choose **Paste Models**. The group keeps its bindings and shared materials. One undo removes the entire group. Copying a skinned mesh alone is blocked. To animate a character already in the target file, paste the clips directly or adapt them after previewing. Materials from different files stay separate even if their names match. You can also drag any selected item to the target tab. Dragging a selected material carries the whole group, so it cannot be dropped on a material slot.

If the editor flags a file-level constraint, bake it into the clip and select the baked result. If any selected item cannot be exported in full, the entire export stops. Adjust the selection and try again. Saving a copy leaves the original draft and undo history intact. Choose a separate path for the copy. It cannot overwrite the original, any of its linked assets, or a `scene.glb` managed by a scene manifest.

## Extract Root Motion or Create an In-Place Clip

Suppose a character dashes forward and turns. You can transfer the movement and turn to a second character, scaling the distance by the ratio of their leg lengths. You can also make an in-place clip if your game controls movement.

1. Select one clip in the GLB tree. To make a copy on the current model, choose **Extract Root Motion**. To transfer the motion, choose **Copy Clips**, leave the source tab open, switch to the target GLB, and choose **Retarget Copied Root Motion**. The target can start with no clips. If the joints are unclear, review and apply **Skeleton Mapping** on the target first.
2. Scrub the timeline and switch between **With Motion** and **In Place** to compare the same instant. **With Motion** keeps the movement and turn. **In Place** holds the hips at their starting point and removes the horizontal turn relative to the starting direction. Both show the hip path of the moving version. If the path is missing, check whether a bone collection hides the hips.
3. Select your preferred version and choose **Bake as New Clip**. The timeline selects the new clip, which keeps the original events. The original clip stays intact. To leave without creating a clip, choose **Close Preview**.
4. To edit the new clip or undo the addition, choose **Edit Clip** on the timeline. You can then use **Undo** or **Redo** on the top toolbar. To keep the baked result as it is, simply save the target GLB.

At least one joint from the root through the hips must have translation or rotation keys. Insert or restore any temporary pose and confirm or cancel any scale fix preview before starting. Press `Esc` to cancel processing. If either file changes, review the changes and preview again.

## Compare Foot Contacts and Two-Handed Sword Grips

When you transfer a clip to a character with longer legs or shorter arms, check how far the feet slide and whether the palms reach the grips.

1. Select one clip in the source GLB tree and choose **Copy Animation** (复制动作). Keep the source tab open. For a sword, also open the weapon GLB, select `Socket_Grip` in its first scene, and choose **Set Held Weapon** (指定持握武器). Keep that tab open too.
2. Open the target character and check **Skeleton Mapping** (骨架映射). Choose **Compare Walk and Run Contacts** (走跑接触对照) or **Compare Two-Handed Sword Grips** (双手剑对照). An upper-body sword clip can have a stationary root. If the weapon has no `Socket_OffHand`, the off hand keeps its original motion.
3. The blue skeleton on the left shows the source. If either character moves out of view, choose **Frame All** (查看全图) to fit both poses in the viewport. Scrub the timeline and switch between **Before** (修正前) and **After** (修正后) without changing the camera angle. The status bar shows peak foot slip during support and peak palm-to-grip distances in centimeters. If a joint reaches its limit or a target is too far away, choose **Locate Unreachable** (定位不可达) to visit each time marked in red.
4. Choose **Bake as New Clip** (烘焙为新动作) to append the selected version, then save the target GLB. The original clip stays intact and the copy includes its events. To undo or redo, choose **Edit Animation** (编辑动画) first. Choose **Close Preview** (关闭试播) to leave without adding a clip.

Press `Esc` to cancel processing. Confirm or cancel any scale fix preview on the source, target, or weapon first. If a file changes, select the inputs again and start a new preview.

## Edit Keyframes and Curves

1. Choose **Edit Clip** (编辑动画) on a clip in the same file. Expand a node and select a bone or channel. Press `G` to move, `R` to rotate, or `S` to scale a bone. To swing the forearm and hand together, select the elbow joint. With **Auto Key** on, confirming a transform creates a key. With it off, use **Insert Pose** or **Restore Pose**.
2. Scrub the ruler. Click a diamond to select a key, `Ctrl`-click to toggle, or drag a box on empty track space. Drag selected diamonds to retime them together. Press `Ctrl+C`, move the playhead, and press `Ctrl+V`. You can paste into other clips in the same source file if they have the matching channels. Choose a free frame if a destination channel has a conflicting key.
3. Use `Ctrl` plus the wheel to zoom, middle-drag or use `Shift` plus the wheel to pan, and press `Home` to fit the clip. Enter a current frame to jump or an end frame to adjust the range. The 30/60 FPS setting changes frame numbering and stepping. The 0.5/1/2× speeds affect playback. To trim or scale duration, open **Manage Clips** (动作管理). You can also rename, duplicate, reload, or delete clips there.
4. Select a position, rotation, or scale channel and open **Curve**. Select X, Y, or Z to edit a component, or use **XYZ** to show all three. Use **Pin Curve** for comparison while switching tracks. Drag keys to adjust time and value. Rotation shows degrees. Add intermediate poses to record full turns. Cubic splines support manual, automatic, and smooth tangents.
5. Box-select keys and use **Scale Keys** with a duration factor of 0.5 to halve their time span. You can also reverse the selection, reduce keys within a tolerance, or close a loop.

## Check All Clips

1. Select a clip in a writable GLB and choose **Edit Clip**. Insert or restore any temporary pose and close the clip mixer. To check loop seams, set playback to **Loop** first.
2. Choose **Manage Clips → Check All Clips**. Playback pauses while the editor checks every clip in this file, including unsaved edits. Press `Esc` to cancel. The check leaves your current clip selected and the file unchanged.
3. Use **Previous** and **Next** below the timeline to review the results. Choose **Locate** to jump to the clip, bone and exact time. For example, frame 7.5 at 30 FPS lands at 0.25 seconds even though the current frame readout rounds to 8. Locating a finding preserves visibility, solo and lock settings in [Bone Collections](./character.md#build-a-skeleton-and-fix-skin-weights). Choose **Close Report** when you're done.

When you double-click another clip from the same GLB in the file tree, the report closes temporarily and any fix preview ends. Choose **Edit Clip** to resume at the same finding. Run the check again after changing a key, undoing an edit, saving or reopening the file.

The report flags possible rotation flips, unusual scale, foot sliding and pose differences across loop seams. For in-place walks and runs with alternating foot contact, the check accounts for forward travel. If the planted foot drifts more than 4 cm, the report marks the time of greatest drift. Clips without a reliable gait estimate appear separately with a reason. After switching to **Loop**, run the check again to update the seam results.

When **Preview Fix** is available, use it to inspect a correction to a single scale key. The target must be visible and unlocked. The previous and next keys on the linear track must have matching positive values on all three axes. While previewing, you can't paste clips, replace materials, undo edits or save this file.

Choose **Cancel Preview** or press `Esc` to return to the original pose. To keep the fix, wait for the viewport to show it, then choose **Create Fixed Copy**. The original clip stays intact. Undo once to remove the copy, or choose **Save** to write it to the GLB. Run the check again to compare the two clips.

## Add Events and Combine Clips

- **Mark an event.** Move the playhead and choose **Manage Clips → Add Event**. Enter a name and start time in seconds. Leave the end blank for a point event or enter an end time for an interval. Optional JSON parameters can describe a cue, such as `{"foot":"left"}`. Click existing markers on the event row to edit or remove them. The SDK controller reports these events to your game.
- **Draw a sword while walking.** Put both clips in the same GLB. Edit Walk, then choose **Manage Clips → Combine Clips**. Click **Add Layer**, choose the draw motion, select the spine, and click **Mask to Bone**. Set the layer start and length in the mix and the in and out points in the source. Adjust speed, looping, weight, and fades. Use **Preview Mix**, then **Bake Mix** and save. The result is a new clip. Closing the mixer discards the temporary layer settings.

## Refine Motion with Skeleton Tools

Open **Edit Clip → Bone Tools** (骨架工具) in a writable model clip. To adjust an external motion to the target model's bone lengths, paste the clip into the target GLB and open the imported clip. A placement track in a scene controls the object as a whole.

| Goal | Steps |
| --- | --- |
| Reach a handle | Select the wrist, enable **Two-bone IK** (末端 IK), and drag the move gizmo. The two preceding bones rotate at their existing lengths. The arm extends only as far as it can reach. |
| Fix foot sliding | Select the foot. Mark the contact frame with **Start Foot Lock** (锁脚起点), then select the last grounded frame and click **Lock to Frame** (锁到此帧). The range gets rotation keys and can be undone in one step. |
| Correct a walk or run cycle | Open an in-place loop in the current GLB. In **Bone Tools**, leave **m/step** at 0 to measure the step length or enter a target in meters. Click **Auto Lock Feet** (自动锁脚), check the contact intervals and preview the loop. You can undo the rotations for both legs in one step. Save to write the changes to the GLB. If detection fails, check the humanoid mapping and make sure the feet alternate. |
| Constrain an elbow or knee | Under **Rotation Limit** (旋转限制), choose a local axis and minimum and maximum angles. Existing curves stay intact. Use **Key Limited Pose** (限制插帧) to write the current frame. Check reach and joint limits if foot locking fails. |
| Reuse a pose | **Key Mirrored Pose** flips the current pose and inserts keys. Use **Pose Library → Save New Pose** to save a named pose in the project's `.feathrise/poses.json`. On a compatible skeleton, move to the target frame and click **Apply and Key**. For temporary reuse, choose **Copy Pose** followed by **Paste as Keys**. |
| Check continuity | **Motion Path** (运动轨迹) traces the selected joint. **Onion Skin** (洋葱皮) overlays the previous skeleton in blue and the next in orange-red. Adjust the interval with **Frame Step**. Both use the keyed motion. |

## Drive Bones with Controls and Bake a Clip

To keep a wrist on a handle, open the character GLB in its own tab, edit one of its original clips, pause playback, and open **Bone Tools → Rig & Constraints**. Scene placement tracks, external motion previews, and baked clips do not allow constraint edits.

1. Select the wrist and click **Set Driven Bone**. Enter a control name such as `Hand_L`, then click **Create Control**. An orange square appears at the current wrist position. With the new control selected, click **Set Target**.
2. Cycle the type button to **Two-Bone IK** and click **Add Constraint**. Enable auto-keying and move the control at different frames. The shoulder and elbow rotate toward the target while keeping the bone lengths. To guide the bend, create another control, move it outward from the elbow, select it, click **Set Pole**, then **Apply Changes**.
3. Review existing settings with **Previous Constraint** and **Next Constraint**. **Influence** of 1 applies the full constraint. Zero influence or disabling IK restores the original keyed motion. Click **Apply Changes** to update the current constraint or **Revert Settings** to discard unapplied edits. A target that depends on the driven bone creates a cycle and is rejected.
4. Play the source clip. Click **Bake to New Clip**, wait for the new clip, and save the GLB. Press `Esc` to cancel a pending bake. The source and controls remain editable. The new clip uses standard keyframes and skips further solving. Select the baked clip for playback in a game or another viewer.

| Goal | Constraint and settings |
|---|---|
| Make a prop follow a hand with its rest offset | Use **Child Of**. For direct alignment, use **Copy Transforms** and select position, rotation, and scale individually. |
| Point a head or a weapon at a target | Use **Aim**. Choose the correct local axis and move the target away from the joint center. |
| Pull a tail toward a target | Use **Chain IK**. Count segments upward from the tip. Intermediate bones require positive uniform scale. |
| Spread a forearm twist | Use **Distribute Twist**. Choose the local axis and chain length. The selected joint and its ancestors share the target's twist. |
| Let a pendant lag behind a moving target | Use **Spring**. Increase stiffness for a faster response or damping to reduce oscillation. Use **Body Collisions** to keep the driven point outside the body. |

Controls and constraints belong to the model and affect its unbaked clips. Each clip records its own control keys. Check which chains are driven before editing the skeleton.

When an animation controller plays an unbaked clip on this model, it solves the model’s constraints in real time. During a blend, any baked clip with a nonzero weight temporarily disables the entire set of model constraints. This keeps the wrist or head from moving twice. To check live tracking, wait until all baked clips reach zero weight. Enabled constraints are checked for circular dependencies even at zero weight.

### Set Up Body Collisions for Hair, Capes, Hems, and Sword Tassels

1. Select a bone on the accessory, click **Set Driven Bone**, and assign a separate target. Choose **Spring** and click **Add Constraint**. For a long accessory, assign separate targets to the upper segment and tip. Keep targets and collider endpoints outside the driven chain to avoid circular dependencies.
2. In **Body Collisions**, select the head or hand bone, click **Set Center or Start**, enter a positive **Radius** in model units, and click **Add Collider**. For the torso, set the chest as the start, select the hips, click **Set Capsule End**, then add the collider. **Make Sphere** removes the endpoint.
3. All springs share these colliders. Use **Apply Changes** to update an existing entry or **Delete Collider** to remove it. An asterisk on the panel switch indicates a pending edit on the other panel. Add, apply, or revert that edit first. Click **Back to Constraints** to adjust the springs.
4. Play a turn and a sudden stop to check clearance. Pausing preserves momentum. Seeking realigns the springs. To compare the original motion, set the spring influence to zero and apply. Use the editor’s undo and redo controls to review changes. Save and reopen the GLB to continue editing.

Collision checks apply to the driven points. Fabric between bones can still pass through the body. These settings leave the character’s gameplay collision shape unchanged.

## Animate Morph Targets and Materials

For a smile, select the mouth mesh's triangle primitive under `Scene0` in a complete GLB. In the **Inspector**, choose **New Shape Key** (新建形态键). The model returns to its rest pose. Select vertices, edges, or faces at the corners of the mouth within one primitive. Enter a local XYZ offset and click **Apply Shape Key**. Save the source GLB and wait for it to reload. Edit a clip in that model, select the node, and click **Add Shape Key Track**. One channel stores all the shape key weights for that node. Use the previous and next buttons to pick a target and vary its weight over time.

To brighten a surface or reduce its gloss, select a mesh node and key **Material Color** or **Material Roughness** at different frames. When automatic keying is off, insert a key before adjusting its value.

## Switch Between Idle and Walk

1. In **Files**, right-click an asset folder and choose **New → Animation state machine** (动画状态机). The new `.animation_controller.json` file starts with no states or rules. Under **Inspector → Live preview**, click **Choose model** and pick a rigged character.
2. Create an Idle state. Click **Choose animation**, expand the GLB, and choose the idle clip. Enable **Loop** and **Initial state**. Confirm, then create a looping Walk state. Clicking a name selects the state. Click the triangle on its row to play it.
3. Select Idle. Under **Transitions** (切换规则), click **New**. Leave conditions empty, choose **Linear crossfade**, enter 0.2 seconds, and click **OK**. **On the right of the new rule, click Choose targets, select Walk, and confirm.** Play Idle, then click Play on Walk. Watch the source, destination, and transition percentage on the right. Add a reverse rule for a fade back. Without a direct rule the switch is immediate.
4. For conditional transitions, click **Add condition**, choose a state, and set a threshold, or enable **Wait for current animation to end**. All conditions on one rule must pass. Rules higher in the list are checked first. Set values or triggers under **Preview inputs** (预览输入) and use **Step** to inspect pending requests. The project supplies activity values and requests during play. Preview inputs are temporary.
5. Save the controller. In the scene, select a complete GLB placement. Under **Inspector → Animation Controller**, enter a path relative to the asset root, or select the controller in **Files** and click **Use Selected File**. Click **Apply Binding**, then save the scene. Use **Open State Graph** (打开状态图) to edit it again. Clear the path and apply to unbind.

**Wave while walking.** Create a Wave state. `Ctrl`-click or `Shift`-click the Walk and Wave names, click **Create mixing rule** (新建混合规则), and name the rule. Assign Walk to the lower body and Wave to the upper body, or specify bones and their descendants. Weighted blending normalizes contributions per bone. Additive blending works with motions authored as deltas. Confirm and play Walk, then `Ctrl`-click Play on Wave to run both. Check the active rules on the right and move them up or down to adjust priority.

**Blend walking and running by speed.** Select the two full-body states, create a mixing rule, and choose **1D blend space**. Enter `speed` as the float parameter and set the thresholds to 2 and 6. Confirm, click **Play members**, and set the preview speed to 3. Walk should contribute 75% and Run 25%. In game, send the actual speed with `ControllerInputs::set_float("speed", value)`.

**Turn while walking or running.** Select the directional walk and run states, create a mixing rule, and choose **2D blend space**. Use `speed` for **Speed parameter ID** and `heading` for **Direction parameter ID**. Set walks to speed 2 and runs to 6. At each speed, start at 0° facing forward and add a motion every 45° to the right through 315°. Use either −180° or 180° at a given speed. You can add one idle at speed 0.

Click **Play members** and set **Preview inputs** to speed 3 and direction −22.5°. With full-body clips, the forward and forward-left walks should contribute 37.5% each and the two runs 12.5% each. Changing the heading to 337.5° should give the same weights. In game, call `ControllerInputs::set_float` for speed and for the angle relative to the character’s facing direction.

**Align foot contacts.** Enter a **Sync group** such as `gait` in a 1D or 2D blend space. For at least one looping clip, set **Left foot contact** and **Right foot contact** to the contact times divided by the clip duration. For a two-second clip with contacts at 0.2 and 1.2 seconds, enter 0.1 and 0.6. Use distinct values from 0 up to but excluding 1. Leave both fields blank for independent motions such as idle. Play the members and check that **Left support** and **Right support** alternate with the steps.

**Combine movement, a sword swing, and breathing in a blend graph**

1. Select the Move, Slash, and Breath states and create a mixing rule. Choose **Fixed weights**. Assign Move to the lower body and both Slash and Breath to the upper body. Use a breathing clip authored as a delta. Set all three weights to 100%.
2. Click **New graph** and enter `Body` under **Shared graph name**. Click Move, Slash, and **Blend** to add nodes. Drag from the right port of each card to a left input. Connect Move to A and Slash to B, then connect Blend to Output. Each clip plays at full strength in its own region because the masks do not overlap.
3. Create another graph, name it `Sword walk with breathing`, and click **Use as output**. Add **Graph Body**, Breath, and **Add**. Connect the subgraph to A, Breath to B, and Add to Output. Select Add and set **B additive weight** to `0.25`.
4. Confirm the edit and click **Play members**. Check that the legs move, the upper body swings the sword, and breathing plays at quarter strength. Undo restores the whole edit in one step. Save and reopen the controller. The **Output** prefix marks the graph bound to the rule.

Drag cards to move them or drag the background to pan. **Reset view** returns to the origin. Connecting to an occupied input replaces its wire. To remove a wire, select the receiving node and disconnect the input. If the editor reports a cycle, follow the graph names and the numbers in the top right of the cards. A red loop marks a node connected to itself. Reconnect the wire or remove a circular subgraph reference, then confirm again.

Several rules can share a graph. The states used by the output graph and its subgraphs must match the rule’s members. Changes to a shared graph affect every rule using it. **Unbind** keeps the graph and restores the rule’s original mixing behavior. Before deleting a graph, remove all bindings and references from other graphs.

[↑ Contents](./index.md#feathrise-editor-user-guide)
