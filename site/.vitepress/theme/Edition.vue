<!-- 手册、教程、SDK 共用版本选择和小节定位。旧单页手册只能映射已有的三个章节。 -->
<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { useRouter } from 'vitepress'
import { editionLabel, editor, github, releases, tutorialsFor } from '../../../versions.mjs'

const {ctx} = defineProps({ctx:Object})
const {go} = useRouter()
const tr = (cn,en)=>ctx.en ? en : cn
const release = computed(()=>ctx.api?.release)
const testedEditor = computed(()=>releases.find(r=>r.id===release.value?.editorId))
const lesson = computed(()=>tutorialsFor(ctx.manual.id).find(t=>t.slug===ctx.slug))
const guides = computed(()=>release.value?.guides.filter(g=>g[3].includes(ctx.slug)) ?? [])
const version = computed(()=>ctx.section==='api' ? tr('SDK 版本','SDK version') :
  ctx.section==='tutorials' ? tr('适用编辑器','Editor version') : tr('手册版本','Manual'))
const notice = ref('')
watch(()=>ctx,()=>{ notice.value='' })

function targetPage(target,hash) {
  if (ctx.section==='api') {
    const {guides,references} = target.release
    const found = guides.some(([s])=>s===ctx.slug) || references.some(([s])=>'generated/'+s===ctx.slug)
    return {slug:found || ctx.slug==='index' ? ctx.slug : null,hash}
  }
  if (ctx.section==='tutorials') {
    const found = tutorialsFor(target.id).some(t=>t.slug===ctx.slug)
    return {slug:found ? ctx.slug : null,hash}
  }
  if (target.bilingual && ctx.manual.bilingual) return {slug:ctx.slug,hash}
  const anchors = ctx.en
    ? {projects:'projects-and-viewport-modes',export:'project-export',config:'resources-and-writable-files'}
    : {projects:'工程与双模式视口',export:'工程导出',config:'资源与可写目录'}
  const heading = document.getElementById(hash)?.closest('h2')?.id || hash
  const slug = ctx.manual.bilingual ? ctx.slug : Object.keys(anchors).find(k=>anchors[k]===heading)
  if (target.bilingual) return {slug:slug || (!heading ? 'index' : null)}
  if (!ctx.manual.bilingual) return {slug:'index',hash:heading}
  return {slug:slug==='index' || anchors[slug] ? 'index' : null,hash:anchors[slug]}
}

async function change(event) {
  const target = ctx.options.find(r=>r.id===event.target.value)
  let id = ''
  try { id = decodeURIComponent(location.hash.slice(1)) } catch { /* 损坏的片段回到章节开头。 */ }
  const {slug,hash} = targetPage(target,id)
  const page = slug && slug!=='index' ? slug+'.html' : ''
  const href = ctx.href(ctx.section,target.id)+page+(slug && hash ? '#'+encodeURIComponent(hash) : '')
  await go(href)
  await nextTick()
  // 按目标页实际生成的标题与双语别名判断。保留原历史项，异步切页期间用户再次导航则不介入。
  if (location.pathname+location.search+location.hash!==href) return
  if (!slug) {
    notice.value=tr('此版本没有对应章节，已打开该版本首页。','This topic is unavailable. Showing the version start page.')
  } else if (hash && !document.getElementById(hash)) {
    const oldURL = location.href
    history.replaceState(history.state,'',location.pathname+location.search)
    window.dispatchEvent(new HashChangeEvent('hashchange',{oldURL,newURL:location.href}))
    notice.value=tr('此版本没有对应小节，已回到章节开头。','This section is unavailable. Showing the start of the chapter.')
  }
}
</script>

<template>
  <div v-if="ctx.selected" class="edition">
    <label>{{ version }}
      <select :value="ctx.selected.id" @change="change">
        <option v-for="r in ctx.options" :key="r.id" :value="r.id" :selected="r.id===ctx.selected.id">{{ editionLabel(r,ctx.en) }}</option>
      </select>
    </label>
    <template v-if="ctx.section==='docs'">
      <a v-if="ctx.manual.tag" :href="ctx.href('docs','')">{{ tr('所有版本','All versions') }}</a>
      <a v-if="ctx.manual.tag" :href="editor+'/releases/tag/'+ctx.manual.tag">{{ tr('发行说明','Release notes') }} ↗</a>
      <a v-else :href="ctx.href('docs','')">{{ tr('尚未发布 · 查看发行版','Unreleased · Browse releases') }} →</a>
      <nav v-if="guides.length" class="guides" :aria-label="tr('SDK 示例','SDK examples')">
        <span>SDK {{ release.tag }}</span>
        <a v-for="g in guides" :key="g[0]" :href="ctx.href('api')+g[0]+'.html'">{{ g[ctx.en ? 2 : 1] }} →</a>
      </nav>
      <span v-if="!ctx.api || !ctx.lessons" class="edition-note">
        {{ tr('此版缺少的配套文档会从顶部导航打开当前发行版。','For sections missing from this edition, the top menu opens the current release.') }}
      </span>
    </template>
    <template v-else-if="ctx.section==='tutorials'">
      <a v-if="release" :href="ctx.href('api')">SDK {{ release.tag }} →</a>
      <div class="guides">
        <span>{{ tr('入门','Beginner') }} · {{ tr('约 '+lesson.minutes+' 分钟','About '+lesson.minutes+' min') }}</span>
        <a :href="ctx.href('docs')">{{ tr('配套手册','Editor manual') }}</a>
        <a v-if="release" :href="github+'/feathrise_runtime/archive/'+release.sha+'.zip'">{{ tr('SDK 示例工程源码包','SDK example projects') }} ↗</a>
      </div>
    </template>
    <template v-else>
      <a :href="ctx.href('docs')">{{ ctx.manual.tag ? tr('编辑器 ','Editor ')+ctx.manual.tag : tr('开发版手册','Development manual') }} →</a>
      <div class="guides">
        <a :href="github+'/feathrise_runtime/tree/'+release.sha" :title="release.sha">SDK {{ release.tag }} · {{ release.sha.slice(0,7) }} ↗</a>
        <span>Bevy {{ release.bevy }} · Avian {{ release.avian }} · {{ tr('插件','Plugin') }} ABI {{ release.abi }}</span>
        <a :href="ctx.href('api')+'#'+(ctx.en?'example-verification':'示例验证记录')">{{ tr('示例验证','Checks') }} {{ release.verified }}</a>
      </div>
    </template>
    <span v-if="ctx.section!=='docs' && !ctx.selected.tag && testedEditor" class="edition-note">
      {{ tr('开发版沿用以下配套版本的内容','Development docs currently use this release pair') }}
      · <a :href="ctx.href('docs',testedEditor.id)">{{ tr('编辑器','Editor') }} {{ testedEditor.tag }}</a>
      · <a :href="ctx.href('api',release.tag)">SDK {{ release.tag }}</a>
    </span>
    <span v-if="notice" class="edition-note" role="status">{{ notice }}</span>
  </div>
</template>
