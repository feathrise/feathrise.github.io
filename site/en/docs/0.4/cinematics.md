# Create a Cinematic

In **Scene Tree**, right-click the current scene root and choose **New → Cinematic** (剧情演出). Feathrise creates a `.cinematic.json` file in the scene directory and opens the timeline below the viewport. You can also use **Files → New → Cinematic**. Playback uses one active root scene and can reference loaded subscene instances under it.

- **Inspect or open a cinematic.** The scene tree lists cinematics in the current scene directory. Click a name to see the cinematic's name, ID, duration, item counts by track, and path in the **Inspector**. Double-click it or right-click and choose **Open Timeline** to edit it. Use **Files** to open cinematics stored elsewhere.
- **Rename or delete a file.** Right-click the cinematic in the tree. When renaming, enter the filename without its extension. The cinematic ID stays the same. Confirming deletion moves the file to the Recycle Bin.

## Set Up Shots, Actions, and Dialogue

Click **Cinematic Settings** (演出设置) at the bottom of the timeline. On the right, enter a name and total duration. Decide whether the cinematic should take control of the camera and player input, then click **Apply Settings** (应用设置). Move the playhead to the desired time, select a track, fill in the **Inspector**, and click **Add** (新增).

| Track | What to do |
| --- | --- |
| Camera | Switch to a perspective view. Right-drag to rotate, middle-drag to pan, and scroll to zoom. Click **Record Viewport Camera** (记录视口机位) to capture the camera pose and vertical field of view. Recording at the same time updates that shot. You can also enter position, rotation, scale, and vertical field of view manually. Enable **Smooth** to blend into the shot or turn it off to cut directly at the key. |
| Scene Animation | First [create and save a clip](./timeline.md#animate-scene-objects) in the main scene. Click **Select Scene Animation…** (选择场景动画…) to choose it. Add play, pause, or resume commands. For example, pause the platform when dialogue starts and resume it when the conversation ends. To change the motion, edit the keyframes on the scene animation timeline. |
| Character | Set the target ID to `player` or a character spawn point and slot, such as `city_guard#0`. Use **Transform** to record position, rotation, and scale. For an existing animation, enter its name and duration or click **Choose Existing Motion…** (选择已有动作…) to select a clip from a project model. |
| Object | Enter a stable placement ID or select a placement in **Scene Tree** and click **Use Selected Object** (采用所选物件). Record a transform or play an existing model animation. Character and object tracks both accept an instance path to distinguish multiple instances of the same subscene. |
| Dialogue | Enter a line ID. Choose **Subtitle** to enter text or **Yarn Node** to reference a node in the project. Set the start time and duration. For either kind, enable **Wait for Dialogue** (等待对白) to let the player finish reading before playback continues. |

If a preview is active, click **Exit Preview** (退出试播) before framing and recording a shot. On the camera track, **Add** also captures the current perspective view when no shot is selected and you have not entered a pose manually.

Shot thumbnails appear below the camera keys. When they overlap, the selected shot appears on top. Click a marker or use the previous and next buttons to select it. Choose **Update Selected** (更新选中) or **Delete Selected** (删除选中). Drag a key or clip horizontally to change its start time. The time in seconds updates on the right. After release, a single **Undo** reverses the drag.

**Apply the form before saving the cinematic.** Moving the playhead or closing the timeline preserves unapplied input temporarily. Click **Add**, **Update Selected**, or **Apply Settings** to update the draft, then click **Save** in the top bar to write the file. **Discard Input** (放弃输入) restores the last applied values. Use the top bar for **Undo** and **Redo**.

## Preview and Bind Trigger Rules

- **Play from the start.** Click the play button while framing a shot freely. After pausing, click play again to resume. **Exit Preview** restores your previous view. **Close Timeline** (关闭时间轴) hides the bottom panel.
- **Start partway through.** Drag on the time ruler or enter seconds and click **Go to Time** (定位时间). Click **Preview Current Frame** (试播当前帧) to check the shot, then play.
- **Check the scene in the project.** Inspect framing, placements, and subtitles in the editor viewport. Use [Project 3D preview](./projects.md#run-and-preview) to see the running scene and actors registered by the project. Previewing a cinematic, scrubbing the timeline, and exporting a video leave quest progress and watched status unchanged.

To play the cinematic when a player enters a location, reuse `east_gate` from the [location rule example](./rules.md#trigger-a-rule-when-the-player-enters-a-location).

1. In **Cinematic Settings**, choose to play every time, once per save, or once per quest. Add conditions based on quest state or stage, items held, or previously watched cinematics. End actions can set number, Boolean, or text variables and advance quest objectives. Apply the settings and save the cinematic.
2. Click **Bind Trigger Rule…** (绑定触发规则…) at the bottom. On the right, enter `location.entered` as the event name and a saved location ID such as `east_gate` as the target. Click **Create Trigger Rule** (创建触发规则).
3. In **Interact → Trigger Rules**, verify the event, target, and cinematic ID, then click **Save Rule**. The game loads the rules at startup. You can also add **Play Cinematic** to an existing rule. It sends a `cinematic.play` request with the cinematic ID as its target.

Location, item, combat, and variable rules can all use the same cinematic. The project's gameplay plugin publishes quest and Yarn events. To make a movie, save the cinematic and scene and proceed directly to [video export](./export.md#export-a-video).

[↑ Contents](./index.md#feathrise-editor-user-guide)
