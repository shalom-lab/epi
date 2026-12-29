import { download } from '../../lib/download.js'
import { add, line, svgEl, text } from '../../lib/svg.js'
import { drawPlot } from './drawPlot.js'
import { calc, display, probabilityLabel } from './math.js'
import { riskTables } from './riskTables.js'

function drawTable(out, x, table, metrics, values, or) {
  const left = (dx, y, content, cls = '') =>
    text(out, x + dx, y, content, { 'text-anchor': 'start', class: cls })
  const right = (dx, y, content) => text(out, x + dx, y, content, { 'text-anchor': 'end' })
  left(0, 798, table.title, 'sub')
  right(480, 798, table.hint)
  left(0, 834, table.headers[0])
  const columns = [273, 474]
  columns.forEach((dx, i) => right(dx, 834, table.headers[i + 1]))
  line(out, x, 846, x + 480, 846, '#dce5ea')
  table.rows.forEach((label, i) => {
    const y = 872 + i * 35
    left(0, y, label)
    table.cells[i].forEach((cell, j) => right(columns[j], y, `${cell.symbol}  ${cell.value}`))
  })

  add(out, 'rect', { x, y: 922, width: 480, height: 106, fill: '#f4f8f8' })
  const summary = (dx, title, above, below, fraction = false) => {
    text(out, x + dx, 950, title, { class: 'sub' })
    text(out, x + dx, 981, above)
    if (fraction) line(out, x + dx - 68, 989, x + dx + 68, 989, '#82989c')
    text(out, x + dx, 1011, below)
  }
  const ratio = (dx, title, data) =>
    summary(dx, title, `暴露组${data.label} ${data.numerator}`, `对照组${data.label} ${data.denominator}`, true)
  ratio(80, 'RR  ' + values.rr, metrics.rr)
  summary(240, 'RD  ' + values.rd, 'p₁ − p₀', '百分点')
  if (metrics.or) ratio(400, 'OR  ' + or, metrics.or)
  else summary(400, 'OR  —', '设定 ' + or, '无法反推')
}

export function exportFigure(state) {
  const out = svgEl('svg', { xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 1080 1090', width: 1080, height: 1090 })
  add(
    out,
    'style',
    {},
    'text{font:15px Arial,"Microsoft YaHei","Noto Sans CJK SC",sans-serif;fill:#415d6a} .label{font-weight:bold;paint-order:stroke;stroke:white;stroke-width:5;fill:#132d38}.title{font-size:26px;font-weight:bold;fill:#132d38}.sub{font-size:18px;font-weight:bold;fill:#132d38}',
  )
  add(out, 'rect', { width: 1080, height: 1090, fill: 'white' })
  const raw = calc(state.or, state.p)
  const values = display(raw)
  const metrics = riskTables(raw)
  const or = state.or.toFixed(2)
  const left = (x, y, content, cls = '') => text(out, x, y, content, { 'text-anchor': 'start', class: cls })
  left(45, 45, 'OR 与对照组风险', 'title')
  left(45, 77, `OR = ${or}     ${probabilityLabel('p₀', values.p)}     ${probabilityLabel('p₁', values.q)}     RR ${state.p === 0 ? '' : '= '}${values.rr}     RD = ${values.rd} 个百分点`)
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
  metrics.tables.forEach((table, i) => drawTable(out, 45 + i * 510, table, metrics, values, or))
  left(45, 1064, metrics.or
    ? '按原始值计算，结果保留两位小数。转置只交换行列，分子仍取暴露组，分母仍取对照组。'
    : '端点概率按连续极限显示，无法从四格表反推 OR。')
  download(new XMLSerializer().serializeToString(out), 'image/svg+xml;charset=utf-8', `OR-${or}_p0-${state.p.toFixed(3)}.svg`)
}
