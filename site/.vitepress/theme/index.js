// 复用 VitePress 的目录、搜索和语言导航，为手册补充按发行版切换的入口。
import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import Edition from './Edition.vue'
import Landing from './Landing.vue'
import './style.css'

export default {
  extends:DefaultTheme,
  Layout:()=>h(DefaultTheme.Layout,null,{'doc-before':()=>h(Edition)}),
  enhanceApp({app}) { app.component('Landing',Landing) }
}
