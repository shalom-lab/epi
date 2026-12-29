import { Panel, PanelHead } from '../../components/Panel.jsx'
import { calc, display } from './math.js'
import { riskTables } from './riskTables.js'

const ROWS = [
  ['p', '对照组风险 p₀'],
  ['q', '暴露组风险 p₁'],
  ['rr', '相对风险 RR'],
  ['rd', '风险差 RD', '百分点'],
]

function Fraction({ ratio }) {
  const { label, numerator, denominator } = ratio
  const description = `分子为暴露组${label} ${numerator}，分母为对照组${label} ${denominator}`
  return (
    <div className="risk-fraction" title={description}>
      <span><span className="sr-only">分子</span>暴露组 <b>{numerator}</b></span>
      <span><span className="sr-only">分母</span>对照组 <b>{denominator}</b></span>
    </div>
  )
}

function RiskTable({ table, selected, rr, or, orValue }) {
  return (
    <section className="risk-table">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-bold">{table.title}</h3>
        <span className="text-xs text-muted">{table.hint}</span>
      </div>
      <table className="table-card" aria-label={table.title + '，' + table.hint}>
        <thead>
          <tr>{table.headers.map(label => <th key={label} scope="col">{label}</th>)}</tr>
        </thead>
        <tbody>
          {table.rows.map((label, index) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {table.cells[index].map(cell => (
                <td key={cell.symbol} className={cell.event ? 'text-pine' : ''}>
                  <span className="mr-1 text-[11px] font-normal text-muted">{cell.symbol}</span>
                  {cell.value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="risk-summary">
        <div>
          <strong className="text-indigo">RR <b>{selected.rr}</b></strong>
          <Fraction ratio={rr} />
        </div>
        <div>
          <strong className="text-ink">RD <b>{selected.rd}</b></strong>
          <div>p₁ − p₀</div>
          <div>百分点</div>
        </div>
        <div>
          <strong className="text-pine">OR <b>{or ? orValue : '—'}</b></strong>
          {or ? <Fraction ratio={or} /> : <div>设定 {orValue}<br />无法反推</div>}
        </div>
      </div>
    </section>
  )
}

export function OrRrResults({ state, hoverP }) {
  const values = calc(state.or, state.p)
  const selected = display(values)
  const preview = hoverP === null ? null : display(calc(state.or, hoverP))
  const { tables, rr, or } = riskTables(values)

  return (
    <Panel className="or-results relative p-5 [grid-area:results]">
      <PanelHead title="数值对比" extra={<span className="panel-kicker">{preview ? '悬停对比' : '当前选点'}</span>} />
      <div className="metric-grid" aria-label="选中与悬停位置的风险对比">
        {ROWS.map(([key, label, hint]) => (
          <div className="metric-tile" key={key}>
            <span>
              {label}
              {hint ? `（${hint}）` : ''}
            </span>
            <strong>{selected[key]}</strong>
            {preview && <small aria-label={`悬停 ${preview[key]}`}>{preview[key]}</small>}
          </div>
        ))}
      </div>
      {tables.map(table => (
        <RiskTable key={table.title} table={table} selected={selected} rr={rr} or={or} orValue={state.or.toFixed(2)} />
      ))}
      <span className="sr-only" aria-live="polite">
        暴露组风险 {selected.q}，相对风险 {selected.rr}，风险差 {selected.rd} 个百分点
      </span>
    </Panel>
  )
}
