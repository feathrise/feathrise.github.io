# Files, Assets, and Documents

## Organize Files and Preview Assets

In **Files**, filter by name or type. Switch between list and thumbnail views in asset folders. Right-click to bookmark a file or folder, or use the recent items list to revisit a location. Right-click a folder and choose **New Window** to work in two places side by side. Each window keeps its own folder and filters. Restore minimized windows from the status bar. If files created in another program are missing from the list, use **Refresh** or `F5`.

| Task | How to do it |
| --- | --- |
| Inspect a model | By default, click a GLB for details and a small preview on the right. Scroll to zoom, right-drag to rotate, and middle-drag to pan. Expand the file to pick a clip. Double-click the model to open a separate GLB tab. |
| Review images and audio | Open an image, scroll to zoom, and drag to pan. Open an audio file, press play, and drag the playhead to audition a section. Adjust the volume, pause, or stop playback. |
| Create and organize | Right-click empty space in the destination folder and choose **New**. Drag between windows to move files. Hold `Ctrl` to copy the saved version. If names collide, check the options to keep both, skip, or stop. On Windows, deleting from the file browser asks for confirmation and uses the Recycle Bin. |
| Use external tools | Right-click to copy a relative or absolute path, reveal the file, or open an installed code editor. You can also [edit a model in Blender](./modeling.md#edit-a-mesh-in-blender). |

## Check Model Statistics

Click a GLB or glTF file to see its properties on the right. In a GLB tab, select the file root and expand **File Information**. The figures cover the whole saved file, including other scenes and unattached resources. Unsaved edits are excluded. After replacing a file externally, click **Refresh** in the sidebar or press `F5` in the file window, then click the file again.

- **Look for mesh reuse.** **By definition** counts each primitive in each mesh once. **By node** counts it once for each node using the mesh. If two nodes share a mesh with 2 primitives and 3 triangles, the node totals are 4 primitives and 6 triangles. A node shared across scenes counts once. Start with the mesh that contributes the most triangles across nodes.
- **Check vertices and indices.** Several primitives can share one set of positions. The distinct `POSITION` accessor count includes those vertices once. Topology estimates use the index count for indexed primitives and the vertex count otherwise. Triangles, line segments, and points are counted separately. Degenerate faces are included.
- **Check shared resources.** Material references come from the primary material on each primitive. Texture references come from material slots. Image references include primary and fallback sources. Each table includes unattached definitions. **Reused** counts items referenced at least twice.
- **Check skinning and animation.** **Skins** counts skin definitions. **Skinned nodes** counts nodes that reference a skin. A joint shared by multiple skins counts once. Animation-only files also show the number of clips and channels.

File size covers the selected file alone. External images and buffers are separate. These figures cannot predict GPU memory use, frame rate, or GPU time. If a reference cannot be read, check the indicated entry and refresh.

## Batch Rename GLB Content

1. Double-click a GLB to open its own tab. In the content tree, use **Ctrl** to add items or **Shift** to select a range. Right-click a selected row and choose **Batch Rename…**. An item shared by several scenes appears once.
2. Check the **Original ID** and **Original Name**, then edit **New Name** in each row. To apply a prefix or suffix to every original name, enter it and click **Preview from Original Names**. This replaces manual changes in the table.
3. After editing, click **Check Names**. The table scrolls to the first conflict. Resolve blank or duplicate names in the **Conflict** column and check again. You can swap two names in one operation. Joints and nodes share a case-insensitive namespace. If a joint is locked, cancel and unlock it or select a different set of items.
4. Click **Confirm Rename** to update the draft. Undo or redo changes the entire batch. Save to write the GLB. Cancelling or changing the selection discards the preview.

You can rename nodes, joints, skins, animations, materials, textures, images, and cameras. Shared resources, joint bindings, and animation targets keep their identities. Check scripts and other external references that look up joints or sockets by name. To rename a file on disk, use **Files** and review the affected references.

## Duplicate Several Animations in One GLB

Select a clip in the content tree of an open GLB tab. Use **Ctrl** to add clips or **Shift** to select a range. Wait for the selection to update, then click **Duplicate Selected Clips** in the properties panel. If the button is missing, check for groups or other items in the selection.

- The editor appends copies to the draft in file order, preserving events and read-only tracks. It adds the suffix `副本` (copy) even in English. If `Slash 副本` already exists, duplicating `Slash` creates `Slash 副本 2`.
- Click **Cancel Duplication** or press `Esc` to stop. While you’re composing text, your input method handles `Esc` and duplication continues. A cancellation or failure leaves no partial copies.
- Once the task ends, address any reported problem and click **Retry Duplication** if the draft and selection are unchanged. If you reloaded the file or changed the selection, select the clips again and start a new duplication.
- Undo or redo affects the entire batch. Play the copies to check them, then save to update the current file.

## Find References and Repair Missing Assets

1. **Check uses before moving.** Right-click one asset and choose **View References** (查看引用). The central **Asset References** tab lists files that refer to it directly. Click a text result to jump to it. The query finds direct paths in scene placements, animation controllers, configuration files, and project Rust sources. Check dynamically constructed paths and internal model dependencies separately before deleting an asset.
2. **Review a move or rename.** Check the new path, affected files, and match counts. Confirm to update supported scene, preset, and animation controller references together. **Move files only** (仅移动文件) leaves the old paths in place. Check paths in handwritten code and plain text separately.
3. **Reconnect a missing file.** Click **Check Missing Assets** (缺失检查) on the **Files** toolbar to inspect scene and configuration references. For an entry with **Relink** (重新关联), choose a replacement inside the project asset root. Review the preview, confirm, and run the check again. If a reference needs `#Scene0` or `#Mesh0/Primitive0`, the replacement GLB must contain that resource.

A file name can contain `#`. In `Gate#Blue.glb#Scene0`, the file is `Gate#Blue.glb` and the final `#Scene0` selects a scene inside it. If the preview warns that the new name would point to a different file, choose another name. After **Move files only**, repair the old references manually.

If a GLB or glTF uses separate images or `.bin` files, check those files before moving it. When you choose to update references, the editor recalculates relative paths from the model’s new location. To copy between asset roots, copy a folder containing both the model and its dependencies. Copy the entire project if the model still depends on scenes or controllers from that project.

Resolve unsaved changes in affected scenes and documents first. If the original file, replacement, or references change during review, run the query again before confirming.

## Locate an Issue in Its Source File

Open **Issues** in the status bar and choose **Check References**. If two courtyards use the same missing gate model, you will see one group. Select it and use **Previous** and **Next** to review each scene, placement, and field.

Choose **Locate** to select the placement in the current scene. For another scene, the editor opens its main GLB file and selects the node that stores the reference. You can inspect the source even if the missing model prevents the scene from loading. If there is no exact target, check the source file and original message in the details.

Restore the model or fix its references in the original tool. Save your changes and check again. Review any partial results or items marked **Recheck needed**. Opening Issues leaves your files untouched.

Issues also shows save errors, compiler diagnostics, and unresolved issues for each GLB you checked. If a save fails, compare the document with the file on disk before retrying in the original tool. While a health check is current, you can locate the affected resource or choose **Recheck GLB**. After changing files or selections, return to the relevant GLB and run its health check again. Checking a different model leaves the first model’s issues in the list.

## Edit Text and Replace Across Files

Open a text, Markdown, JSON, or source file in a central tab. Preview and editing share a draft. Click or drag in the code minimap to jump to a section. For JSON, use **Format** to tidy the document and **Go to Error** to find a parse failure.

- **One file** — `Ctrl+F` finds text. `Enter` and `Shift+Enter` step forward and back. `Ctrl+H` replaces text. Match case, match whole words, or restrict the search to a selection. Press `Ctrl+G`, enter a line number starting at 1, and press `Enter`. `Esc` closes the navigation bar.
- **Asset folders** — Press `Ctrl+Shift+F` for content search. Choose all assets or the current folder and optionally filter by type, such as `json` or `*.wgsl`. Enter a query and press Enter. Enter replacement text or leave it blank to delete the matches. Open **Preview Replacements**, click **Update Preview**, then review the changes before replacing one match, the current file, or checked files. Batch replacement affects only listed matches.
- **Review and save** — Replacements change drafts first. Undo, redo, or save the batch. In a document, `Ctrl+S` saves the active file and `Ctrl+Shift+S` saves all document drafts. Check batch details for failures. If the editor reports a disk change, choose **Keep Draft** (保留草稿) while you compare versions before deciding whether to reload.

[↑ Contents](./index.md#feathrise-editor-user-guide)
