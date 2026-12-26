/* npm run build 的收尾检查。以 Pages 实际收到的 HTML 为准，核对两种语言、版本、站内链接和图片。 */
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { load } from 'cheerio'
import { editions, chapters, references, installer, checksum } from '../versions.mjs'

const dist = 'site/.vitepress/dist'
const domain = 'https://feathrise.github.io'
const ids = new Map()
const links = []
const errors = new Set()
for (const path of readdirSync(dist, {recursive: true})) {
  if (!path.endsWith('.html')) continue
  const file = '/' + path.replaceAll('\\','/')
  const $ = load(readFileSync(join(dist,path),'utf8'))
  const en = file.startsWith('/en/')
  if ($('html').attr('lang') !== (en ? 'en' : 'zh-CN')) errors.add(file + ' 语言标识不符')
  if (file !== '/404.html' && !$('h1').length) errors.add(file + ' 无标题')
  const manual = file.match(/^\/(?:en\/)?docs\/([^/]+)\/([^/]+)\.html$/)
  if (manual) {
    const [, version, name] = manual
    const chapter = chapters.find(c => c[0] === name)
    if (!editions.some(r => r.id === version) || (name !== 'index' && !chapter))
      errors.add(file + ' 手册版本或章节尚未登记')
    const title = $('.vp-doc h1').text().replace(/\u200b/g,'').trim()
    if (chapter && title !== chapter[en ? 2 : 1]) errors.add(file + ' 章标题与目录不一致 ' + title)
    if ($('.edition option').length !== editions.length) errors.add(file + ' 缺少版本选项')
  }
  if (file.endsWith('/download/index.html') && (!$('a[href$="' + installer + '"]').length ||
    !$('.vp-doc').text().includes(checksum))) errors.add(file + ' 下载信息不完整')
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
for (const [slug] of references) {
  if (!ids.has('/api/generated/' + slug + '.html')) errors.add('缺少参考 ' + slug)
}
for (const [from,file,hash] of links) {
  if (!ids.has(file) && !existsSync(join(dist,file))) errors.add(from + ' → ' + file)
  else if (hash && ids.has(file) && !ids.get(file).has(hash)) errors.add(from + ' → ' + file + '#' + hash)
}
if (errors.size) throw Error('发现 ' + errors.size + ' 项问题\n' + [...errors].join('\n'))
console.log(ids.size + ' 个 HTML 页面通过检查，已核对 ' + links.length + ' 处站内引用。')
