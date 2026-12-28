# Play a one-shot sound

Use a 90 ms tone to verify when playback starts, then replace it with an OGG file from your project. Start <a href="/examples/0.4/gate.rs" download>gate.rs</a> using [character controls](./character.md). Expect one sound on entry and silence while stationary or leaving.

## Reuse a short tone

<<< @/public/examples/0.4/gate.rs#audio

| API | Lifetime |
| --- | --- |
| `Pitch::new(660.0, Duration::from_millis(90))` | The startup system creates a fixed-frequency sound without an external file |
| `Assets<Pitch>::add` | Returns the handle stored by `GateTone`. Each entry clones only the handle |
| `AudioPlayer(handle)` | Starts one playback for this source. Use the tuple constructor for `Pitch` |
| `PlaybackSettings::DESPAWN` | Removes the audio entity after playback finishes. Use a separate entity so the player or sensor stays alive |

`Volume::Linear(0.12)` sets the initial linear gain. Checking `entries.is_changed()` and a nonzero count filters out startup and standing still. This plays at most one sound per update. To hear each of several entries in a single frame, handle individual entry events.

## Use your own OGG file

Place a short effect you have permission to use at `examples/minimal_project/assets/audio/entry.ogg`. Make two edits in `gate.rs`.

1. Change `hud, tone` to `hud` in the `Startup` tuple. Remove the unused `audio::Volume` and `std::time::Duration` imports.
2. Replace the entire `audio` section, including `GateTone`, `tone` and the old `chime`, with <a href="/examples/0.4/ogg_chime.rs" download>ogg_chime.rs</a>. Keep `chime` in `Update`. Run `cargo run --locked --example gate` again in the same project directory.

<<< @/public/examples/0.4/ogg_chime.rs

`AssetServer::load` takes a path relative to the primary asset root. For a sound file, use `AudioPlayer::new`. Playback starts once the asset is ready. To reduce first-use latency, keep a `Handle<AudioSource>` from startup as in the `GateTone` example.

## Diagnose silent or repeated sounds

- **The count stays the same.** Check [sensor events](./collision.md). Leave the pad fully before trying again.
- **The counter and tone work but the file is silent.** Check case, encoding and asset logs. Start the path with `audio/` and omit the `assets/` prefix.
- **The count increases but both sources are silent.** Check startup logs for device diagnostics. Use `AudioSink` to adjust gain or pause active playback. Changing initial `PlaybackSettings` leaves active sounds unchanged.

This example plays effects in the game. [Movie export](../docs/0.4/export.md) uses the soundtrack selected in the export window.
