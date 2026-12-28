// 继续用 VitePress 自带的桌面与移动导航、搜索框。每页按配套关系派生配置，不改 SSR 共享对象。
import DefaultTheme from 'vitepress/theme'
import { dataSymbol, useData } from 'vitepress'
import { computed, h, provide } from 'vue'
import { pageVersions } from '../../../versions.mjs'
import Edition from './Edition.vue'
import Landing from './Landing.vue'
import './style.css'

export default {
  extends:DefaultTheme,
  Layout:{
    setup() {
      const data = useData()
      const ctx = computed(()=>pageVersions(data.page.value.relativePath))
      const theme = computed(()=>{
        const base = data.theme.value
        const nav = base.nav.map(item=>{
          const section = item.link?.match(/\/(docs|api|tutorials)\//)?.[1]
          return ctx.value.ids[section] ? {...item,link:ctx.value.href(section)} : item
        })
        const { search } = base
        const { options } = search
        const { miniSearch } = options
        // 搜索只收录当前手册、配套 SDK 和兼容教程。旧手册没有配套项时也不混入新版。
        const filter = ({id})=>{
          const match = id.match(/\/(docs|api|tutorials)\/([^/]+)\//)
          return !match || ctx.value.ids[match[1]]===match[2]
        }
        const searchOptions = {...miniSearch.searchOptions,filter}
        return {...base,nav,search:{...search,options:{...options,miniSearch:{...miniSearch,searchOptions}}}}
      })
      provide(dataSymbol,{...data,theme})
      return ()=>h(DefaultTheme.Layout,null,{'doc-before':()=>h(Edition,{ctx:ctx.value})})
    }
  },
  enhanceApp({app}) {
    app.component('Landing',Landing)
    // 只统计正式站点的浏览，排除本地预览和自动验收。站内翻页由 Cloudflare 自动跟踪。
    if (import.meta.env.SSR || !import.meta.env.PROD) return
    if (location.origin !== 'https://feathrise.github.io' || navigator.webdriver) return
    if (document.querySelector('script[data-cf-beacon]')) return
    const beacon = document.createElement('script')
    beacon.type = 'module'
    beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js'
    beacon.dataset.cfBeacon = '{"token":"c5403f61353243ec9fc8cee49bc700f7"}'
    document.head.append(beacon)
  }
}
