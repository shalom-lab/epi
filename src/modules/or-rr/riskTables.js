import { prob } from './math.js'

function odds(risk) {
  const value = risk / (1 - risk)
  return value < 0.005 ? '<0.01' : value.toFixed(2)
}

export function riskTables({ p, q }) {
  const groups = ['暴露组', '对照组']
  const events = ['事件发生', '事件未发生']
  const cells = [q, p].map((risk, index) => {
    const symbol = index === 0 ? 'p₁' : 'p₀'
    return [
      { symbol, value: prob(risk), event: true },
      { symbol: '1 − ' + symbol, value: prob(risk, true), event: false },
    ]
  })
  const tables = [
    {
      title: '2 × 2 四格表', hint: '组内概率 · 每行合计 1',
      headers: ['组别', ...events], rows: groups, cells,
    },
    {
      title: '转置四格表', hint: '组内概率 · 每列合计 1',
      headers: ['事件', ...groups], rows: events,
      cells: events.map((_, col) => cells.map(row => row[col])),
    },
  ]

  // Transposing the display does not change which group is the denominator.
  const rr = { label: '风险', numerator: cells[0][0].value, denominator: cells[1][0].value }
  const or = p === 0 || p === 1 ? null : { label: '事件比值', numerator: odds(q), denominator: odds(p) }
  return { tables, rr, or }
}
