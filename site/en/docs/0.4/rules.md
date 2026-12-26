# Project Variables and Trigger Rules

## Project and Scene Scope

Location regions, project variables, and trigger rules share `project_rules.json` at the primary asset root. Feathrise creates an empty configuration if the file is missing. You can switch away from the location form and resume it later. Click **Save Location** (保存地点) to write the entry. Double-click the file in the browser to view or edit the JSON.

**Project Variables** and **Trigger Rules** under **Interact** show project-wide entries. To edit a scene, open it and expand **Scene Settings** (场景配置) at the top of **Scene Tree**. Choose **Scene Variables** (场景变量) or **Scene Triggers** (场景触发) and edit the entries in the **Inspector**. **Scene Preview** (场景预览) controls mesh, collision, and shading displays.

Both project and scene lists support tag filters. When adding or editing an entry, enter a category in the tag field or choose an existing tag. Clear the field to remove the tag.

Drag the dividers in a table header to resize adjacent columns. Each entry occupies one row, with separators and alternating backgrounds. The fixed-width column on the right holds the edit and delete buttons. The footer shows the total count. For more than eight entries, use the page numbers or arrows on the right. The current page is highlighted. Selecting a tag returns to the first page of matching entries. If they fit on one page, only the count appears.

For example, define `a` as `3` at project level and as `7` in a harbor scene. The scene value takes precedence in the harbor. Scene rules likewise override project rules with the same ID, even if the tags differ. Leaving the harbor restores the destination scene's definition or the project default. Yarn still reads `$project_a`. The save file retains values written in each scene.

Scene definitions and tags require an SDK that supports those fields. Use a variable declared only for one scene in that scene's Yarn dialogue.

## Add Your First Variable

1. Choose **Interact → Project Variables → New Variable** (新建变量). Enter `a` as the variable name. The Yarn name `$project_a` appears below it.
2. Keep the default type `number` and change the value from `0` to `3`. For a switch, choose `bool` and select `true` or `false`. For free text, choose `text`. For a fixed set of values, choose `enum`, enter comma-separated options, and select or enter a value.
3. Click **Save Variable** (保存变量). When the status bar confirms the save (`变量「a」已保存`), check the name, type, and value in the list. Click the pencil to edit or **Cancel** to discard the form input. The trash button checks whether any rules still reference the variable. The row disappears only after a successful save.

![Entering a numeric variable named a](/media/project-rules-add-variable.webp)

The runtime SDK reads the saved rules when the project starts. Restart the project after saving changes. The gameplay plugin connects Yarn variables prefixed with `$project_` to the rules, registers item commands, and handles requests such as `quest.start`. The companion RPG project implements all three.

## Play a Cinematic When a Variable Changes

1. Set `a` to `0` and save. Choose **Interact → Trigger Rules → New Rule** (新建规则). Enter a rule ID.
2. Choose **Variable Changed** (变量变化) as the event. Select `a` as the changed variable, enable the new-value filter (限定新值), and enter `3`.
3. Set the action to **Play Cinematic** (播放剧情演出). Enter the ID of an existing cinematic, such as `draw-river-sword`. Enable **Once per Save** if needed, then click **Save Rule** (保存规则).

In the game, `<<set $project_a = 3>>` changes the value in the current save. Other Yarn nodes can branch with `<<if $project_a == 3>>`.

Each rule row shows its ID, event, and actions. Click the pencil to edit or the trash button to delete the rule and save. You can add conditions, append actions in sequence, and move actions up or down. Saving validates variable references, values, rule IDs, conditions, and actions. Correct any highlighted fields and save again.

**Other triggers.** The event picker includes entering or leaving a location, accepting a quest, changing quest stage, completing a quest, defeating an enemy, acquiring an item, picking up an item in the scene, and finishing a cinematic. You can also enter a custom event name. A variable trigger can filter both old and new values. Before testing again, check the target and whether a once-per-save rule has already fired.

**Combine actions.** For example, when a key is picked up for the first time, set a variable to record it, then append a cinematic or a quest request. For custom gameplay, choose **Other Request** (其他请求) and enter the name and target. The project needs to publish the event and handle the corresponding request. Entering a quest ID alone will not create a quest system in an empty project.

![Editing a trigger rule with the Play Cinematic action in view](/media/project-rules-workbench.webp)

## Trigger a Rule When the Player Enters a Location

1. Open **Interact → Location Regions** and click **New Location** (新建地点). Use `east_gate` as the location ID and enter the ID of an existing scene.
2. Enter minimum coordinates `0, 0, 0` and maximum coordinates `4, 3, 6`. Alternatively, open the target scene, enter the lower and upper Y values, and click **Draw Bounds in Viewport** (在视口绘制范围). Click two opposite corners on the ground. Review the coordinates on the right. Each minimum must be less than its corresponding maximum. Click **Save Location**.
3. Return to **Trigger Rules** and create a rule that listens for a **Game Event** (游戏事件). Next to the event name, choose **Select… → Enter Location** (进入地点). Set the event target to `east_gate`, configure the action, and save. Choose **Leave Location** (离开地点) to trigger the rule when the player exits the same bounds.

**Start a test outside the region.** The project records the initial position on first observation, loading a save, or switching scenes. To test entry, leave the region and walk back in. Animation triggers and location regions are saved separately. Drawing one does not create the other.

## Branch a Quest Based on Who Receives an Item

In the [sword delivery example](https://github.com/feathrise/feathrise/blob/0786c7fee42d01383eb0c6abb586d7c3682cf2c3/crates/feathrise_editor_documents_model/src/project_rules/example.json), `sword_recipient` records the recipient and `route` tracks the branch. With the Yarn variable bridge installed, run `<<set $project_sword_recipient = "smith">>`. If `route` is still 0, the smith branch sets it to 1 and requests the `smith_delivery` quest. Choosing `"guard"` instead sets `route` to 2 and requests `guard_delivery`. Each branch uses `once` to run only once.

In a project with the RPG item commands, `<<give_tracked_item "家传剑" "sword_item">>` gives the player the item named 家传剑 (family sword). The `sword_item` variable starts as an empty string. After the player receives the item, it holds the item instance ID. In the smith's Yarn node, run `<<deliver_item "{$project_sword_item}" "village" "smith" "sword_recipient" "none">>`. A successful handoff removes that item and sets the recipient to `smith`. For the guard's node, change the recipient point to `guard`. Replace the sample map, NPC point, and quest IDs with IDs registered in your project.

[↑ Contents](./index.md#feathrise-editor-user-guide)
