# Environment, Lighting, and Wind

## Choose an Environment Source

Check the current source under **World → Scene Env.** (环境 → 场景环境). To share a clear sky across scenes, choose **Library → New Profile** (全局环境库 → 新建方案) to start from the active environment. You can also duplicate, rename, and edit an existing profile. Choose the source under **Scene Env.**, then save from the top bar. Shared profiles are read-only on the scene page. Click **Edit Profile** to change one in the library.

| Source | When to use it | Where to edit |
| --- | --- | --- |
| Project Default | New scenes should follow a common daylight setup. | Edit the default profile in the library or select another and click **Make Default**. |
| Linked Profile | Several interiors share one lighting environment. | Edit the linked profile in the library. All scenes using it follow the change. |
| This Scene | Rain should fall in this scene alone. | Click **Use Scene Copy**. The first copy starts with all active settings. Switching back restores your local setup. |

## Set the Sky, Time, and Weather

1. In an editable profile or scene copy, expand **Sky and Ambient Light**. Select **Dynamic Sky** for a day and night cycle, or choose **Skybox → Select Asset** and pick the main KTX2 file in the project. Files ending in `_diffuse` and `_specular` are companion textures. Adjust sky brightness, diffuse fill, and specular reflections separately.
2. Adjust the lights under **Sun and Moon**. Under **Time and Weather**, set the starting date and time. Enable **Pause Time** to compare lighting at the same hour.
3. Choose automatic weather or specify a state such as clear, overcast, rain, or fog and adjust the transition. Check the environment card and **Source and Live Readings** for the actual time, weather, and sky source. Save and reopen the scene to check the starting conditions.

## Place Lights and Local Wind Zones

In **Scene Tree**, right-click **Main Scene · scene.glb**, choose **New**, and pick a light. Select one light, use the gizmo to move or rotate it, and adjust color, intensity, and range in meters under **Inspector → Local Light**. Drag a boundary to preview a change. Release to record one edit or press `Esc` to cancel.

| Object | Example |
| --- | --- |
| Point light | Place it in a street lamp. Use the gold circles to judge coverage while adjusting intensity and range. |
| Spotlight | Aim at a sign. Drag the inner and outer rings to shape the cone and the end cap to set range. |
| Rectangular area light | Aim into a room from a window. Adjust width, height, and luminous flux. Shadow maps are currently unavailable for this light. |

Under **World → Background Wind** (背景风), choose **Follow Weather** or set a custom wind strength. The weather still determines the background wind direction. Choose **New → Local Wind Zone** (局部风区) on the main scene and move the box into a grove. Rotate it to set horizontal direction and scale it to change coverage. The transition band lies inside the box. Wind approaches the background value near each face. A zone strength of 0 creates shelter in a windy scene.

Turn on **Wind Preview** in the viewport toolbar to compare plants inside and outside the zone. Preview starts off. Turning it off freezes the current pose. Area lights, local wind zones, and wind preview require SDK support.

[↑ Contents](./index.md#feathrise-editor-user-guide)
