import { download } from '../../lib/download.js'
import { add, line, svgEl, text } from '../../lib/svg.js'
import { drawPlot } from './drawPlot.js'
import { calc, display, prob } from './math.js'

export function exportFigure(state) {
  const out = svgEl('svg', { xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 1080 940', width: 1080, height: 940 })
  add(
    out,
    'style',
    {},
    'text{font:15px Arial,"Microsoft YaHei","Noto Sans CJK SC",sans-serif;fill:#415d6a} .label{font-weight:bold;paint-order:stroke;stroke:white;stroke-width:5;fill:#132d38}.title{font-size:26px;font-weight:bold;fill:#132d38}.sub{font-size:18px;font-weight:bold;fill:#132d38}',
  )
  add(out, 'rect', { width: 1080, height: 940, fill: 'white' })
  const values = display(calc(state.or, state.p))
  const or = state.or.toFixed(2)
  const left = (x, y, content, cls = '') => text(out, x, y, content, { 'text-anchor': 'start', class: cls })
  left(45, 45, 'OR 与对照组风险', 'title')
  left(45, 77, `OR = ${or}     p₀ = ${values.p}     p₁ = ${values.q}     RR ${state.p === 0 ? '' : '= '}${values.rr}     RD = ${values.rd} 个百分点`)
  for (const [kind, offset, title, main, ref] of [
    ['risk', 115, 'A    暴露组风险', '实线   p₁', '虚线   p₁ = p₀'],
    ['rr', 445, 'B    相对风险', '实线   RR', `虚线   OR = ${or}`],
  ]) {
    left(45, offset, title, 'sub')
    if (state.visible[kind]) left(700, offset, main)
    if (state.visible[kind === 'rr' ? 'or' : 'ref']) left(860, offset, ref)
    const nested = add(out, 'svg', { x: 42, y: offset + 11, width: 990, height: 285 })
    drawPlot(nested, kind, state, 990, 285)
    nested.querySelector('[data-hit]')?.remove()
  }
  line(out, 45, 764, 1035, 764, '#dce5ea')
  left(45, 810, '四格表', 'sub')
  left(45, 842, '按暴露分组')
  left(375, 804, '组别')
  left(591, 804, '事件发生')
  left(831, 804, '事件未发生')
  for (const [index, label, p] of [
    [0, '暴露组', values.q],
    [1, '对照组', values.p],
  ]) {
    const y = 842 + index * 34
    left(375, y, label)
    left(591, y, p)
    left(831, y, prob(1 - Number(p)))
  }
  if (state.p === 0 || state.p === 1) left(45, 914, '端点概率按连续极限显示，无法从四格表反推 OR。')
  download(new XMLSerializer().serializeToString(out), 'image/svg+xml;charset=utf-8', `OR-${or}_p0-${state.p.toFixed(3)}.svg`)
}
