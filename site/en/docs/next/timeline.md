# Animate Scene Objects

Turn the cube from [your first scene](./projects.md#run-your-first-scene) into a moving platform. A scene clip moves the whole placement. Use [model animations](./animation.md#edit-keyframes-and-curves) for a character's skeleton. To coordinate the platform with shots and dialogue, add its clip to a [cinematic](./cinematics.md#create-a-cinematic).

1. In **Scene Tree**, right-click **Main Scene · scene.glb** and choose **New → Animation** (新建 → 动画). To work on an existing clip, double-click it to preview, then click **Edit Clip**.
2. Select the cube, move the playhead to the first frame, select the position track, and click **Insert Keyframe** or press `I`. Move to the last frame and raise the platform with the gizmo or **Inspector → Transform**. With **Auto Key** on, confirming the transform records the key. With it off, insert the last keyframe manually.
3. To raise the lift when someone approaches and hold it at the top, choose **Once** on the timeline and keep **Manual Play** (手动播放) in the **Inspector**. Then [draw a trigger region](./interaction.md#draw-an-animation-trigger). For continuous motion starting when the scene loads, choose **Ping-pong** and **Autoplay** (自动播放). This needs no trigger region.
4. Save the scene to write the clip to the main `scene.glb`. Right-click a clip to rename, duplicate, or delete it. One clip can control multiple built-in objects and entire external GLB placements. Switching objects keeps the playhead at the current frame.

![Moving the cube at frame 24 with the transform tracks visible on the timeline](/media/scene-animation-rendered.webp)

To change an external model's own animation, expand its placement and double-click a source clip, or right-click and choose **Edit Source GLB Animation** (编辑源 GLB 动画). Saving writes to the source GLB and affects every instance that references it.

To target a clip from the project, select it in the scene tree and copy its animation ID (复制动画 ID) from the Inspector. Renaming preserves the ID. Separate instances of a subscene can play independently. Pausing keeps the current frame. Stopping returns to the starting pose.

Trying Once, Loop, or Ping-pong during preview affects only that session. To keep a playback mode, change it after clicking **Edit Clip** and save the scene. The 30 and 60 FPS settings control frame numbers, stepping, and snapping. Switching rates preserves keyframe timing. Preview at 0.5× speed to inspect motion in detail.

## Carry a Character and Animate the Platform Color

Select the platform cube in the scene tree. Enable collision in the Inspector and make sure the character's layer is set to block against it. Animate position and rotation, then save. In a project with a controllable character, step aboard and test the start, reversal, and dismount. The empty project's free camera can show the movement. Testing support requires a character that interacts with collisions.

Expand the cube on the timeline. Select the material color or roughness track and key different values at the start and end using the material properties on the right. To start the lift on approach, choose **Once** and **Manual Play**, then [draw an animation trigger](./interaction.md#draw-an-animation-trigger).

To animate a regular mesh in the main scene, click **Edit Clip**, select the mesh and open **Inspector → Material**. You can now key **Color** and **Roughness**. If you key only roughness on a mesh with several materials, each primitive keeps its own color. Other objects sharing those materials are unaffected. Leaving animation preview restores each primitive’s original material.

![Checking an animated mesh and gizmo in Wireframe mode](/media/scene-animation-wireframe.webp)

[↑ Contents](./index.md#feathrise-editor-user-guide)
