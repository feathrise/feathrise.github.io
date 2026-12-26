<script setup>
import Download from '../../.vitepress/theme/Download.vue'
</script>

# Download Feathrise

<Download />

Run this in PowerShell in your download directory. Compare the output with the digest above.

```powershell
Get-FileHash .\feathrise-v0.4.0-preview.1-windows-x86_64.exe -Algorithm SHA256
```

## First launch

1. Open the executable and create a new project. It comes with a free camera. Create your own first scene.
2. To build and run the project, install Rust/Cargo 1.97.1 or later, MSVC x64/x86 build tools and Windows SDK. Check the build environment from the build menu and review the project log.
3. Follow [your first interactive scene](/en/tutorials/) to create, save and run a scene. For an existing project, [choose its manual](/en/docs/).

This preview targets Windows. Cargo fetches missing dependencies over the network on the first project build.
