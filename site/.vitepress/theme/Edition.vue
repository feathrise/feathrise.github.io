<!-- 旧版只有单页手册。能对应的节直接跳转，其他页回退到版本目录。 -->
<script setup>
import { computed } from 'vue'
import { useData, useRouter } from 'vitepress'
import { current, releases, editor } from '../../../versions.mjs'
const {page,lang}=useData()
const {go}=useRouter()
const en=computed(()=>lang.value==='en')
const match=computed(()=>page.value.relativePath.match(/(?:^|\/)docs\/([^/]+)\/(.*)\.md$/))
const edition=computed(()=>releases.find(r=>r.id===match.value?.[1]))
function change(event){
  const id=event.target.value
  const target=releases.find(r=>r.id===id)
  const anchors=en.value
    ? {projects:'projects-and-viewport-modes',export:'project-export',config:'resources-and-writable-files'}
    : {projects:'工程与双模式视口',export:'工程导出',config:'资源与可写目录'}
  const idInUrl=decodeURIComponent(location.hash.slice(1))
  const hash=document.getElementById(idInUrl)?.closest('h2')?.id || idInUrl
  const section=edition.value.bilingual ? match.value[2] : Object.keys(anchors).find(k=>anchors[k]===hash)
  let dest=''
  if(target.bilingual && section && section!=='index') dest=section+'.html'
  if(!target.bilingual && anchors[section]) dest='#'+anchors[section]
  if(!target.bilingual && !edition.value.bilingual && ['sdk-来源','sdk-source'].includes(hash)) dest='#'+hash
  go((en.value?'/en':'')+'/docs/'+id+'/'+dest)
}
</script>
<template>
  <div class="edition" v-if="edition">
    <label>{{ en ? 'Manual' : '手册版本' }}
      <select :value="edition.id" @change="change">
        <option v-for="r in releases" :key="r.id" :value="r.id">{{ r.tag }}</option>
      </select>
    </label>
    <a :href="editor+'/releases/tag/'+edition.tag">{{ en ? 'Release notes' : '发行说明' }} ↗</a>
  </div>
</template>
