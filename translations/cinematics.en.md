# Play cinematics from a project

Store version 1 `*.cinematic.json` assets under the main asset root. The SDK indexes IDs in the background at startup and reports duplicates. See `examples/minimal_project/assets/cinematics/studio.cinematic.json`. Keys use seconds, transforms use translation, quaternion rotation and scale, and the camera field of view is vertical in degrees.

## Request a sequence

Add the following action to a [project rule](./project-rules.md).

```json
{ "request": "cinematic.play", "target": "minimal.studio" }
```

Use `ProjectVariables::event_in_instance` to retain the origin when different subscene instances play the same sequence. Mark the main camera with `PrimarySceneView`. Actions bind to stable placement IDs after the instance is ready. On successful completion the SDK emits `cinematic.finished` with the sequence ID.

## Customize playback

The SDK director handles requests, subtitles and variable updates. Games that own dialogue, quests or saves can register `GameDirectorProvided` and pass `FrameData` to `CinematicFrame`. Match the ticket and time in `CinematicPresentation` to confirm what was shown.

## Export a movie

The editor launches the game with `FEATHRISE_CINEMATIC_EXPORT_JOB` set. The SDK checks the project, asset location and saved content before capturing frames. A Yarn integration supplies `MovieYarnProvider` and resolves dialogue using a private copy of the variables. Disable autosaves and other player-facing persistence in export mode.
