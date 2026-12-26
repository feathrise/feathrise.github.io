// 共用站点结构，语言切换时保持相同页面和发行版本。
import { defineConfig } from 'vitepress'
import { chapters, current, editor, github, references, releases, slugify } from '../../versions.mjs'

function theme(en) {
  const root = en ? '/en' : ''
  const doc = root + '/docs/' + current.id + '/'
  const tr = (cn, us) => en ? us : cn
  const group = (text, from, end) => ({
    text, items: chapters.slice(from, end).map(([slug, cn, us]) => ({text:tr(cn, us), link:doc+slug+'.html'}))
  })
  const editions = releases.map(r => ({text:r.tag,link:root+'/docs/'+r.id+'/'}))
  const links = {
    manual: {text:tr('使用手册','Manual'),link:doc,activeMatch:'^'+root+'/docs/'},
    tutorials: {text:tr('实战教程','Tutorials'),link:root+'/tutorials/'},
    sdk: {text:'SDK',link:root+'/api/'},
    download: {text:tr('下载','Download'),link:root+'/download/'}
  }
  const side = [
    {text:tr('从这里开始','Get started'), items:[{text:tr('手册目录','Contents'),link:doc},links.tutorials,{text:tr('所有版本','All versions'),link:root+'/docs/'}]},
    group(tr('工程与场景','Projects & scenes'),0,6),
    group(tr('模型与动画','Models & animation'),6,10),
    group(tr('交互与演出','Gameplay & cinematics'),10,14),
    group(tr('交付与参考','Export & reference'),14,17)
  ]
  return {
    nav:[{text:tr('首页','Home'),link:root+'/',activeMatch:'^'+root+'/$'},...Object.values(links)],
    sidebar:{
      [root+'/docs/']:[{text:tr('各版本手册','Editions'), items:editions}],
      [doc]:side,
      [root+'/tutorials/']:[{ text:tr('第一个交互场景','Your first interactive scene'), items:[
        {text:tr('制作一座升降台','Build a working lift'), link:root+'/tutorials/'},
        {text:tr('制作第一段演出','Direct a cinematic'), link:root+'/tutorials/cinematic.html'}
      ]},...side.slice(1)],
      [root+'/api/']:[{text:'Feathrise SDK',items:[
        {text:tr('接入指南','Overview'),link:root+'/api/'},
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
  markdown:{anchor:{slugify}},
  themeConfig:{
    logo:'/feathrise.png',socialLinks:[{icon:'github',link:editor}],
    search:{provider:'local',options:{miniSearch:{options:{tokenize},searchOptions:{fuzzy:false,prefix:true}},
      locales:{root:{translations:{
        button:{buttonText:'搜索文档',buttonAriaLabel:'搜索文档'},
        modal:{displayDetails:'显示详情',resetButtonTitle:'清空',backButtonTitle:'返回',
          noResultsText:'没有找到相关内容',footer:{selectText:'选择',navigateText:'切换',closeText:'关闭'}}
      }}}
    }}
  }
})
