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
export const sdk = { tag: '0.4.0', sha: 'b831cc3e1aae2ab135c68133fffba5f38199e383' }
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

// 代码指南与手册共用主题对应关系。最后一列列出可直接跳转到该指南的手册章节。
export const apiGuides = [
  ['scenes','场景管理与启动检查','Manage scenes and check startup',['scene','projects']],
  ['character','用键盘控制角色','Move a character with the keyboard',['character']],
  ['collision','检测角色进入感应区','Detect entry into a sensor',['interaction']],
  ['animation','播放动画与切换角色状态','Play animations and switch character states',['animation','character']],
  ['ui','显示计数与绑定界面','Display a counter and bind a UI',['ui']],
  ['audio','触发一次性音效','Play a one-shot sound',['interaction','files']],
  ['gameplay','用按键触发演出','Trigger a cinematic from code',['rules','cinematics']],
  ['placements','读取每个宝箱的场景数据','Read data from each chest',['scene']],
  ['testing','无窗口测试变量与触发规则','Test variables and rules without a window',['interaction','rules']],
  ['saves','保存与恢复游戏进度','Save and restore game progress',['rules','config']],
  ['plugins','开发原生作者插件','Build a native editor plugin',['projects']],
  ['reference','Rust API 速查','Rust API reference',['projects','config']]
]
export const references = [
  ['quickstart','运行 SDK 示例','SDK examples'],
  ['editor-components','工程自定义组件','Editor components'],
  ['project-rules','工程变量与触发','Variables and triggers'],
  ['cinematics','剧情演出','Cinematics'],
  ['native-plugins','原生插件开发','Native plugins'],
  ['author','编辑器作者插件','Authoring plugins']
]

export function slugify(title) {
  return title.trim().toLowerCase().replace(/[^\p{L}\p{N}\- _]/gu,'').replaceAll(' ','-')
}
