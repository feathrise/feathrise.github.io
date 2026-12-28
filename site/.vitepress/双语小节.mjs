// 只在渲染时给两种语言补齐小节锚点。沿用 Markdown 解析结果，跳过代码示例中的井号。
import { readFileSync } from 'node:fs'
import { slugify } from '../../versions.mjs'

function sections(tokens) {
  return tokens.flatMap((token,i) =>
    token.type === 'heading_open' && token.markup.startsWith('##') ? [[token.tag,tokens[i+1]]] : [])
}

export function configureSections(md) {
  md.core.ruler.before('inline', 'manual-sections', state => {
    const { relativePath = '', path } = state.env
    const match = relativePath.match(/^(en\/)?(docs\/[^/]+\/[^/]+\.md|(?:api|tutorials)\/(?:[^/]+\/)?[^/]+\.md)$/)
    // 参考页的英文导读与中文原文结构不同，不按标题序号推断对应关系。
    if (!match || match[2].includes('/generated/')) return
    const peer = path.slice(0, -relativePath.length) + (match[1] ? '' : 'en/') + match[2]
    const tokens = []
    md.block.parse(readFileSync(peer, 'utf8').replaceAll('\r\n','\n'), md, { path: peer }, tokens)
    const headings = sections(state.tokens)
    const other = sections(tokens)
    if (headings.length !== other.length) throw Error('双语小节数不符 ' + relativePath)
    headings.forEach(([depth,title],i) => {
      const [peerDepth,peerTitle] = other[i]
      if (depth !== peerDepth) throw Error('双语小节层级不符 ' + relativePath + ' ' + title.content)
      const id = slugify(peerTitle.content)
      if (id !== slugify(title.content)) title.content += '<span class="anchor-i18n" id="' + id + '"></span>'
    })
  })
}
