# Projects and Viewport Modes

## Run Your First Scene

1. On the start page, choose **New Project…** and select **Perspective 3D** or **Top-Down 3D** as your initial view. The empty project includes a free camera. You create the scenes and game content. To open an existing project, select its directory or `feathrise.toml`.
2. Open **Scenes** on the left, create a scene, and choose **Use Current Scene as Startup Scene**. The project will open this scene when launched on its own.
3. Switch to **Scene Tree**, right-click **Main Scene · scene.glb**, and choose **New → Cube**. Select the cube, press `Tab` to edit its mesh, then press `3` for face mode.
4. Select a face, drag an arrow on the move gizmo, and release inside the viewport to confirm. Press `Tab` to return to object mode and `Ctrl+S` to save the scene.
5. In **Editor 3D**, click **Run**. In the [empty project](https://github.com/feathrise/feathrise/blob/main/templates/empty/README.md), move with `WASD`, descend with `Q`, and ascend with `E`. Hold the right mouse button to look around. Hold left `Shift` to move faster, use the wheel to adjust speed, and press `M` to toggle mouse lock.

Building on Windows requires Rust, Cargo, the MSVC build tools, and the Windows SDK. If a tool is missing or a build fails, [check the build environment and log](#build-options-and-logs). To try unsaved scene edits, see [Run and Preview](#run-and-preview).

## Try a Complete Workflow with a Lift

You can do this exercise in an empty project. Check the result after each step.

1. [Create a first scene](#run-your-first-scene). In object mode, select the cube and reduce its Y scale in **Inspector → Transform** to make a platform. Save and run. Verify that the project opens this scene.
2. [Animate the platform with two keys](./timeline.md#animate-scene-objects). Choose **Once** and keep **Manual Play** enabled. Play the clip on the timeline to check that the lift rises from ground level and stops at the top.
3. [Draw an animation trigger](./interaction.md#draw-an-animation-trigger), save the scene, and run the project. Move the free camera into the region from outside. Stay inside until the lift reaches the top. Leave the region and check that the lift returns to its starting position.
4. For a short film, save the scene, [record shots and schedule the scene clip](./cinematics.md#set-up-shots-actions-and-dialogue), preview, and [export an MP4](./export.md#export-a-video). To let others operate the lift, [export a playable project](./export.md#export-a-project).

## Manage Projects and Files

In **Recent Projects**, use **Pin project** to keep a project at the top. The directory suffix and full path distinguish projects with the same name. The default project directory starts at `~/feathrise`. Changing it leaves existing projects in place. When you open a legacy `editor-project.json`, Feathrise validates it, migrates it to `feathrise.toml`, and removes the old file.

In **Open Project…**, the default filter shows manifests and folders leading to them. If a folder is missing, switch to **All** or paste the path in the address bar. The Rust project filter looks for `Cargo.toml`. Selecting it still checks that the containing directory is a valid Feathrise project.

Use the tabs on the left to switch between **Scenes**, **Scene Tree**, and **Files**. In **Scenes**, create or open scenes and organize folders. **Scene Tree** lists objects in the open scene and lets you add other scenes as subscenes. **Files** shows files and assets on disk.

In the docked file browser and floating file windows, click to select. Double-click or press `Enter` to open a file or enter a folder. Use **Click ▼** next to the path in the docked browser to choose single- or double-click behavior separately for files and folders. Both browsers use the same settings. Click **↑** to go up one level.

Under **Settings → General → Wheel Scroll Step**, enter a value from 0.2 to 20. Press `Enter` or click elsewhere to apply, or press `Esc` to cancel. You can also drag horizontally with the left mouse button and release to apply. This setting is available on the start page. At the default value of 1, one wheel notch scrolls the docked browser and central text view by 27 logical pixels, a floating file list by three lines, or a thumbnail grid by one row. Touchpads use the pixel deltas reported by the device.

Feathrise saves click behavior in the project's `.feathrise/launch.json`. The wheel setting is a personal preference shared by all projects and the start page.

To locate a scene on disk, look up its ID in `scenes/catalog.scene_catalog.json` under the asset root. Follow the entry's `folder` path relative to that root and open `scene.scene_manifest.json`. New scene folders take their names from the scene name you enter. **Use Current Scene as Startup Scene** writes the selection to `startup.scene.json` at the project root. Opening another tab leaves that setting intact. Preview and export use scene IDs to identify the scene to load.

When you rename a scene that uses `scene.glb`, Feathrise updates the scene catalog, the manifest, and the default scene name inside the GLB together. The folder path and scene ID stay the same. Save any pending mesh edits in the main scene before renaming it. Editing only the notes leaves the GLB untouched.

When you open a scene, the default scene name in `scene.glb` takes priority. If the catalog and manifest still share the same older name, review the notice and save the scene to update both. If those two names disagree or the files change after opening, Feathrise stops the save. Check the project file versions and reopen the scene.

## Project Details and Workspace Settings

- **Name, icon, and description** — Open **Project → Project Settings**. Select a PNG, JPG, or JPEG under a project asset root, check the preview, and save. Recent Projects displays the new name. Windows exports use the saved icon for the launcher. If another program changed the manifest, make a note of your edits before choosing **Reload Project Settings**.
- **Make room** — **Navigation** toggles the left sidebar and **Workspace** toggles the right. **Focus Mode** hides both. Click it again to show both, or click a single sidebar button to open just that side. Reset the layout under **Settings → General** to restore the default widths.
- **Adjust the display** — Choose a theme and UI scale in **Settings → General**. Under **Build Optimization**, show the editor's frame rate, cap it during normal use, or reduce it during builds. The counter measures the editor window.
- **Reassign keys** — In **Settings → Shortcuts**, select an action and press the new combination. Clear conflicting bindings first. Press `Esc` to cancel recording. This guide uses the [default shortcuts](./shortcuts.md#shortcut-reference).

## Manage Authoring Plugins

Choose **Project → Manage Plugins…**, select **Global** or the current project, and click **Install Plugin File…**. Choose a plugin built for your operating system, processor architecture, and editor version. Install files only from trusted sources. They run inside the editor process. Use the same page to update, enable, disable, or remove plugins.

The start page lets you manage global plugins. In an open project, switch scopes and click the directory path to inspect each installation folder. Reopen the project to apply pending changes, or use **Cancel Pending Change** before reopening. Disabling or removing a plugin preserves authoring data. A project plugin takes precedence over a global plugin with the same ID, even if the project copy is disabled or fails to load. If a tool is missing, click **View Plugins** (查看插件) in the notification. Check the scope, status, and reported error. See [Authoring plugins](https://github.com/feathrise/feathrise/blob/main/docs/%E4%BD%9C%E8%80%85%E6%8F%92%E4%BB%B6.md) (in Chinese).

## Run and Preview

| What you want to see | What to do | What the project loads |
| --- | --- | --- |
| The saved project | Choose **Editor 3D → Run**. | A separate process reads the project and startup scene from disk. |
| The current scene draft | Switch to **Project 3D**, wait for the project to be ready, and click **Preview**. | The running project uses the scene draft at the start of preview, including confirmed but unsaved changes to built-in meshes and GLBs edited through the scene. |

`F12` runs or previews according to the current mode. Preview opens in its own window. You can keep editing while it runs. The status bar shows **Preview matches scene draft** only when the project confirms that it has applied the draft.

Suppose a roof is gray on disk. Change it to cyan and start Preview. The roof appears cyan in the game. If you now change it to red in the editor, the status bar shows **Preview again to apply edits**. Use the first button on the preview toolbar to return, then start Preview again to see the red roof. **Preview and Return leave your changes unsaved.** Run and Export still use the gray roof until you save. To ship the red roof, [check which files will be saved](./shortcuts.md#check-which-files-will-be-saved) and save your edits. If you edited a GLB in a separate tab, save it before using the updated model in a scene. Preview reads scene animations from the saved scene GLB. After editing an animation, save the scene and start Preview again.

In the **Project 3D** preview window, use the floating toolbar to show mesh triangles (显示网格) and collision shapes (显示碰撞网格). For example, stand beside a staircase and check that its colliders line up with the steps. Click either button again to hide that overlay. Click **Return** (返回) to resume editing.

**Project 3D** requires an SDK that supports draft synchronization. If the project process exits unexpectedly, restarting it loads the full current draft. Projects that support `scene-tree-v1` also show a read-only hierarchy of window cameras, named lights, and project objects in **Scene Tree**. To pause and resume custom gameplay systems with the simulation, add them to the SDK's `ProjectGameplay` set or use the `project_simulation_active` run condition.

To cancel a **Project 3D** startup build, click **Stop** or switch back to **Editor 3D**. Continue editing once the background task exits. Your draft is preserved. Select **Project 3D** again to restart the build. To cancel a standalone launch while **Editor 3D** is preparing it, click **■ Stop**.

### If the game or editor quits unexpectedly

If only the standalone game launched from **Editor 3D** quits, keep the editor open. Check the scene, standalone GLB, and text tabs for your unsaved changes. Before saving what you want to keep, check whether anyone else has changed the files on disk.

**If the editor also quit, reopen the original project on the same computer under the same user account.** If you were saving a scene, first see [If a scene save is interrupted](#if-a-scene-save-is-interrupted).

1. In **Unsaved changes from your last session**, check the scene IDs, file paths and ages of the copies. For a scene with a custom name, look up its ID in the [scene catalog](#manage-projects-and-files).
2. Choose **Restore**, then open each original scene, standalone GLB or text file from **Scenes** or **Files**. Feathrise reads each draft in the background once its document opens. Wait for the **Draft restored** message before editing. If an external tool changed a file, **[Skipped]** means Feathrise kept both the newer file and the recovery copy. It also skips older copies and leaves any edits you already made in the current session intact.
3. **Check the contents, then press `Ctrl+S` to save the active tab.** Undo and redo history starts fresh. [Check which files were saved](./shortcuts.md#check-which-files-will-be-saved) for each tab.

To inspect the saved versions first, choose **Later** to keep the copies. **Discard… → Discard copies permanently deletes every listed copy, including skipped ones.** Saved files stay unchanged. When you confirm a normal project close, Feathrise clears copies created or restored in this session. Save the changes you want to keep before closing.

After you pause editing for about two seconds, Feathrise tries to write a copy to a [local recovery folder](./config.md#resources-and-writable-directories) in the background. If you keep editing, it tries about every 30 seconds. Large projects and busy background tasks can delay this. Only completed copies are available. Your last few edits may be missing.

Recovery covers scene placements, object folders, Render LOD, scene environment and confirmed edits to standalone GLB and text documents. Unapplied input and poses without keyframes are excluded. Save manually when editing terrain, water, vegetation, portals, scene animation or source models from a scene, or when making changes across files. Only an earlier copy may be available if Feathrise could not capture an edit in full.

### If a scene save is interrupted

Open the original project in the editor first. Before loading a scene, Feathrise checks the files replaced together in a single scene save. If the batch was still unconfirmed, it restores the previous versions and removes files added by that batch. If the batch was confirmed, it keeps the new versions and cleans up temporary files. When Feathrise confirms that the interrupted save has been reconciled, choose **Continue** or review any drafts listed with the message.

This protection covers only the files replaced in that batch. Terrain heights saved separately, asset deletions you confirmed separately and individual saves in other tabs are handled independently. **Save All Drafts** also processes documents separately.

If files changed externally, records are missing or versions cannot be verified, the editor stops opening the project. **Keep the original project, temporary files and backups alongside the affected files, and the [local records](./config.md#resources-and-writable-directories).** Note the paths in the error before investigating. Avoid replacing originals with temporary files. Run and Export can check for pending saves. Only the editor can complete recovery.

## Build Options and Logs

In the top bar, select **Debug** or **Release** and choose **Cargo** or **DX**. Opening, saving, or running an existing project preserves its dependencies, entry point, and controllers.

Open **Features** next to the build profile, choose features from the project's `Cargo.toml`, and click **Apply**. The `default` group starts checked at the top. Features enabled by a group show which group selected them. Clear `default` and apply to build with `--no-default-features`. Manually selected features stay enabled. This also determines whether features such as `raytracing` are active.

Feathrise remembers the selection per project for **Project 3D**, standalone launches, and automatic source builds. Changing features while editing in **Project 3D** rebuilds the project and preserves your draft and undo history.

Choose **Check Build Environment** in the build menu. Open **Project Log** to see the Cargo executable, Rust toolchain, DX source, and any missing tools.

On Windows, if the editor's `PATH` lacks the Rust tools, Feathrise also checks the current Windows `PATH` and the Rustup installation directory. If project creation, a build, or the environment check still reports missing tools, open the [Rust installation page](https://rust-lang.org/tools/install/) from the prompt. Retry after installation.

In **Project Log**, press `Ctrl+F` or click **Find**. Enter `warning` or a crate name to highlight matches and see a count. Use `Ctrl+C` and `Ctrl+V` in the search field, or `Ctrl+C` to copy selected log text. **Previous** and **Next** jump between matches and pause automatic scrolling.

| Choose a build profile and tool | Choose the features to enable |
| --- | --- |
| ![Debug and Cargo selected in the build menu](/media/project-3d-build-menu.webp) | ![Project features and how they were enabled](/media/project-3d-cargo-features.webp) |

## Build and Apply Code Changes

1. Enable **Auto-build** in the build menu. It defaults to off and is remembered per project. Starting with the next source save, the status bar shows build progress. Saving project source files in an external editor works too.
2. Open **Issues** in the status bar. Click a compiler error to jump to its file, line, and column. If there is no line number, click the diagnostic to read the original message. Diagnostics refer to the saved version. Check nearby code if your draft has changed since then. A failed build leaves the running version in place.
3. A successful full build waits for your confirmation. Click **Apply and Restart** in **Editor 3D** or **Apply and Restart Preview** in **Project 3D**. Scene drafts and undo history survive the restart. The game starts over.

For a **Project 3D** session that supports function patches, select Debug and DX. In the empty project, change only the number returned by `walk_speed` or `run_speed` in `src/controller.rs`. Both functions are registered in `Cargo.toml`. If preview is running, click **Return** first. When **Apply Hot Reload** appears, click it. Preview again and check the new speed from your previous position. Expect a full build and restart for changes to signatures, system registration, dependencies, or build features.

[↑ Contents](./index.md#feathrise-editor-user-guide)
