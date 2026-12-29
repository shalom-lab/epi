import { Icon } from '../../components/Icon.jsx'
import { calc, display } from './math.js'

export function OrRrNotes({ state, open, onToggle }) {
  const values = display(calc(state.or, state.p))
  const or = state.or.toFixed(2)

  if (!open) {
    return (
      <aside id="or-rr-notes" className="notes-rail no-print">
        <button className="notes-rail-btn" aria-label="展开说明" aria-expanded="false" title="展开说明" onClick={onToggle}>
          <Icon name="left" className="h-4 w-4" />
          <Icon name="book" className="h-4 w-4 text-teal" />
          <span>说明</span>
        </button>
      </aside>
    )
  }

  return (
    <aside id="or-rr-notes" className="notes-panel panel">
      <div className="notes-panel-head">
        <div>
          <h2 className="text-sm font-[720] tracking-[-0.015em]">说明</h2>
          <p className="text-[11px] text-muted">读图与公式</p>
        </div>
        <button className="notes-close" aria-label="收起说明" aria-expanded="true" title="收起说明" onClick={onToggle}>
          <Icon name="right" className="h-4 w-4" />
        </button>
      </div>
      <div className="or-notes-body">
        <p className="notes-lead">
          固定同一个 OR，看对照组风险 p₀ 变化时，暴露组风险 p₁、相对风险 RR 和风险差 RD 如何跟着变。
        </p>

        <div className="notes-pair">
          <section>
            <h3>队列研究</h3>
            <p>暴露组与对照组。比较发病风险，常用 RR 和 RD。</p>
          </section>
          <section>
            <h3>病例对照</h3>
            <p>病例组与对照组。比较暴露比值，直接得到 OR。</p>
          </section>
        </div>
        <p className="notes-aside">两种研究里的“对照组”不是同一群人。病例对照一般不能直接估计发病风险。</p>

        <section className="notes-formula" id="or-rr-formula">
          <h3>公式</h3>
          <div className="formula-box">
            p₁ = OR × p₀ / (1 − p₀ + OR × p₀)
            <br />
            RR = p₁ / p₀
            <br />
            RD = p₁ − p₀
          </div>
          <p className="notes-live">
            当前 OR = {or}，p₀ = {values.p}，得到 p₁ = {values.q}，RD = {values.rd} 个百分点
            {state.p === 0 ? '，RR 未定义。' : `，RR = ${values.rr}。`}
          </p>
        </section>

        <p className="notes-foot">点击图中选点，悬停查看另一处读数。四格表按暴露分组，格内是组内概率。</p>
      </div>
    </aside>
  )
}
