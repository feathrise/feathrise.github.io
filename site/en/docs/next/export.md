# Deliver a Project or Video

## Export a Project

1. Open **Details → Save files** on the status bar to [check and save](./shortcuts.md#check-which-files-will-be-saved) the scenes, models, and source files you want to distribute. On Windows, open **Project → Export Project…**. The export dialog reminds you that it reads saved project content. Unsaved edits stay in the editor even if you have previewed them.
2. Choose the output location. The default is `output/` under the project root. **Export settings are independent of the preview settings in the top bar.** The first export defaults to external assets, Release, Cargo, and the project's default features. Later exports restore the last choices for that project.
3. Choose how to package assets, check the build profile and features, and click **Start Export**. Open the new `<project-name>-<version>-build-<number>/` directory and run the program to check the result.

| Asset mode | What the build contains |
| --- | --- |
| External assets (外置资产) | Asset folders sit beside the executable so you can inspect and replace individual files. |
| Embed in executable (嵌入程序) | The executable contains the assets. There is no separate asset folder. Requires the SDK's `embedded_assets` feature. |
| Incremental PAK (PAK 增量资产包) | The first export creates a base pack. For the same output location, project name, and version, a valid previous PAK build lets the exporter write only new or modified files into a patch pack. It copies forward the older packs still in use. Requires the SDK's `asset_pak` feature. |

All three modes check published scenes, the selected startup scene, and the subscenes and models they use. If an animation target has no scene path, open the GLB named in the message, check the object, save, and export again. Resolve any invalid node, sampler, or resource references first. Export leaves the source files unchanged.

If export reports a missing model, image or `.bin` file, check the path in the message. Keep linked files under the same registered asset root as the model and use relative paths. Save the corrected references and export again.

**Distribute the entire directory from the current build.** PAK patches depend on the index and base pack in that directory. PAK files are uncompressed and unencrypted. At startup, games with embedded or PAK assets validate and unpack the assets. The system temporary directory must be writable and have enough free space. Canceling or failing a check preserves earlier valid builds.

The project needs a version 2 descriptor and a `saved-world v1` entry point. A standard Windows MSVC export statically links the C runtime and checks both regular and delay-loaded imports of the executable and bundled DLLs. Target machines need a compatible graphics driver and can run the build without installing the Visual C++ Redistributable. DLSS or FSR frame generation still requires its respective native runtime components when enabled.

## Export a Video

Save the scene and [cinematic](./cinematics.md#create-a-cinematic), then click **Export Video…** (导出视频…) at the bottom of the cinematic timeline. The editor records the scene and cinematic subtitles as an H.264 video in an MP4 file. To distribute a playable game, see [Export a Project](#export-a-project).

1. Click **Browse…** next to the output file and select a folder and filename in the **Save As** dialog. The default filename is the cinematic name plus `.mp4`. You can also enter a path directly. If the file exists, change the name or enable **Allow Overwrite** (允许覆盖).
2. Check the scene ID. It defaults to the open scene. Clear it to use the project's startup scene.
3. Check the frame size and frame rate. The defaults are `1920x1080` and 30 frames per second. Width and height must both be positive even numbers.
4. Open **Advanced Settings** (高级设置) to specify a subscene instance, dialogue hold time, Yarn choices, soundtrack file, or FFmpeg path. Click **Export MP4** (导出 MP4).
5. Once the export finishes, check the duration, frame count, and output path. Click **Show in Folder** (在文件夹中显示) to open the directory with the new MP4 selected.

### Configure Dialogue, Branches, and Music

- **Dialogue timing.** Lines with **Wait for Dialogue** enabled stay on screen for two seconds each by default. Adjust the hold time per line in seconds under **Advanced Settings**.
- **Yarn choices.** When the export reaches an unspecified choice, the panel lists the available options. Select one to continue recording. It applies only to this export. To specify a choice in advance, enter `{"拜师:1":"接受"}` in the Yarn branch JSON field. Here `拜师` is the line ID on the dialogue track, `1` identifies the first choice group in that dialogue, and `接受` means “Accept.” Values match stable line IDs first. Unique display text also works.
- **Soundtrack.** The selected music file supplies the video's only audio track. It starts at the beginning of the video. The encoder trims longer tracks and pads shorter ones with silence. Leave the field empty for silent video.

### Track Progress and Troubleshoot Exports

The task window shows the stage, elapsed time, and latest output. During project preparation it reports any Cargo file lock wait. Capture progress counts frames read back from the GPU. Encoding progress shows the encoded frame count and percentage. Click **Expand Task Log** (展开任务日志) for build and tool output.

The editor runs the project in a separate process and captures each frame through the project's main camera. Movie time advances only after the frame is read back, so machine speed does not affect the video's duration. Individual PNG frames use space in the system temporary directory until the export finishes or is canceled.

- **Cancel or retry.** Click **Cancel Export** or press `Esc`. Cancellation, frame readback errors, and encoding failures preserve the previous output file. After a failure, check the log and choose **Back to Settings** (返回设置) or **Retry Export** (重新导出).
- **Unsupported capture protocol.** The project executable must support movie protocol v1. During local source development, new projects inherit the editor's configured local SDK and patches. For an existing project, check its own Cargo dependencies and rebuild with a compatible SDK. See [SDK Sources](./config.md#sdk-sources).
- **Missing encoder.** Export requires FFmpeg with `libx264`. Enter the full executable path under **Advanced Settings** or set `FEATHRISE_FFMPEG`. The panel path takes precedence. A Windows single-file build with FFmpeg bundled extracts it on the first export and reuses the current user's cache. Without an explicit path, a Windows source build checks `D:/SDK/ffmpeg/bin/ffmpeg.exe` and then `PATH`. In-game cinematic playback works without FFmpeg.

[↑ Contents](./index.md#feathrise-editor-user-guide)
