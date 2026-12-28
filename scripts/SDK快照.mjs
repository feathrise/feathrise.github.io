// npm run snapshot -- <SDK 标签>。使用 Node.js 24 和 npm，先完整构建，成功后才写入新版本校验清单。
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { releases, sdkReleases } from '../versions.mjs'

const key = sdk=>'sdk/'+sdk.tag+'/snapshot.json'
function manifest(sdk) {
  const editor = releases.find(e=>e.id===sdk.editorId)
  const unique = (list,name)=>new Set(list.map(s=>s[name])).size===list.length
  if (!editor || !unique(sdkReleases,'tag') || !unique(sdkReleases,'examples') ||
      !/^[0-9]+\.[0-9]+\.[0-9]+(?:-[\w.-]+)?$/.test(sdk.tag) || !/^[a-f0-9]{40}$/.test(sdk.sha) ||
      !sdk.bevy || !sdk.avian || !sdk.abi || !sdk.verified)
    throw Error('检查 SDK 标签、固定提交、编辑器配套、依赖版本和验证日期 '+sdk.tag)

  const base = 'sdk/'+sdk.tag+'/'
  const files = {}
  function collect(dir,required) {
    const found = readdirSync(dir).sort()
    if (!found.length || (required && found.join()!==required.sort().join())) throw Error('快照文件清单不符 '+dir)
    for (const name of found) {
      // Windows 与 Pages 的检出换行符可以不同。快照收录的都是文本源码。
      const path = dir+name
      const source = readFileSync(path,'utf8').replaceAll('\r\n','\n')
      files[path] = createHash('sha256').update(source).digest('hex')
    }
  }
  for (const lang of ['zh','en']) collect(base+lang+'/', ['index.md',...sdk.guides.map(([s])=>s+'.md')])
  collect(base+'translations/',sdk.references.map(([s])=>s+'.en.md'))
  collect('site/public/examples/'+sdk.examples+'/')
  return JSON.stringify({sdk,editor,files},null,2)+'\n'
}

export function verifySnapshot(sdk) {
  const expected = manifest(sdk)
  if (!existsSync(key(sdk)) && process.env.FEATHRISE_SNAPSHOT===sdk.tag) return
  if (!existsSync(key(sdk)) || readFileSync(key(sdk),'utf8').replaceAll('\r\n','\n')!==expected)
    throw Error('SDK '+sdk.tag+' 快照缺失或与归档不符。请保留旧版，在新目录登记并验证新版本。')
}

if (import.meta.url===pathToFileURL(process.argv[1]).href) {
  const sdk = sdkReleases.find(s=>s.tag===process.argv[2])
  if (!sdk || !process.env.npm_execpath) throw Error('在版本表登记后执行 npm run snapshot -- <SDK 标签>')
  if (existsSync(key(sdk))) throw Error('禁止覆盖已收录的版本 '+sdk.tag)
  const before = manifest(sdk)
  execFileSync(process.execPath,[process.env.npm_execpath,'run','build'],{
    stdio:'inherit',env:{...process.env,FEATHRISE_SNAPSHOT:sdk.tag}
  })
  if (manifest(sdk)!==before) throw Error('构建期间源码发生变化，请重新核对')
  writeFileSync(key(sdk),before,{flag:'wx'})
  console.log('已冻结 '+key(sdk))
}
