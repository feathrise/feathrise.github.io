<!-- 旧版只有单页手册。能对应的节直接跳转，其他页回退到版本目录。 -->
<script setup>
import { computed, nextTick } from 'vue'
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
async function change(event){
  const id=event.target.value
  const target=editions.find(r=>r.id===id)
  const anchors=en.value
    ? {projects:'projects-and-viewport-modes',export:'project-export',config:'resources-and-writable-files'}
    : {projects:'工程与双模式视口',export:'工程导出',config:'资源与可写目录'}
  let idInUrl=''
  try { idInUrl=decodeURIComponent(location.hash.slice(1)) } catch { /* 无法解码的片段回到章节开头。 */ }
  const hash=document.getElementById(idInUrl)?.closest('h2')?.id || idInUrl
  const section=edition.value.bilingual ? match.value[2] : Object.keys(anchors).find(k=>anchors[k]===hash)
  let dest=''
  if(target.bilingual && section && section!=='index') dest=section+'.html'
  const carry=target.bilingual && edition.value.bilingual && idInUrl
  if(carry) dest+=location.hash
  if(!target.bilingual && anchors[section]) dest='#'+anchors[section]
  if(!target.bilingual && !edition.value.bilingual && ['sdk-来源','sdk-source'].includes(hash)) dest='#'+hash
  const href=(en.value?'/en':'')+'/docs/'+id+'/'+dest
  await go(href)
  if(!carry) return
  // 复用目标正文实际生成的标题和双语别名。用户已另行导航时不再改动地址。
  await nextTick()
  if(location.pathname+location.search+location.hash!==href || document.getElementById(idInUrl)) return
  // 只清本次历史项中的失效片段。VitePress 的语言菜单通过 hashchange 跟随当前锚点。
  const oldURL=location.href
  history.replaceState(history.state,'',location.pathname+location.search)
  window.dispatchEvent(new HashChangeEvent('hashchange',{oldURL,newURL:location.href}))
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
