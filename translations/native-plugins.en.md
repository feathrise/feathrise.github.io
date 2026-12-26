# Build a native authoring plugin

The SDK's `feathrise_plugin_api` crate supplies the C table, snapshots, request types and metadata tools. It can build independently of Bevy and the editor implementation. Start with `examples/native_plugin` in the SDK repository.

## Build and inspect

1. Reference the matching `feathrise_plugin_api` source by path under both `[dependencies]` and `[build-dependencies]`.
2. Implement `NativeTool`. In `build.rs` call `write_plugin_metadata` and export the table and matching metadata with `export_plugin!(Tool, embedded)`.
3. Build for the editor's platform and architecture. Run the following command from the matching SDK root, replacing the sample path.

```powershell
cargo run --locked -p feathrise_plugin_api --features reader --bin feathrise-plugin-meta -- inspect ./my_tool.dll --json
```

The reader inspects the file statically. [Install the plugin](./author.md) in the editor to test interactive behavior.

## Binary boundary

Provide a single DLL, SO or DYLIB per platform. This scene host uses ABI major version 2. Document the compatible host version. Create and destroy sessions within the plugin and borrow response bytes only for the callback. Keep Rust containers, traits and Bevy references inside their own binaries.

Enable `blob-io` for bounded background transfer of immutable files. Authoring plugins run in the editor process. Declare any separate game runtime dependencies in the project.
