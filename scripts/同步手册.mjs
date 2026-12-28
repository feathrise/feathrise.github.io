// npm run sync · 只生成版本目录、SDK 参考、示例摘录与许可，不写入任何手册章节。
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, posix } from 'node:path'
import { editions, editionLabel, current, sdk, references, github } from '../versions.mjs'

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

async function reference([name]) {
  const author = name === 'author'
  const [repo, version, file] = author ? ['feathrise', current, '作者插件.md'] : ['feathrise_runtime', sdk, name + '.md']
  const raw = await read(repo, version.sha, 'docs/' + file)
  const body = raw.replace(/\]\(([^)]+)\)/g, (all, url) => {
    if (/^(https?:|#)/.test(url) || references.some(([slug]) => url === slug + '.md')) return all
    return '](' + external(repo, version, url) + ')'
  })
  // 公开原文按默认分支介绍启动流程。给固定版本的读者补充首次检查入口。
  const localized = name === 'quickstart' && sdk.tag === '0.4.0'
    ? body.replace('\n', '\n\n> 运行 0.4.0 时，请先按[接入指南](../index.md)检出对应标签并核对 Cargo.lock，再从下表选择示例目录。\n')
    : body
  write('site/api/generated/' + name + '.md', localized + '\n')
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
  const title = en ? '# Choose a manual\n\nMatch the version in About. The development manual covers unreleased changes.'
    : '# 选择手册版本\n\n在编辑器「关于」中查看版本号。使用源码时可查阅开发版，其中部分功能尚未发布。'
  const rows = editions.map(r => {
    const label = r.bilingual ? (en ? 'English and Chinese' : '中英文手册')
      : (en ? 'English guide and original Chinese manual' : '中文原版与英文导读')
    return '- [' + editionLabel(r,en) + '](' + path + r.id + '/) · ' + label
  })
  write('site' + path + 'index.md', title + '\n\n' + rows.join('\n') + '\n')
}
await Promise.all(references.map(reference))
// 两种语言直接显示同一公开提交的入口和组件声明。观察器由教程中的可下载代码替换。
const main = await read('feathrise_runtime', sdk.sha, 'examples/minimal_project/src/main.rs')
const chest = await read('feathrise_runtime', sdk.sha, 'examples/support/treasure_chest.rs')
const observer = chest.indexOf('\nfn report_chest(')
if (observer < 0) throw Error('请按当前 SDK 更新宝箱示例')
write('site/api/generated/main.rs', main + '\n')
write('site/api/generated/treasure_chest.rs', chest.slice(0, observer))
for (const repo of ['feathrise','feathrise_runtime']) {
  const license = await read(repo, repo === 'feathrise' ? current.sha : sdk.sha, 'LICENSE-MIT')
  write('site/public/' + repo + '-LICENSE.txt', license + '\n')
}
console.log('Feathrise · ' + editions.length + ' 套手册 · ' + references.length + ' 篇 SDK 和插件参考')
