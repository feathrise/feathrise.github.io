# Shortcut Reference

These are the default bindings. Point at the area you want to operate and finish any text input first. The same key can perform different actions in different modes.

| Context | Keys | Actions |
| --- | --- | --- |
| Active tab | `Ctrl+S`, `Ctrl+Z`, `Ctrl+Y` | Save, undo, redo. |
| Scene | `F`, `Home`, `Ctrl+F` | Frame selection, frame scene, find a tree item. |
| Object mode | `Shift+A`, `W`, `E`, `R`, `Y` | Open the mesh tools, move, rotate, scale, toggle snapping. |
| Whole placements | `Ctrl+D`, `Ctrl+C`, `Ctrl+V`, `Delete` | Duplicate, copy, paste, remove selected placements. |
| Terrain and similar brushes | `[`, `]`, `-`, `=` | Decrease or increase radius, decrease or increase strength. |
| Mesh editing | `Tab`, `1`, `2`, `3`, `A`, `B` | Enter or exit editing, vertex, edge, face, select all, box select. |
| Mesh selection | `G`, `R`, `S`, `O`, `E` | Move, rotate, scale, proportional editing, extrude. Availability depends on the selection. |
| Animation timeline | `Space`, `I`, `Delete`, `Home` | Play or pause, insert a key, delete keys, fit the clip. |
| Documents | `Ctrl+F`, `Ctrl+H`, `Ctrl+G`, `Ctrl+Shift+F` | Find, replace, go to line, search asset files. |
| Scene and runtime | `F3`, `F4`, `F12` | Toggle the resource monitor, toggle the scene monitor, run or preview according to the current mode. |

## Preview an Undo or Redo

Hover over **Undo** or **Redo** to see the current document, the next action, and what it affects. For example, if moving a house also leveled its foundation, undoing the move restores both. Canceled drags leave no entry. In a narrow window, both buttons are under **More Actions**.

Open **More Actions → Undo History**. In the in-game editor, click **Undo History** on the top bar. The read-only list follows the active tab and marks the current position and save point. Clicking an entry leaves the document unchanged. Use the buttons or shortcuts to undo or redo edits.

**Save point unknown** means the editor can no longer verify that position. Even after you return to a save point, some scene data may still need saving. Check the save result before closing.

## Check the Monitor and Save Results

- **Resource monitor** — Press `F3` in the editor. Start with **Overview**, then switch to **Grass**, **Wetland Vegetation**, **Crops**, or **Landscape**. For example, choose **Landscape** (景观物) to inspect trees, shrubs, and rocks. The empty project’s game window does not include this panel by default.
- **Scene monitor** — Press `F4` for an overview, terrain and surfaces, vegetation, water, or scene and interaction data. Check that data exists and whether the preview is still preparing. For vegetation, isolate an LOD or toggle individual levels. Enable all levels again when done. These switches help diagnose visibility.

## Check which files will be saved

Open **Details → Save files** on the status bar. In a compact layout, look for **Files**. **Copy page** copies only the current page of the list. To keep a text draft, copy the text from the document editor before reloading. The read-only list shows the path and reason for each entry under **Save current** or **Other draft**. For example, if you move a house in a scene and edit its source mesh, saving the scene writes both the placement and the source GLB. A different GLB edited in a separate tab stays unsaved.

Press `Ctrl+S` to save the active tab. **Save All Drafts** in the document editor covers file documents only. Choose **Save and Close** when closing a project or **Save and Quit** when exiting the editor to save changes across the project.

Check the list again after saving. **Written, pending adoption** means the file is on disk and the editor is still loading or checking it. For an **External conflict**, check the path and the external file and preserve the changes you need before retrying. **Skipped** files still need attention. If you keep editing during a save, the list can show both the saved version and your newer draft.

If **Quit Editor** is disabled, wait for the current task to finish or choose **Cancel** to return and save your work. If the task stalls and the window still responds, choose the red **Force Quit** button on the left, then **Confirm Force Quit**. Press `Esc` or choose **Cancel** to go back. **Unsaved changes will be lost, and files being written may be incomplete.** Force Quit is available only when quitting the editor.

If the editor quits during a save, [check the interrupted scene save](./projects.md#if-a-scene-save-is-interrupted) first, then follow the prompt to [restore unsaved drafts](./projects.md#if-the-game-or-editor-quits-unexpectedly).

## Troubleshooting

| Symptom | First checks |
| --- | --- |
| Run shows an older scene | Check the startup scene and save status. Use [Project 3D preview](./projects.md#run-and-preview) to try the current draft. |
| A brush does nothing | Finish text input and switch the viewport to edit mode. Check the active terrain, layer, participation, visibility, locks, and tool feedback. |
| Other copies of a model changed | Check the source filename and the placement-only indicator in the Inspector. For a different shape, [save a separate model](./animation.md#preview-import-and-save-clips) and place it. |
| A clip plays but keys are read-only | Select a writable clip and click **Edit Clip**. Insert or restore any pending pose first. |
| A location or cinematic fails to trigger | Check the scene ID, region height, and event target. If you start inside the location, leave and reenter. Check that the project supplies an observer and the required gameplay events. |
| A graphics effect is missing | **Rendered** is a viewport mode. Ray tracing, DLSS, and FSR also depend on the program's build features, GPU, drivers, and runtime components. The top-bar **Features** menu lists options declared by the current project. |
| A build waits on a file lock | Check the command and cache directory in the project log. Wait for other builds sharing that directory or stop a duplicate task you started. See [build directories](./config.md#resources-and-writable-directories). |

[↑ Contents](./index.md#feathrise-editor-user-guide)
