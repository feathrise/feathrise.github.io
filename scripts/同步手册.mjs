// npm run sync · Node 22+。只读取公开仓库指定提交的手册、配图和许可，不读取工作区草稿。
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, posix } from 'node:path'
import sharp from 'sharp'
import { releases, current, sdk, chapters, references, github, slugify } from '../versions.mjs'

function write(path, data) {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, data)
}
async function source(repo, sha, path) {
  const cached = join('.cache', repo, sha, path)
  if (!existsSync(cached)) {
    // 离线预览可以使用已有 Git 对象，仍然按公开提交读取，绝不复制相邻项目的工作树。
    if (process.env.FEATHRISE_SOURCE_ROOT) {
      const data = execFileSync('git', ['-C', join(process.env.FEATHRISE_SOURCE_ROOT, repo),
        'show', sha + ':' + path], { maxBuffer: 64 * 1024 * 1024 })
      write(cached, data)
    } else {
      const url = 'https://raw.githubusercontent.com/feathrise/' + repo + '/' + sha + '/' + encodeURI(path)
      for (let n = 1; ; n++) {
        try {
          const res = await fetch(url, { signal: AbortSignal.timeout(30000) })
          if (!res.ok) throw Error(url + ' ' + res.status)
          write(cached, Buffer.from(await res.arrayBuffer()))
          break
        } catch (error) {
          if (n >= 3) throw error
          await new Promise(resolve => setTimeout(resolve, n * 1300))
        }
      }
    }
  }
  return readFileSync(cached)
}
const read = async (...args) => (await source(...args)).toString('utf8').replace(/\r\n/g, '\n').trim()
const media = new Set(['riverbend-runtime.webp','riverbend-tour.webp','editor-overview.webp',
  'scene-animation-rendered.png','scene-animation-solid.png','scene-animation-wireframe.png','still-water-editing.jpg'])
const imageUrl = name => '/media/' + name.replace(/\.(png|jpg)$/, '.webp')
function external(repo, version, target) {
  const path = posix.normalize('docs/' + target)
  return github + '/' + repo + '/blob/' + version.sha + '/' + encodeURI(path)
}

// 旧版手册按原始单页归档。标出历史语境，避免与当前版本混搜。
async function archive(version) {
  const raw = await read('feathrise', version.sha, 'docs/使用说明.md')
  const page = raw.replace(/^# .*$/m, '# Feathrise ' + version.tag)
    .replace(/\]\(((?:\.\.\/|开发与验收\.md)[^)]+)\)/g, (_, url) => '](' + external('feathrise', version, url) + ')')

  const notice = '这是该版发布时的中文手册。界面、依赖与操作可能与[当前版本](/docs/' + current.id + '/)不同。'
  const header = '---\nsearch: false\n---\n'
  write('site/docs/' + version.id + '/index.md', header +
    page.replace(/\n/, '\n\n::: warning 历史版本\n' + notice + '\n:::\n'))

  // 老版没有随包英文手册，另附英文导读。配置片段逐字取自所选版本，避免把不同 SDK 配方混在一起。
  const blocks = raw.match(/```toml[\s\S]*?```/g)
  const scene = version.id === '0.3'
  if (blocks?.length !== (scene ? 1 : 2)) throw Error('旧版 SDK 配方变化 ' + version.tag)
  const guide = readFileSync('translations/archive.en.md','utf8').replaceAll('@release',version.tag)
    .replaceAll('@edition',version.id)
    .replace(/<!-- (scene|legacy) -->([\s\S]*?)<!-- end -->/g, (_, type, body) => (type === 'scene') === scene ? body : '')
    .replace('@registry', blocks[0]).replace('@local', blocks.at(-1))
  write('site/en/docs/' + version.id + '/index.md', header + guide)
}

async function manual(version, en) {
  const prefix = (en ? '/en' : '') + '/docs/' + version.id + '/'
  const raw = await read('feathrise', version.sha, en ? 'docs/使用说明.en.md' : 'docs/使用说明.md')
  const sections = raw.split(/\n(?=## )/)
  if (sections.length !== chapters.length + 1) throw Error('手册目录已变化，请核对章节')
  const destinations = new Map()
  const pages = sections.map((part, i) => {
    const name = i ? chapters[i-1][0] : 'index'
    if (i && part.split('\n')[0].slice(3).trim() !== chapters[i-1][en ? 2 : 1])
      throw Error('章节顺序或标题已变化 ' + part.split('\n')[0])
    const path = prefix + name + '.md'
    for (const [, title] of part.matchAll(/^#{1,6} (.+)$/gm)) {
      destinations.set(slugify(title), path)
    }
    return {path, part}
  })
  for (let {path, part} of pages) {
    // 分页后，原来的页内锚点可能已经位于另一章。校验脚本会再检查最终的 HTML。
    part = part.replace(/^##(#+)? /gm, (_, tail) => '#' + (tail ?? '') + ' ')
      .replace(/^\[简体中文\].*|^\*\*简体中文\*\*.*/gm, '')
      .replace(/\]\(([^)]+)\)/g, (full, url) => {
        if (url.startsWith('#')) {
          const dst = destinations.get(decodeURI(url.slice(1)))
          if (!dst) throw Error('未知手册锚点 ' + path + ' ' + url)
          return '](' + (dst === path ? '' : dst) + url + ')'
        }
        if (url.startsWith('media/')) {
          const name = url.slice(6)
          media.add(name)
          return '](' + imageUrl(name) + ')'
        }
        if (url === '作者插件.md') return '](' + (en ? '/en' : '') + '/api/generated/author.md)'
        if (url.startsWith('../')) return '](' + external('feathrise', version, url) + ')'
        return full
      })
    if (version !== current) part = '---\nsearch: false\n---\n' + part
    write('site' + path, part + '\n')
  }
}

async function reference([name]) {
  const author = name === 'author'
  const [repo, version, file] = author ? ['feathrise', current, '作者插件.md'] : ['feathrise_runtime', sdk, name + '.md']
  const raw = await read(repo, version.sha, 'docs/' + file)
  const body = raw.replace(/\]\(([^)]+)\)/g, (all, url) => {
    if (/^(https?:|#)/.test(url) || references.some(([slug]) => url === slug + '.md')) return all
    return '](' + external(repo, version, url) + ')'
  })
  write('site/api/generated/' + name + '.md', body + '\n')
  // 英文导读里的代码直接提取自对应发行版，避免手写副本与示例分叉。
  const english = readFileSync('translations/' + name + '.en.md', 'utf8')
    .replace(/@example:(rust|json)/g, (_, language) => {
      const sample = body.match(/```(?:rust|json)\n[\s\S]*?```/g)?.find(s => s.startsWith('```' + language))
      if (!sample) throw Error('缺少示例 ' + name)
      return sample
    })
  write('site/en/api/generated/' + name + '.md', english + '\n> [Original reference in Chinese](/api/generated/' + name + '.md)\n')

}

for (const en of [false, true]) {
  const path = (en ? '/en' : '') + '/docs/'
  const title = en ? '# Choose a manual\n\nCheck the version in About. Older releases have English companion guides.'
    : '# 选择手册版本\n\n在编辑器的「关于」中查看版本号。每份手册对应一次公开发行。'
  const rows = releases.map(r => '- [' + r.tag + '](' + path + r.id + '/) · ' +
    (r.bilingual ? (en ? 'English and Chinese' : '中英文原版') : (en ? 'English guide and original Chinese manual' : '中文原版与英文导读')))
  write('site' + path + 'index.md', title + '\n\n' + rows.join('\n') + '\n')
}
await Promise.all([...releases.flatMap(r => r.bilingual ? [manual(r,false),manual(r,true)] : [archive(r)]),
  ...references.map(reference)])

// VitePress 切换语言会沿用原片段标识。给同一小节同时保留两个语言的锚点，分享深链接也能定位。
for (const release of releases) {
  const keys = release.bilingual ? ['index', ...chapters.map(c => c[0])] : ['index']
  for (const key of keys) {
    const paths = ['site/docs/', 'site/en/docs/'].map(root => root + release.id + '/' + key + '.md')
    const pages = paths.map(path => readFileSync(path, 'utf8'))
    const heading = /^(##{1,5}) (.+)$/gm
    const anchors = pages.map(text => [...text.matchAll(heading)].map(m => [m[1],slugify(m[2])]))
    if (anchors[0].length !== anchors[1].length) throw Error('双语小节数不符 ' + paths[0])
    pages.forEach((page,i) => {
      let n = 0
      write(paths[i], page.replace(heading, (line, depth, title) => {
        const [otherDepth, id] = anchors[1-i][n++]
        if (depth !== otherDepth) throw Error('双语小节层级不符 ' + line)
        if (id === slugify(title)) return line
        return line + '<span class="anchor-i18n" id="' + id + '"></span>'
      }))
    })
  }
}
for (const repo of ['feathrise','feathrise_runtime']) {
  const license = await read(repo, repo === 'feathrise' ? current.sha : sdk.sha, 'LICENSE-MIT')
  write('site/public/' + repo + '-LICENSE.txt', license + '\n')
}
for (const name of media) {
  if (!/^[\w.-]+\.(webp|png|jpg)$/.test(name)) throw Error('意外图片 ' + name)
  const file = await source('feathrise', current.sha, 'docs/media/' + name)
  const image = name.endsWith('.webp') ? file : await sharp(file).webp({ quality: 91 }).toBuffer()
  write('site/public' + imageUrl(name), image)
}
console.log('Feathrise · ' + releases.length + ' 个版本 · 中英文各 ' + chapters.length + ' 章 · ' + media.size + ' 张公开配图')
