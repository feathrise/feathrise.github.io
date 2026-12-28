// 代码指南与手册共用主题对应关系。最后一列列出可直接跳转到该指南的手册章节。
const apiGuides = [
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
const references = [
  ['quickstart','运行 SDK 示例','SDK examples'],
  ['editor-components','工程自定义组件','Editor components'],
  ['project-rules','工程变量与触发','Variables and triggers'],
  ['cinematics','剧情演出','Cinematics'],
  ['native-plugins','原生插件开发','Native plugins'],
  ['author','编辑器作者插件','Authoring plugins']
]

// 每次发布保留独立的目录、工具链和示例。0.4 的公开下载路径沿用首次发布的名称。
export default {
  tag: '0.4.0', sha: 'b831cc3e1aae2ab135c68133fffba5f38199e383',
  editorId:'0.4', bevy:'0.20.1', avian:'0.8.0', abi:2, examples:'0.4',
  verified:'2026-12-28', guides:apiGuides, references
}
