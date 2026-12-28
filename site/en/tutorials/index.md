# Build a working lift

Make a cube rise as you approach and return when you leave. The free camera in an empty project can trigger it, so you can test the whole scene before adding a character.

Check your build environment from the Build menu. Start with an [empty project](/en/docs/0.4/projects.md#run-your-first-scene). The SDK source archive above is optional. Cargo needs an internet connection the first time it fetches dependencies.

## Shape the platform

1. Create a project on the start page. Open **Scenes**, create a scene and choose **Use Current Scene as Startup Scene**.
2. In **Scene Tree**, right-click **Main Scene · scene.glb** and choose **New → Cube**.
3. In object mode, set the cube's Y scale in **Inspector → Transform** to `0.2`. Save with `Ctrl+S`.
4. In **Editor 3D**, click **Run**. Hold the right mouse button to look around and use `WASD` to move. Check that the flattened platform is visible, then return to the editor.

## Record two heights

Right-click the main scene and choose **New → Animation**. Select the platform, turn off **Auto Key** and select its position track.

| Playhead | Viewport action | Record |
| --- | --- | --- |
| Frame 0 | Leave the platform in its starting position | Press `I` |
| Frame 24 | Drag the move gizmo up along Y | Press `I` again |

![Moving the cube at frame 24 with the position track open](/media/scene-animation-rendered.webp)

Choose **Once** on the timeline and leave **Manual Playback** selected in the Inspector. Play from the start. The platform should rise and stay at the top. Stop to return to the first frame and save the scene.

## Add a trigger

1. In **Interact → Animation Triggers**, select the clip and click **Draw Region**.
2. Set the base elevation and height to include the free camera. Keep forward playback on entry and reverse playback on exit.
3. Click two opposite corners of the base in front of the platform. Leave room to watch from outside the region. Save.
4. Run the project. Fly into the region, wait until the lift reaches the top, then leave. It should return to its starting height.

::: tip The timeline works but the trigger does nothing
Use `Q` and `E` to check that the camera actually enters the outlined volume. Check the assigned clip and startup scene. Riding the lift requires a character and [platform collision](/en/docs/0.4/timeline.md).
:::

Next, [set up two shots and export a short movie](./cinematic.md).
