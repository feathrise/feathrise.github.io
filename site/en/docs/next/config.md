# Configuration and File Locations

## SDK Sources

| What you are configuring | Where dependencies come from |
| --- | --- |
| The editor built from local source | `feathrise/.cargo/config.toml` automatically reads `.cargo/local-dev.toml`. Local development uses the sibling `feathrise_runtime/` and `feathrise_patches/` directories with the separate lockfile `.local/sdk/Cargo.lock`. See [Local Development Across Repositories](https://github.com/feathrise/feathrise/blob/main/README.en.md#local-development-across-repositories). |
| New projects | A source build inherits the active local SDK and patch paths. Without a local override, it uses the sources and lockfile from the [empty project template](https://github.com/feathrise/feathrise/blob/main/templates/empty/Cargo.toml). The single-file editor uses the template and lockfile embedded at packaging time. |
| Existing projects | Each project uses its own `Cargo.toml` and `Cargo.lock`. Changing the editor's new-project settings leaves existing projects unchanged. |

**`sdk-source.toml` affects only projects created afterward.** If the editor already uses the local paths you want, no extra file is needed. To specify other sources for new projects, copy the [local source example](https://github.com/feathrise/feathrise/blob/main/sdk-source.local.example.toml) to the editor source root or next to the executable and name it `sdk-source.toml`.

```toml
format = 1
[source]
kind = "path"
path = "../feathrise_runtime"
patch_path = "../feathrise_patches"
```

Relative `path` and `patch_path` values resolve from the configuration file's directory. The new project records absolute paths. Feathrise checks the local SDK, the matching patches, and the Bevy version. If the configuration is invalid or a path is missing, correct the reported issue before creating the project again.

- With `kind = "git"`, specify the SDK using `git` and either `tag` or a full `rev`. For a separate patch repository, use `patch_git` and either `patch_tag` or a full `patch_rev`.
- With `kind = "registry"`, set `version` to a published SDK version with scene support. Specify the matching patch repository using `git` and either `tag` or a full `rev`.

Use one tag or revision per repository. When the sources match the template, Feathrise reuses its lockfile. For changed sources, it preserves compatible locked versions and runs `cargo fetch` to resolve the changes. Local paths use the offline cache. Git and registry sources can use the network.

## Resources and Writable Directories

The editor embeds tool icons and the linker proxy source at build time. Source builds read the empty template and initial lockfile from `templates/empty`. Directory distributions read the same path beside the executable. A single-file build uses the embedded copy. The SDK's `default_font` supplies the Chinese font. Projects can specify their own font. Brand images and the Windows icon are embedded only when a branding directory is provided at build time.

When you move the executable, it validates and extracts resources to `%LOCALAPPDATA%/Feathrise/resources/<digest>/` before opening a window. The resource cache excludes SDK source configuration and user projects. Set `FEATHRISE_EDITOR_ROOT` to specify an external resource root. The same validation applies.

The editor builds in its own `target/` directory. When the editor opens, runs, or previews a project, builds default to `target/` under that project's root. Hot reload and export reuse that directory. Projects have separate build outputs. To override the cache, an explicit `--target-dir` takes priority over `CARGO_TARGET_DIR`. Feathrise resolves the override to an absolute path at startup. Existing caches stay in place.

On Windows, [recovery after an unexpected exit](./projects.md#if-the-game-or-editor-quits-unexpectedly) uses the following locations. Keep the original paths and any custom filenames while troubleshooting.

- `%LOCALAPPDATA%/Feathrise/DraftRecovery/` holds copies of unsaved drafts, grouped by project ID, project folder and asset root. Run and Export ignore these copies.
- `%LOCALAPPDATA%/Feathrise/SceneSave/` holds local records for scene saves. Feathrise checks these against `.feathrise-save/manifest.jsonl` under the project's asset root. Copying the project folder alone leaves the local records behind.

When you run `cargo run` from source, personal settings live in `.feathrise/` under the working directory at launch. Launch from each worktree's own directory to keep its settings separate. Packaged builds use `.feathrise/` in the current user's home directory, which is `%USERPROFILE%\.feathrise\` on Windows.

```text
.feathrise/editor.json         Default project directory, recent projects, and Windows main window state
.feathrise/editor.author.json  Authoring interface preferences
```

The main window and the authoring window share a settings directory for each launch. Global authoring plugins live in `~/.feathrise/plugins/`, where `~` is the user's home directory.

Each window loads its own settings. Missing files use defaults. If a file is damaged, Feathrise preserves it and reports the problem.

Set `FEATHRISE_PREFERENCES_FILE` to choose a settings file for this launch. Authoring preferences use the corresponding `.author.json` file. The default project directory is a separate setting, initially `~/feathrise`.

On Windows, a normal exit saves the main window's size, position, and maximized state for the next launch. If a monitor is disconnected or its resolution changes, Feathrise moves off-screen windows back into the visible workspace.

Development builds may depend on Bevy or Rust dynamic libraries. On Windows, install the matching MSVC runtime as needed. Check the runtime components for FSR or DLSS if you enable them.

[↑ Contents](./index.md#feathrise-editor-user-guide)
