# Install an authoring plugin

Open the plugin manager from the Project menu. Only install trusted binaries. Native plugins execute in the editor process.

## Choose a scope

| Scope | Location | When available |
| --- | --- | --- |
| Global | `~/.feathrise/plugins/` | With or without an open project |
| Project | `<project>/plugins/` | With a project open |

A project copy takes precedence over a global plugin with the same ID. A disabled or broken project copy blocks fallback. Use the path in the manager to inspect the active folder.

## Install and verify

Choose a single platform library, `.dll` on Windows, `.so` on Linux or `.dylib` on macOS. The editor checks its binary format, operating system, architecture and ABI. Metadata is embedded in the file.

Global changes without an open project take effect after the background operation. The editor creates the authoring session when a project opens. During an existing session, reopen the project to apply pending changes and preserve the active version until then. Open the plugin manager from an error notification to diagnose loading failures.

## Host contract

The SDK supplies `feathrise_plugin_api`. Static metadata lives in `.frmeta` for PE or ELF and `__DATA,__frmeta` on Mach-O. The host compares `feathrise_plugin_metadata_v1` with the embedded data before using `feathrise_plugin_api_v2`. Scene requests use `scene_id`.

The editor owns documents, preview, timeline and save transactions. The project supplies any runtime implementation and dependencies. See [native plugin development](./native-plugins.md) for the inspection command.
