<!-- 发布文件、入口和摘要共用版本表，安装包直接由 GitHub Releases 提供。 -->
<script setup>
import { useData } from 'vitepress'
import { editor, current, installer, checksum } from '../../../versions.mjs'
const {lang} = useData()
</script>
<template>
  <p><strong>{{current.tag}}</strong> · Windows x86_64 · 376 MiB</p>
  <p><a class="download" :href="editor+'/releases/download/'+current.tag+'/'+installer">{{lang==='en'?'Download for Windows':'下载 Windows 预览版'}} ↓</a></p>
  <p><a :href="editor+'/releases/tag/'+current.tag">{{lang==='en'?'Release notes':'发行说明'}}</a> · <a :href="editor+'/tree/'+current.sha">{{lang==='en'?'Source':'对应源码'}}</a> · <a :href="editor+'/releases'">{{lang==='en'?'All releases':'所有版本'}}</a></p>
  <p>SHA-256 <code>{{checksum}}</code></p>
</template>
<style scoped>
.vp-doc a.download { display:inline-block; text-decoration:none; padding:11px 20px; background:var(--vp-c-brand-3); color:white; border-radius:8px; font-weight:600 }
.vp-doc a.download:hover { filter:brightness(1.12) }
</style>
