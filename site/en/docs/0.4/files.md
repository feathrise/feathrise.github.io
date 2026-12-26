# Files, Assets, and Documents

## Organize Files and Preview Assets

In **Files**, filter by name or type. Switch between list and thumbnail views in asset folders. Right-click to bookmark a file or folder, or use the recent items list to revisit a location. Right-click a folder and choose **New Window** to work in two places side by side. Each window keeps its own folder and filters. Restore minimized windows from the status bar. If files created in another program are missing from the list, use **Refresh** or `F5`.

| Task | How to do it |
| --- | --- |
| Inspect a model | By default, click a GLB for details and a small preview on the right. Scroll to zoom, right-drag to rotate, and middle-drag to pan. Expand the file to pick a clip. Double-click the model to open a separate GLB tab. |
| Review images and audio | Open an image, scroll to zoom, and drag to pan. Open an audio file, press play, and drag the playhead to audition a section. Adjust the volume, pause, or stop playback. |
| Create and organize | Right-click empty space in the destination folder and choose **New**. Drag between windows to move files. Hold `Ctrl` to copy the saved version. If names collide, check the options to keep both, skip, or stop. On Windows, deleting from the file browser asks for confirmation and uses the Recycle Bin. |
| Use external tools | Right-click to copy a relative or absolute path, reveal the file, or open an installed code editor. You can also [edit a model in Blender](./modeling.md#edit-a-mesh-in-blender). |

## Find References and Repair Missing Assets

1. **Check uses before moving.** Right-click one asset and choose **View References** (查看引用). The central **Asset References** tab lists files that refer to it directly. Click a text result to jump to it. The query finds direct paths in scene placements, animation controllers, configuration files, and project Rust sources. Check dynamically constructed paths and internal model dependencies separately before deleting an asset.
2. **Review a move or rename.** Check the new path, affected files, and match counts. Confirm to update supported scene, preset, and animation controller references together. **Move files only** (仅移动文件) leaves the old paths in place. Check paths in handwritten code and plain text separately.
3. **Reconnect a missing file.** Click **Check Missing Assets** (缺失检查) on the **Files** toolbar to inspect scene and configuration references. For an entry with **Relink** (重新关联), choose a replacement inside the project asset root. Review the preview, confirm, and run the check again. If a reference needs `#Scene0` or `#Mesh0/Primitive0`, the replacement GLB must contain that resource.

Resolve unsaved changes in affected scenes and documents first. If the original file, replacement, or references change during review, run the query again before confirming.

## Edit Text and Replace Across Files

Open a text, Markdown, JSON, or source file in a central tab. Preview and editing share a draft. Click or drag in the code minimap to jump to a section. For JSON, use **Format** to tidy the document and **Go to Error** to find a parse failure.

- **One file** — `Ctrl+F` finds text. `Enter` and `Shift+Enter` step forward and back. `Ctrl+H` replaces text. Match case, match whole words, or restrict the search to a selection. Press `Ctrl+G`, enter a line number starting at 1, and press `Enter`. `Esc` closes the navigation bar.
- **Asset folders** — Press `Ctrl+Shift+F` for content search. Choose all assets or the current folder and optionally filter by type, such as `json` or `*.wgsl`. Enter a query and press Enter. Enter replacement text or leave it blank to delete the matches. Open **Preview Replacements**, click **Update Preview**, then review the changes before replacing one match, the current file, or checked files. Batch replacement affects only listed matches.
- **Review and save** — Replacements change drafts first. Undo, redo, or save the batch. In a document, `Ctrl+S` saves the active file and `Ctrl+Shift+S` saves all document drafts. Check batch details for failures. If the editor reports a disk change, choose **Keep Draft** (保留草稿) while you compare versions before deciding whether to reload.

[↑ Contents](./index.md#feathrise-editor-user-guide)
