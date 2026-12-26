---
search: false
---
# Feathrise 0.2.0-preview.1

::: warning Archived edition
This English companion summarizes the [original Chinese manual](/docs/0.2/) for 0.2.0-preview.1. The interface and build configuration have changed in later releases.
:::

## Projects and viewport modes

On the start page, create a project or open a directory or `editor-project.json`. The default project location is `~/feathrise`. Changing it leaves existing projects in place. Choose an angled or top-down view and use the free camera in the empty project. Add your own assets, controls and gameplay.

- **Editor 3D** uses the editor's world. Run starts the saved project separately.
- **Project 3D** uses a persistent project viewport. Preview and Return transfer control after the full draft has been applied. Stop Build requests cancellation and keeps the draft.

The editor owns the documents, undo history and saves. To pause and resume gameplay with the viewport, put game systems in `ProjectGameplay` or run them with `project_simulation_active`.

## SDK source

New projects read `sdk-source.toml` from the source root or next to the executable. Existing projects keep their Cargo manifest and lockfile.

The published configuration uses a registry SDK and a fixed patch revision. Cargo needs network access on first use. This is the recipe from the original release.

```toml
format = 1
[source]
kind = "registry"
version = "0.1.0"
bevy_version = "0.19.1"
git = "https://github.com/feathrise/feathrise_patches.git"
rev = "3c251d3530980b66e49b4748769db36ae9c6bd5a"
```

For a local checkout, set both paths explicitly. The 0.2 source workspace uses the local SDK manifest to select the Bevy version.

```toml
format = 1
[source]
kind = "path"
path = "../feathrise_runtime"
patch_path = "../feathrise_patches"
```

Paths resolve from the configuration directory. Generated projects record absolute paths. For a Git source, specify `git` and `rev` for the SDK and `patch_git` and `patch_rev` for its patches. Local sources use the offline Cargo cache.

## Project export

On Windows, choose **Project → Export Project**. The editor uses the selected Debug/Release profile and copies the saved scene, registered assets and build to `output/` or another folder. Save pending edits first. Export needs a v2 descriptor and a `saved-world v1` entry.

Move the entire folder to the target machine. Standard MSVC exports statically link the C runtime. Install a suitable graphics driver and any native runtimes required by the enabled DLSS or FSR features. Cancellation or a failed dependency check keeps the previous valid package.

## Optional Blender terrain sync

Saving terrain normally writes the GLB alone. For Blender synchronization, set `FEATHRISE_BLENDER_TOOLS_DIR` to an absolute directory containing both `从GLB生成同名Blend.py` and `Blender保存时自动导出GLB.py`. The tools are optional and must be supplied locally. With no usable toolchain, the editor leaves an existing Blender file untouched.

## Resources and writable files

The editor verifies its embedded resources under `%LOCALAPPDATA%/Feathrise/resources/`. Each project uses its own `target/` for builds, hot reload and export unless a target directory is explicitly selected.

- `~/.feathrise/editor.json` stores the project directory and recent projects.
- `~/.feathrise/editor.author.json` stores author preferences.
- `~/.feathrise/plugins/` holds global authoring plugins.

On Windows, `~` is your home directory. Existing preferences are copied from older locations if needed. An explicit `FEATHRISE_PREFERENCES_FILE` selects a separate configuration with its own author preferences.
