// 共用站点结构，语言切换时保持相同页面和发行版本。
import { configureSections } from './双语小节.mjs'
import { defineConfig } from 'vitepress'
import { apiGuides, chapters, current, editor, github, references, editions, editionLabel, slugify } from '../../versions.mjs'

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
  return {
    nav:[
      {text:tr('首页','Home'),link:root+'/',activeMatch:'^'+root+'/$'},
      {text:tr('使用手册','Manual'),link:doc,activeMatch:'^'+root+'/docs/'},
      {text:tr('实战教程','Tutorials'),link:root+'/tutorials/',activeMatch:'^'+root+'/tutorials/'},
      {text:'SDK',link:root+'/api/',activeMatch:'^'+root+'/api/'},
      {text:tr('下载','Download'),link:root+'/download/'}
    ],
    sidebar:{
      [root+'/docs/']:[{text:tr('各版本手册','Editions'), items:versions}],
      ...sidebars,
      [root+'/tutorials/']:[{ text:tr('第一个交互场景','Your first interactive scene'), items:[
        {text:tr('制作一座升降台','Build a working lift'), link:root+'/tutorials/'},
        {text:tr('制作第一段演出','Direct a cinematic'), link:root+'/tutorials/cinematic.html'}
      ]}],
      [root+'/api/']:[{text:'Feathrise SDK',items:[
        {text:tr('接入指南','Overview'),link:root+'/api/'},
        ...apiGuides.map(([id,cn,us])=>({text:tr(cn,us),link:root+'/api/'+id+'.html'}))
      ]},{text:tr('SDK 与插件参考','SDK & plugin guides'),items:[
        ...references.map(([id,cn,us])=>({text:tr(cn,us),link:root+'/api/generated/'+id+'.html'}))
      ]}]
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
// 搜索函数在浏览器执行。开发版使用自己的章节，其他入口默认面向公开发行版。
const filterEdition = ({ id }) => {
  const manual = String(id).match(/\/docs\/([^/]+)\//)
  return !manual || (manual[1] === 'next') === location.pathname.includes('/docs/next/')
}
export default defineConfig({
  title:'Feathrise',description:'羽立 · 基于 Bevy 的开源 3D 编辑器',
  base:'/',appearance:{initialValue:'dark'},lastUpdated:false,
  sitemap:{hostname:'https://feathrise.github.io/'},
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
      if (path === 'api/generated/author.md')
        state.src = state.src.replace('从工程选中文件创建文档及确认试玩','从所选文件创建文档并确认运行工程')
          .replace('用户已选择试玩后','用户选择运行工程后')
    })
  }},
  // 版本列表和早期单页手册没有相邻章节，避免把切换版本当作翻页。
  transformPageData(page) {
    const manual = page.relativePath.match(/^(?:en\/)?docs\/(?:([^/]+)\/)?index\.md$/)
    if (manual && !editions.some(r=>r.id===manual[1] && r.bilingual)) {
      page.frontmatter.prev = page.frontmatter.next = false
    }
  },
  themeConfig:{
    logo:'/feathrise.png',socialLinks:[{icon:'github',link:editor}],
    search:{provider:'local',options:{miniSearch:{options:{tokenize},searchOptions:{fuzzy:false,prefix:true,filter:filterEdition}},
      locales:{root:{translations:{
        button:{buttonText:'搜索文档',buttonAriaLabel:'搜索文档'},
        modal:{displayDetails:'显示详情',resetButtonTitle:'清空',backButtonTitle:'返回',
          noResultsText:'没有找到相关内容',footer:{selectText:'选择',navigateText:'切换',closeText:'关闭'}}
      }}}
    }}
  }
})
