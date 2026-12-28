<!-- 旧版只有单页手册。能对应的节直接跳转，其他页回退到版本目录。 -->
<script setup>
import { computed } from 'vue'
import { useData, useRouter } from 'vitepress'
import { apiGuides, current, development, editions, editionLabel, editor, sdk } from '../../../versions.mjs'
const {page,lang}=useData()
const {go}=useRouter()
const en=computed(()=>lang.value==='en')
const match=computed(()=>page.value.relativePath.match(/(?:^|\/)docs\/([^/]+)\/(.*)\.md$/))
const edition=computed(()=>editions.find(r=>r.id===match.value?.[1]))
// 只在配套发行版和开发版给出示例入口，链接标明实际使用的 SDK。
const guides=computed(()=>[current,development].includes(edition.value)
  ? apiGuides.filter(([, , , topics])=>topics.includes(match.value[2])) : [])
function change(event){
  const id=event.target.value
  const target=editions.find(r=>r.id===id)
  const anchors=en.value
    ? {projects:'projects-and-viewport-modes',export:'project-export',config:'resources-and-writable-files'}
    : {projects:'工程与双模式视口',export:'工程导出',config:'资源与可写目录'}
  const idInUrl=decodeURIComponent(location.hash.slice(1))
  const hash=document.getElementById(idInUrl)?.closest('h2')?.id || idInUrl
  const section=edition.value.bilingual ? match.value[2] : Object.keys(anchors).find(k=>anchors[k]===hash)
  let dest=''
  if(target.bilingual && section && section!=='index') dest=section+'.html'
  if(target.bilingual && edition.value.bilingual) dest+=location.hash
  if(!target.bilingual && anchors[section]) dest='#'+anchors[section]
  if(!target.bilingual && !edition.value.bilingual && ['sdk-来源','sdk-source'].includes(hash)) dest='#'+hash
  go((en.value?'/en':'')+'/docs/'+id+'/'+dest)
}
</script>
<template>
  <div class="edition" v-if="edition">
    <label>{{ en ? 'Manual' : '手册版本' }}
      <select :value="edition.id" @change="change">
        <option v-for="r in editions" :key="r.id" :value="r.id">{{ editionLabel(r,en) }}</option>
      </select>
    </label>
    <a v-if="edition.tag" :href="(en?'/en':'')+'/docs/'">{{ en ? 'All versions' : '所有版本' }}</a>
    <a v-if="edition.tag" :href="editor+'/releases/tag/'+edition.tag">{{ en ? 'Release notes' : '发行说明' }} ↗</a>
    <a v-else :href="(en?'/en':'')+'/docs/'">{{ en ? 'Unreleased · Browse releases' : '尚未发布 · 查看发行版' }} →</a>
    <nav v-if="guides.length" class="guides" :aria-label="en ? 'SDK examples' : 'SDK 示例'">
      <span>SDK {{ sdk.tag }}</span>
      <a v-for="guide in guides" :key="guide[0]" :href="(en?'/en':'')+'/api/'+guide[0]+'.html'">{{ guide[en ? 2 : 1] }} →</a>
    </nav>
  </div>
</template>
