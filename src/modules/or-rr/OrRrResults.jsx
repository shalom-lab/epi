import { Panel, PanelHead } from '../../components/Panel.jsx'
import { calc, display, prob } from './math.js'

const ROWS = [
  ['p', '对照组风险 p₀'],
  ['q', '暴露组风险 p₁'],
  ['rr', '相对风险 RR'],
  ['rd', '风险差 RD', '百分点'],
]

export function OrRrResults({ state, hoverP }) {
  const values = calc(state.or, state.p)
  const selected = display(values)
  const preview = hoverP === null ? null : display(calc(state.or, hoverP))
  const shown = display(values)
  const cells = [
    [prob(values.q), prob(1 - values.q)],
    [prob(values.p), prob(1 - values.p)],
  ]

  return (
    <Panel className="or-results relative p-5 [grid-area:results]">
      <PanelHead title="数值对比" extra={<span className="panel-kicker">{preview ? "悬停对比" : "当前选点"}</span>} />
      <div className="metric-grid" aria-label="选中与悬停位置的风险对比">
        {ROWS.map(([key, label, hint]) => (
          <div className="metric-tile" key={key}>
            <span>
              {label}
              {hint ? `（${hint}）` : ''}
            </span>
            <strong>{selected[key]}</strong>
            <small className={preview ? 'is-hover' : ''}>{preview ? `悬停 ${preview[key]}` : ''}</small>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <h2 className="text-sm font-[700] tracking-[-0.015em]">2 × 2 四格表</h2>
        <span className="text-xs text-muted">组内概率</span>
      </div>
      <table className="table-card mt-1" aria-label="选中点的组内事件概率">
        <thead>
          <tr>
            <th className="text-left" scope="col">
              组别
            </th>
            <th scope="col">事件发生</th>
            <th scope="col">事件未发生</th>
          </tr>
        </thead>
        <tbody>
          {['暴露组', '对照组'].map((label, index) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td className="font-semibold text-pine">
                <span className="mr-1 text-[11px] font-normal text-muted">{index === 0 ? 'p₁' : 'p₀'}</span>
                {cells[index][0]}
              </td>
              <td className="font-semibold">
                <span className="mr-1 text-[11px] font-normal text-muted">{index === 0 ? '1 − p₁' : '1 − p₀'}</span>
                {cells[index][1]}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {values.p === 0 || values.p === 1 ? (
        <p className="mt-2 rounded-lg bg-peach px-3 py-[9px] text-xs text-[#8a4c12]">
          {values.p === 0 ? '此处 p₁ 取极限值 0，RR 为 0/0，未定义。' : '此处 p₁ 取极限值 1，无法从四格表反推 OR。'}
        </p>
      ) : null}
      <span className="absolute h-px w-px overflow-hidden [clip-path:inset(50%)]" aria-live="polite">
        暴露组风险 {shown.q}，相对风险 {shown.rr}，风险差 {shown.rd} 个百分点
      </span>
    </Panel>
  )
}
