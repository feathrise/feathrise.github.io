/* npm run build 的收尾检查。以 Pages 实际收到的 HTML 为准，核对两种语言、版本、站内链接和图片。 */
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { load } from 'cheerio'
import { editions, chapters, installer, checksum, sdk, pageVersions, sdkEditions, tutorialEditions, tutorialsFor } from '../versions.mjs'

const dist = 'site/.vitepress/dist'
const domain = 'https://feathrise.github.io'
const ids = new Map()
const links = []
const errors = new Set()
const downloads = new Map()
// 片段名只用于定位显示的代码。下载始终指向未截取的原文件。
function checkExamples($, file, md, release) {
  const snippets = $('.vp-doc pre code').map((_,el)=>$(el).text().trim()).get()
  $('.vp-doc a[download]').each((_,el)=>{
    const url = $(el).attr('href')
    if (!url?.startsWith('/examples/'+release.examples+'/')) errors.add(file+' 未引用本版本示例 '+url)
    const base = file.slice(0,file.lastIndexOf('/')+1)
    if (!downloads.has(base)) downloads.set(base,new Set())
    downloads.get(base).add(url)
  })
  for (const [,url,region] of md.matchAll(/^<<< @\/public(\/examples\/[^\s#]+)(?:#(\S+))?/gm)) {
    const path = join(dist,url)
    const sourceFile = join('site/public',url)
    const bytes = existsSync(path) && readFileSync(path)
    if (!bytes || !existsSync(sourceFile) || !bytes.equals(readFileSync(sourceFile))) {
      errors.add(file + ' 下载文件缺失或与源码不同 ' + url)
      continue
    }
    if (!$('.vp-doc a[download][href="' + url + '"]').length) errors.add(file + ' 缺少下载链接 ' + url)
    let source = bytes.toString('utf8').replaceAll('\r\n','\n')
    if (region) {
      const lines = source.split('\n')
      const start = lines.indexOf('// #region ' + region)
      const end = lines.indexOf('// #endregion ' + region)
      if (start < 0 || end <= start || lines.lastIndexOf(lines[start]) !== start || lines.lastIndexOf(lines[end]) !== end) {
        errors.add(file + ' 示例区段缺失或重复 ' + url + '#' + region)
        continue
      }
      source = lines.slice(start+1,end).join('\n')
    }
    if (!source.trim() || !snippets.includes(source.trim()))
      errors.add(file + ' 渲染代码与示例不符 ' + url + (region ? '#' + region : ''))
  }
}

for (const path of readdirSync(dist, {recursive: true})) {
  if (!path.endsWith('.html')) continue
  const file = '/' + path.replaceAll('\\','/')
  const $ = load(readFileSync(join(dist,path),'utf8'))
  const en = file.startsWith('/en/')
  const ctx = pageVersions(file.slice(1))
  const release = ctx.api?.release
  const api = ctx.href('api',ctx.alias ? '' : ctx.api?.id)
  const title = $('.vp-doc h1').text().replace(/\u200b/g,'').trim()
  if ($('html').attr('lang') !== (en ? 'en' : 'zh-CN')) errors.add(file + ' 语言标识不符')
  if (file !== '/404.html' && !$('h1').length) errors.add(file + ' 无标题')
  const manual = file.match(/^\/(?:en\/)?docs\/([^/]+)\/([^/]+)\.html$/)
  // 正文可以跨栏目引用。左侧目录和上下页要留在当前语言、栏目及分章版本。
  const section = file.match(/^\/(?:en\/)?(?:docs|tutorials|api)\//)?.[0]
  if (section) {
    const active = $('.VPNavBarMenuLink.active')
    if (active.length !== 1 || !active.attr('href')?.startsWith(section)) errors.add(file + ' 顶部栏目选中状态不符')
    const version = ctx.selected
    if (version) {
      const options = $('.edition option').map((_,el)=>$(el).val()).get()
      if (options.join()!==ctx.options.map(r=>r.id).join() || $('.edition select').val()!==version.id)
        errors.add(file+' 版本选择与页面不符')
      for (const [key,id] of Object.entries(ctx.ids)) {
        if (id && !$('.VPNavBarMenuLink[href="'+ctx.href(key)+'"]').length) errors.add(file+' 配套导航不符 '+key)
      }
      if (ctx.alias && $('link[rel=canonical]').attr('href')!==domain+ctx.href(ctx.section)+(ctx.slug==='index'?'':ctx.slug+'.html'))
        errors.add(file+' 旧网址未指明当前版本')
    }
    const prefix = version && !ctx.alias && (!manual || version.bilingual) ? section + version.id + '/' : section
    const sidebar = $('.VPSidebar a[href]')
    if (!sidebar.length) errors.add(file + ' 缺少章节目录')
    sidebar.add('.pager-link[href]').each((_,el)=>{
      const href = $(el).attr('href')
      const target = pageVersions(href.slice(1))
      if (!href.startsWith(prefix) || (version && (!manual || version.bilingual) && (target.alias!==ctx.alias || target.selected?.id!==version.id)))
        errors.add(file + ' 章节导航越界 ' + href)
    })
    if (ctx.section==='api') {
      const bar = $('.edition').text()
      if (!release || ![release.tag,release.sha.slice(0,7),release.bevy,release.avian,'ABI '+release.abi,release.verified].every(s=>bar.includes(s))
        || sidebar.length!==release.guides.length+release.references.length+1) errors.add(file+' 缺少本版 SDK 配套信息或章节')
    }
    if (ctx.section==='tutorials') {
      const lessons = tutorialsFor(version.id)
      const lesson = lessons.find(t=>t.slug===ctx.slug)
      if (lesson?.[en?'en':'cn']!==title || sidebar.length!==lessons.length || !$('.edition').text().includes(String(lesson.minutes)))
        errors.add(file+' 教程与适用版本不符')
    }
    if (ctx.section!=='docs') $('.vp-doc a[href]').each((_,el)=>{
      const to = new URL($(el).attr('href'),domain+file)
      if (to.origin!==domain) return
      const peer = pageVersions(to.pathname.slice(1))
      if (peer.selected && peer.selected.id!==ctx.ids[peer.section]) errors.add(file+' 正文配套版本错误 '+to.pathname)
    })
  }
  if (/试玩|\bplaytest\b/i.test($('#app').text())) errors.add(file + ' 请使用运行工程的表述')
  if (manual) {
    const [, version, name] = manual
    const chapter = chapters.find(c => c[0] === name)
    if (!editions.some(r => r.id === version) || (name !== 'index' && !chapter))
      errors.add(file + ' 手册版本或章节尚未登记')
    if (chapter && title !== chapter[en ? 2 : 1]) errors.add(file + ' 章标题与目录不一致 ' + title)
    const guides = $('.edition .guides')
    const expected = release?.guides.filter(g=>g[3].includes(name)) ?? []
    if (guides.find('a').length !== expected.length || expected.some(([slug])=>!guides.find('a[href="' + api + slug + '.html"]').length)
      || (expected.length && !guides.text().includes('SDK ' + release.tag))) errors.add(file + ' SDK 指南入口与版本表不符')
  }
  if (file.endsWith('/download/index.html') && (!$('a[href$="' + installer + '"]').length ||
    !$('.vp-doc').text().includes(checksum))) errors.add(file + ' 下载信息不完整')
  // 教程正文、复制按钮与下载链接需要给出同一份可用源码。
  if (ctx.section==='api' && !ctx.slug.includes('/')) {
    const slug = ctx.slug
    const apiGuides = release.guides
    const guide = apiGuides.find(g=>g[0] === slug)
    if (slug !== 'index' && guide?.[en ? 2 : 1] !== title) errors.add(file + ' 代码指南标题与目录不一致 ' + title)
    if (slug === 'index' || slug === 'reference') {
      const topics = new Set($('.vp-doc a[href]').toArray().map(a=>new URL($(a).attr('href'),domain + file).href))
      for (const [id] of apiGuides) {
        if (id !== slug && !topics.has(domain + api + id + '.html'))
          errors.add(file + ' 缺少专题链接 ' + id)
      }
    }
    const md = readFileSync('site' + file.replace(/\.html$/, '.md'), 'utf8')
    checkExamples($,file,md,release)
  }
  const headings = $('[id]').map((_,el)=>$(el).attr('id')).get()
  ids.set(file,new Set(headings))
  if (ids.get(file).size !== headings.length) errors.add(file + ' 存在重复 ID')
  $('a[href],img[src],link[rel=icon],script[src]').each((_, el) => {
    const href = $(el).attr('href') ?? $(el).attr('src')
    if (!href || href === '#') return
    const target = new URL(href,domain + file)
    if (target.origin !== domain) return
    const dest = decodeURIComponent(target.pathname)
    links.push([file, dest.endsWith('/') ? dest + 'index.html' : dest, decodeURIComponent(target.hash.slice(1))])
  })
}
for (const file of ids.keys()) {
  if (file === '/404.html') continue
  const twin = file.startsWith('/en/') ? file.slice(3) : '/en' + file
  if (!ids.has(twin)) errors.add('缺少对应语言页面 ' + twin)
}
for (const release of editions) {
  const root = '/docs/' + release.id + '/'
  for (const chapter of ['index', ...(release.bilingual ? chapters.map(c=>c[0]) : [])]) {
    if (!ids.has(root + chapter + '.html')) errors.add('缺少手册 ' + root + chapter)
  }
}
for (const {id,release} of [...sdkEditions,{id:'',release:sdk}]) {
  const root = '/api/'+(id ? id+'/' : '')
  for (const slug of ['index',...release.guides.map(g=>g[0]),...release.references.map(r=>'generated/'+r[0])])
    if (!ids.has(root+slug+'.html')) errors.add('缺少 SDK 文档 '+root+slug)
  const dir = '/examples/'+release.examples+'/'
  for (const name of readdirSync('site/public'+dir)) {
    for (const page of [root,'/en'+root]) {
      if (!downloads.get(page)?.has(dir+name)) errors.add(page+' 没有提供本版示例 '+name)
    }
  }
}
for (const {id} of [...tutorialEditions,{id:''}]) {
  const root = '/tutorials/'+(id ? id+'/' : '')
  for (const {slug} of tutorialsFor(id || tutorialEditions[0].id))
    if (!ids.has(root+slug+'.html')) errors.add('缺少教程 '+root+slug)
}
for (const [from,file,hash] of links) {
  if (!ids.has(file) && !existsSync(join(dist,file))) errors.add(from + ' → ' + file)
  else if (hash && ids.has(file) && !ids.get(file).has(hash)) errors.add(from + ' → ' + file + '#' + hash)
}
if (errors.size) throw Error('发现 ' + errors.size + ' 项问题\n' + [...errors].join('\n'))
console.log(ids.size + ' 个 HTML 页面通过检查，已核对 ' + links.length + ' 处站内引用。')
