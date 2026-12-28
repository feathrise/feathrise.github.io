import sdk040 from './sdk/0.4.0/version.mjs'

// 发行表只收录已发布的版本。开发手册独立维护，下载、SDK 和默认入口始终跟随最新发行版。
export const github = 'https://github.com/feathrise'
export const editor = github + '/feathrise'
export const releases = [
  { id: '0.4', tag: '0.4.0-preview.1', sha: '0786c7fee42d01383eb0c6abb586d7c3682cf2c3', bilingual: true },
  { id: '0.3', tag: '0.3.0-preview.1', sha: '22606c64aae5570af4b63126df9ea36030969c65' },
  { id: '0.2', tag: '0.2.0-preview.1', sha: '0694c93fb388589b17421690b43a41d682fd0db1' },
  { id: '0.1', tag: '0.1.0-preview.2', sha: 'f0eaa76029368a06621295225ec353a0ad6a4510' },
  { id: '0.1-preview-1', tag: '0.1.0-preview.1', sha: '6297e46906c4bf139c07b26888bf81fee8a1af91' },
]
export const current = releases[0]
export const development = { id: 'next', bilingual: true }
export const editions = [current, development, ...releases.slice(1)]
export const editionLabel = (edition, en) => edition.tag ?? (en ? 'Development' : '开发版')
// 编辑器版本号与 SDK 标签独立。开发版未验证新 SDK 时，明确复用上次验证的快照。
export const sdkReleases = [sdk040]
export const sdk = sdkReleases[0]
export const sdkEditions = [
  ...sdkReleases.map(release=>({id:release.tag,tag:release.tag,editorId:release.editorId,release})),
  {id:'next',editorId:'next',release:sdk}
]
// 教程按文章声明适用版本。相同目录共用一份双语正文，操作不兼容时再指定其他目录。
const liftVersions = { '0.4':'site', next:'site' }
export const tutorials = [
  {slug:'index',cn:'制作一座升降台',en:'Build a working lift',minutes:15,sources:liftVersions},
  {slug:'cinematic',cn:'制作第一段演出',en:'Direct a cinematic',minutes:10,sources:liftVersions}
]
export const tutorialsFor = id=>tutorials.filter(t=>Object.hasOwn(t.sources,id))
export const tutorialEditions = editions.filter(e=>tutorialsFor(e.id).length)
const sections = { docs:editions, tutorials:tutorialEditions, api:sdkEditions }

// 根据当前页面得到同一语言下的配套入口。旧网址等价于默认版本，老手册不猜配套关系。
export function pageVersions(path) {
  const en = path.startsWith('en/')
  const prefix = en ? '/en/' : '/'
  const [section, ...parts] = path.replace(/^en\//,'').replace(/\.(?:md|html)$/,'').split('/')
  const options = Object.hasOwn(sections,section) ? sections[section] : []
  const explicit = options.find(r=>r.id===parts[0])
  const selected = explicit ?? (section==='docs' ? undefined : options[0])
  if (explicit) parts.shift()
  const slug = parts.join('/') || 'index'
  const manual = section==='api' ? editions.find(r=>r.id===selected.editorId) : selected ?? current
  const api = section==='api' ? selected : sdkEditions.find(r=>manual.sdk ? r.tag===manual.sdk : r.editorId===manual.id)
  const lessons = tutorialEditions.find(r=>r.id===manual.id)
  const ids = {docs:manual.id,api:api?.id,tutorials:lessons?.id}
  const href = (key,id=ids[key])=>prefix+key+'/'+(id ? id+'/' : '')
  return {en,section,options,selected,slug,manual,api,lessons,ids,href,alias:!!selected && !explicit}
}
export const installer = 'feathrise-v' + current.tag + '-windows-x86_64.exe'
export const checksum = 'b2a234b873c74149d330570666c5d7f53ed65ae08832275d909833da5612196d'

// 中英文和分章版本共用页面名。已发布的路径与文档快照一起保留。
export const chapters = [
  ['projects','工程与双模式视口','Projects and Viewport Modes'],
  ['files','文件、资产和文档','Files, Assets, and Documents'],
  ['scene','视口与场景组织','Viewport and Scene Organization'],
  ['environment','环境、灯光和风','Environment, Lighting, and Wind'],
  ['terrain','地形、植被与水域','Terrain, Vegetation, and Water'],
  ['buildings','建筑、院落与围墙','Buildings, Courtyards, and Walls'],
  ['modeling','建模、UV 与材质','Modeling, UVs, and Materials'],
  ['character','角色与动画','Characters and Animation'],
  ['animation','模型动作和动画状态机','Model Animation and State Machines'],
  ['timeline','制作场景动画','Animate Scene Objects'],
  ['ui','制作界面布局','Design UI Layouts'],
  ['interaction','交互、碰撞与区域','Interaction, Collision, and Regions'],
  ['rules','工程变量与触发规则','Project Variables and Trigger Rules'],
  ['cinematics','制作剧情演出','Create a Cinematic'],
  ['export','交付工程和视频','Deliver a Project or Video'],
  ['shortcuts','快捷键速查','Shortcut Reference'],
  ['config','配置与文件位置','Configuration and File Locations']
]

export function slugify(title) {
  return title.trim().toLowerCase().replace(/[^\p{L}\p{N}\- _]/gu,'').replaceAll(' ','-')
}
