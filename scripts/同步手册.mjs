// npm run sync · 生成 SDK 各版页面、兼容教程、手册版本目录与许可。发行手册原文不写入。
import { verifySnapshot } from './SDK快照.mjs'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, posix } from 'node:path'
import { editions, editionLabel, current, releases, sdk, sdkReleases, sdkEditions, github, tutorialEditions, tutorialsFor } from '../versions.mjs'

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
function external(repo, version, target) {
  const path = posix.normalize('docs/' + target)
  return github + '/' + repo + '/blob/' + version.sha + '/' + encodeURI(path)
}

async function reference([name], sdk) {
  const author = name === 'author'
  const editor = releases.find(e=>e.id===sdk.editorId)
  const [repo, version, file] = author ? ['feathrise', editor, '作者插件.md'] : ['feathrise_runtime', sdk, name + '.md']
  const raw = await read(repo, version.sha, 'docs/' + file)
  const body = raw.replace(/\]\(([^)]+)\)/g, (all, url) => {
    if (/^(https?:|#)/.test(url) || sdk.references.some(([slug]) => url === slug + '.md')) return all
    return '](' + external(repo, version, url) + ')'
  })
  const localized = name === 'quickstart' && sdk.tag === '0.4.0'
    ? body.replace('\n', '\n\n> 运行 0.4.0 时，请先按[接入指南](../index.md)检出对应标签并核对 Cargo.lock，再从下表选择示例目录。\n')
    : body
  // 英文导读里的代码只取本版的公开提交。
  const english = readFileSync('sdk/'+sdk.tag+'/translations/'+name+'.en.md','utf8')
    .replace(/@example:(rust|json)/g, (_, language) => {
      const sample = body.match(/```(?:rust|json)\n[\s\S]*?```/g)?.find(s => s.startsWith('```' + language))
      if (!sample) throw Error('缺少示例 ' + name)
      return sample
    })
  return {name,localized,english}
}

async function generateSdk(release) {
  verifySnapshot(release)
  const references = await Promise.all(release.references.map(r=>reference(r,release)))
  const main = await read('feathrise_runtime',release.sha,'examples/minimal_project/src/main.rs')
  const chest = await read('feathrise_runtime',release.sha,'examples/support/treasure_chest.rs')
  const observer = chest.indexOf('\nfn report_chest(')
  if (observer < 0) throw Error('请按当前 SDK 更新宝箱示例')
  // 同一份已验证源码供两种语言、旧网址与兼容的开发页引用。
  const rust = 'api/'+release.tag+'/generated/'
  write('site/'+rust+'main.rs',main+'\n')
  write('site/'+rust+'treasure_chest.rs',chest.slice(0,observer))
  for (const edition of sdkEditions.filter(e=>e.release===release)) {
    const routes = ['api/'+edition.id+'/']
    if (release===sdk && edition.tag) routes.push('api/')
    for (const route of routes) {
      for (const {name,localized,english} of references) {
        const path = route+'generated/'+name+'.md'
        write('site/'+path,localized+'\n')
        write('site/en/'+path,english.replaceAll('](/en/api/','](/en/'+route)+'\n> [Original reference in Chinese](/'+path+')\n')
      }
      for (const lang of ['zh','en']) {
        const root = lang==='en' ? '/en/' : '/'
        for (const slug of ['index',...release.guides.map(g=>g[0])]) {
          const file = slug+'.md'
          const doc = readFileSync('sdk/'+release.tag+'/'+lang+'/'+file,'utf8')
            .replaceAll('<<< @/api/generated/','<<< @/'+rust)
            .replaceAll('](../docs/'+release.editorId+'/',']('+root+'docs/'+edition.editorId+'/')
            .replaceAll('/feathrise_runtime/blob/'+release.tag+'/','/feathrise_runtime/blob/'+release.sha+'/')
          write('site'+root+route+file,doc)
        }
      }
    }
  }
}

for (const edition of tutorialEditions) {
  for (const lesson of tutorialsFor(edition.id)) {
    for (const root of ['/','/en/']) {
      const file = lesson.slug+'.md'
      const dir = 'site'+root+'tutorials/'
      const source = readFileSync(lesson.sources[edition.id]+root+'tutorials/'+file,'utf8')
      // 只替换配套手册链接，不改教程中示例路径和代码。
      write(dir+edition.id+'/'+file,source.replace(/\]\((\/(?:en\/)?docs\/)[^/]+\//g,(_,prefix)=>']('+prefix+edition.id+'/'))
    }
  }
}

for (const en of [false, true]) {
  const path = (en ? '/en' : '') + '/docs/'
  const title = en ? '# Choose a manual\n\nMatch the version in About. The development manual covers unreleased changes.'
    : '# 选择手册版本\n\n在编辑器「关于」中查看版本号。使用源码时可查阅开发版，其中部分功能尚未发布。'
  const rows = editions.map(r => {
    const label = r.bilingual ? (en ? 'English and Chinese' : '中英文手册')
      : (en ? 'English guide and original Chinese manual' : '中文原版与英文导读')
    return '- [' + editionLabel(r,en) + '](' + path + r.id + '/) · ' + label
  })
  write('site' + path + 'index.md', title + '\n\n' + rows.join('\n') + '\n')
}
for (const release of sdkReleases) await generateSdk(release)
for (const repo of ['feathrise','feathrise_runtime']) {
  const license = await read(repo, repo === 'feathrise' ? current.sha : sdk.sha, 'LICENSE-MIT')
  write('site/public/' + repo + '-LICENSE.txt', license + '\n')
}
console.log('Feathrise · '+editions.length+' 套手册 · '+sdkEditions.length+' 套 SDK 文档 · '+tutorialEditions.length+' 个教程版本')
