<script setup>
import Download from '../.vitepress/theme/Download.vue'
</script>

# 下载 Feathrise

<Download />

在下载目录打开 PowerShell，把下面命令的输出与上方摘要对照。

```powershell
Get-FileHash .\feathrise-v0.4.0-preview.1-windows-x86_64.exe -Algorithm SHA256
```

## 第一次使用

1. 打开 EXE，在开始页新建工程。空工程带自由相机，需要自己创建第一个场景。
2. 要编译并运行工程，请准备 Rust/Cargo 1.97.1 或更高版本、MSVC x64/x86 构建工具和 Windows SDK。在构建菜单点「检查构建环境」，从工程日志查看结果。
3. 跟着[第一个交互场景](/tutorials/)练习创建场景、保存和运行。已有工程可以[按版本选择手册](/docs/)。

本页提供 Windows 预览版。首次构建工程时，Cargo 会联网获取缺少的依赖。
