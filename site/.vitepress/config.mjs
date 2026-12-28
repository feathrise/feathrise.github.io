// 共用站点结构，语言切换时保持相同页面和发行版本。
import { configureSections } from './双语小节.mjs'
import { defineConfig } from 'vitepress'
import { chapters, current, editor, github, editions, editionLabel, slugify, sdk, sdkEditions, tutorialEditions, tutorialsFor, pageVersions } from '../../versions.mjs'

function theme(en) {
  const root = en ? '/en' : ''
  const doc = root + '/docs/' + current.id + '/'
  const tr = (cn, us) => en ? us : cn
  const versions = editions.map(r => ({text:editionLabel(r,en),link:root+'/docs/'+r.id+'/'}))
  // VitePress 按侧栏顺序生成上一页和下一页。这里仅列本版章节，版本切换留在版本栏。
  function manualSidebar(base) {
    const group = (text, from, end) => ({
      text, items: chapters.slice(from, end).map(([slug, cn, us]) => ({text:tr(cn, us), link:base+slug+'.html'}))
    })
    return [
      {text:tr('从这里开始','Get started'), items:[{text:tr('手册目录','Contents'),link:base}]},
      group(tr('工程与场景','Projects & scenes'),0,6),
      group(tr('模型与动画','Models & animation'),6,10),
      group(tr('交互与演出','Gameplay & cinematics'),10,14),
      group(tr('交付与参考','Export & reference'),14)
    ]
  }
  const sidebars = {}
  for (const r of editions.filter(r=>r.bilingual)) {
    const base = root+'/docs/'+r.id+'/'
    sidebars[base] = manualSidebar(base)
  }
  function lessons(base,id) {
    return [{text:tr('第一个交互场景','Your first interactive scene'), items:tutorialsFor(id).map(t=>({
      text:tr(t.cn,t.en),link:base+(t.slug==='index'?'':t.slug+'.html')
    }))}]
  }
  function api(base,release) {
    const items = list=>list.map(([id,cn,us])=>({text:tr(cn,us),link:base+id+'.html'}))
    return [{text:'Feathrise SDK',items:[
      {text:tr('接入指南','Overview'),link:base},...items(release.guides)
    ]},{text:tr('SDK 与插件参考','SDK & plugin guides'),items:
      items(release.references.map(([id,...titles])=>['generated/'+id,...titles]))}]
  }
  for (const t of tutorialEditions) sidebars[root+'/tutorials/'+t.id+'/'] = lessons(root+'/tutorials/'+t.id+'/',t.id)
  for (const s of sdkEditions) sidebars[root+'/api/'+s.id+'/'] = api(root+'/api/'+s.id+'/',s.release)
  // 保留原网址的选中状态和翻页。索引、首页和栏目切换统一指向有版本号的入口。
  sidebars[root+'/tutorials/'] = lessons(root+'/tutorials/',tutorialEditions[0].id)
  sidebars[root+'/api/'] = api(root+'/api/',sdk)
  return {
    nav:[
      {text:tr('首页','Home'),link:root+'/',activeMatch:'^'+root+'/$'},
      {text:tr('使用手册','Manual'),link:doc,activeMatch:'^'+root+'/docs/'},
      {text:tr('实战教程','Tutorials'),link:root+'/tutorials/'+tutorialEditions[0].id+'/',activeMatch:'^'+root+'/tutorials/'},
      {text:'SDK',link:root+'/api/'+sdk.tag+'/',activeMatch:'^'+root+'/api/'},
      {text:tr('下载','Download'),link:root+'/download/'}
    ],
    sidebar:{
      [root+'/docs/']:[{text:tr('各版本手册','Editions'), items:versions}],
      ...sidebars
    },
    outline:{level:[2,3],label:tr('本页内容','On this page')},
    docFooter:{prev:tr('上一页','Previous'),next:tr('下一页','Next')},
    langMenuLabel:tr('切换语言','Languages'),sidebarMenuLabel:tr('目录','Menu'),
    returnToTopLabel:tr('回到顶部','Back to top'),darkModeSwitchLabel:tr('外观','Appearance'),
    footer:{message:'<a href="'+editor+'">GitHub</a> · <a href="'+github+'/feathrise_runtime">Feathrise SDK</a> · <a href="/feathrise-LICENSE.txt">MIT</a>',
      copyright:'© 2026 Feathrise contributors'},
    notFound:{title:tr('找不到这一页','Page not found'),quote:tr('请检查地址，或回到首页选择手册版本。','Check the URL or pick a manual from the homepage.'),linkText:tr('返回首页','Go home'),link:root+'/'}
  }
}

// 在索引和浏览器端使用相同的分词逻辑，短中文词也可在长句中命中。
const tokenize = text => (text.match(/[\u3400-\u9fff]+|[\p{L}\p{N}_]+/gu) ?? []).flatMap(word =>
  /^[\u3400-\u9fff]/.test(word) && word.length > 1
    ? Array.from({length:word.length-1},(_,i)=>word.slice(i,i+2)) : [word])
export default defineConfig({
  title:'Feathrise',description:'羽立 · 基于 Bevy 的开源 3D 编辑器',
  base:'/',appearance:{initialValue:'dark'},lastUpdated:false,
  sitemap:{hostname:'https://feathrise.github.io/',transformItems:items=>
    items.filter(item=>!pageVersions(item.url.replace(/^\//,'')).alias)},
  head:[
    ['link',{rel:'icon',type:'image/png',href:'/feathrise.png'}],
    ['meta',{name:'theme-color',content:'#10211f'}],
    ['meta',{property:'og:image',content:'https://feathrise.github.io/media/riverbend-runtime.webp'}]
  ],
  locales:{
    root:{label:'简体中文',lang:'zh-CN',themeConfig:theme(false)},
    en:{label:'English',lang:'en',description:'An open-source 3D editor built on Bevy',themeConfig:theme(true)}
  },
  // 归档和外部参考保留原始文件。仅对固定版本的展示用语做校正，正文和本地搜索共用。
  markdown:{anchor:{slugify},config(md) {
    configureSections(md)
    md.core.ruler.before('block','project-terms',state=>{
      const path = state.env.relativePath
      if (path === 'docs/0.4/scene.md')
        state.src = state.src.replace('在工程中试玩并验证两个宝箱。','运行工程，分别检查两个宝箱的金币数量。')
      if (path === 'en/docs/0.4/scene.md')
        state.src = state.src.replace('Playtest both chests.','Run the project and check the coin count for each chest.')
      if (/^api\/(?:[^/]+\/)?generated\/author\.md$/.test(path))
        state.src = state.src.replace('从工程选中文件创建文档及确认试玩','从所选文件创建文档并确认运行工程')
          .replace('用户已选择试玩后','用户选择运行工程后')
      // 手册历史文件不改写。跨栏目引用跟随同一份版本配套表。
      const ctx = pageVersions(path ?? '')
      if (ctx.section==='docs' && ctx.api)
        state.src = state.src.replace(/\]\(\/(?:en\/)?api\/generated\//g,']('+ctx.href('api')+'generated/')
      if (path==='download/index.md' || path==='en/download/index.md')
        state.src = state.src.replace(/\]\(\/(?:en\/)?tutorials\/\)/g,']('+ctx.href('tutorials')+')')
    })
  }},
  // 版本列表和早期单页手册没有相邻章节，避免把切换版本当作翻页。
  transformPageData(page) {
    const ctx = pageVersions(page.relativePath)
    if (ctx.alias) {
      const url = ctx.href(ctx.section)+(ctx.slug==='index'?'':ctx.slug+'.html')
      const head = page.frontmatter.head ??= []
      head.push(['link',{rel:'canonical',href:'https://feathrise.github.io'+url}])
    }
    const manual = page.relativePath.match(/^(?:en\/)?docs\/(?:([^/]+)\/)?index\.md$/)
    if (manual && !editions.some(r=>r.id===manual[1] && r.bilingual)) {
      page.frontmatter.prev = page.frontmatter.next = false
    }
  },
  themeConfig:{
    logo:'/feathrise.png',socialLinks:[{icon:'github',link:editor}],
    search:{provider:'local',options:{
      // 旧网址不重复建索引。历史手册原有的 search:false 只在该版本内解除。
      _render(src,env,md) {
        const ctx = pageVersions(env.relativePath)
        if (ctx.alias) return ''
        const html = md.render(src,env)
        const archived = ctx.section==='docs' && ctx.selected && !ctx.selected.bilingual
        return env.frontmatter?.search===false && !archived ? '' : html
      },
      miniSearch:{options:{tokenize},searchOptions:{fuzzy:false,prefix:true}},
      locales:{root:{translations:{
        button:{buttonText:'搜索文档',buttonAriaLabel:'搜索文档'},
        modal:{displayDetails:'显示详情',resetButtonTitle:'清空',backButtonTitle:'返回',
          noResultsText:'没有找到相关内容',footer:{selectText:'选择',navigateText:'切换',closeText:'关闭'}}
      }}}
    }}
  }
})
