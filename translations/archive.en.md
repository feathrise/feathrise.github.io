# Feathrise @release

::: warning Archived edition
This English companion summarizes the [original Chinese manual](/docs/@edition/) for @release. The interface and build configuration have changed in later releases.
:::

## Projects and viewport modes

On the start page, create a project or open a directory or `editor-project.json`. The default project location is `~/feathrise`. Changing it leaves existing projects in place. Choose an angled or top-down view and use the free camera in the empty project. Add your own assets, controls and gameplay.

<!-- scene -->
You can also open `feathrise.toml`. Pin frequently used projects in the recent list. Use **Scenes** to create a scene, **Scene Tree** to organize its objects and subscenes, and **Project** to browse files. Setting a startup scene writes `startup.scene.json`. The project opens that scene independently of your open tabs.
<!-- end -->
- **Editor 3D** uses the editor's world. Run starts the saved project separately.
- **Project 3D** uses a persistent project viewport. Preview and Return transfer control after the full draft has been applied. Stop Build requests cancellation and keeps the draft.

The editor owns the documents, undo history and saves. To pause and resume gameplay with the viewport, put game systems in `ProjectGameplay` or run them with `project_simulation_active`.
<!-- scene -->
Use the Features menu next to Debug/Release to select Cargo features per project. Before building, check the build environment. Press `Ctrl+F` in the project log to find warnings or a crate name.
<!-- end -->

## SDK source

New projects read `sdk-source.toml` from the source root or next to the executable. Existing projects keep their Cargo manifest and lockfile.
<!-- legacy -->
The published configuration uses a registry SDK and a fixed patch revision. Cargo needs network access on first use. This is the recipe from the original release.

@registry

For a local checkout, set both paths explicitly. The 0.2 source workspace uses the local SDK manifest to select the Bevy version.
<!-- end -->
<!-- scene -->
The default is the Cargo manifest and lockfile in the template. The packaged executable uses its embedded template. The first build needs Rust, MSVC and the Windows SDK. For local development, use a compatible Bevy 0.20.1 scene SDK and the matching patches.
<!-- end -->
@local

Paths resolve from the configuration directory. Generated projects record absolute paths. For a Git source, specify `git` and `rev` for the SDK and `patch_git` and `patch_rev` for its patches. Local sources use the offline Cargo cache.

## Project export

On Windows, choose **Project → Export Project**. The editor uses the selected Debug/Release profile and copies the saved scene, registered assets and build to `output/` or another folder. Save pending edits first. Export needs a v2 descriptor and a `saved-world v1` entry.

Move the entire folder to the target machine. Standard MSVC exports statically link the C runtime. Install a suitable graphics driver and any native runtimes required by the enabled DLSS or FSR features. Cancellation or a failed dependency check keeps the previous valid package.
<!-- scene -->
## Edit a mesh in Blender

Right-click a cube, plane, editable mesh or whole GLB placement in the scene tree and open it in Blender. Press `Ctrl+S` there to export and reload the model in Feathrise. Check collision in the Inspector and save the scene. Save a separate Blender source file to keep modifiers after the session.

Mesh editing and rigging share the bundled exporter for the current session. Set the Blender executable in general settings or use automatic detection. A startup override takes precedence.
<!-- end -->
<!-- legacy -->
## Optional Blender terrain sync

Saving terrain normally writes the GLB alone. For Blender synchronization, set `FEATHRISE_BLENDER_TOOLS_DIR` to an absolute directory containing both `从GLB生成同名Blend.py` and `Blender保存时自动导出GLB.py`. The tools are optional and must be supplied locally. With no usable toolchain, the editor leaves an existing Blender file untouched.
<!-- end -->

## Resources and writable files

The editor verifies its embedded resources under `%LOCALAPPDATA%/Feathrise/resources/`. Each project uses its own `target/` for builds, hot reload and export unless a target directory is explicitly selected.

- `~/.feathrise/editor.json` stores the project directory and recent projects.
- `~/.feathrise/editor.author.json` stores author preferences.
- `~/.feathrise/plugins/` holds global authoring plugins.

On Windows, `~` is your home directory. Existing preferences are copied from older locations if needed. An explicit `FEATHRISE_PREFERENCES_FILE` selects a separate configuration with its own author preferences.
