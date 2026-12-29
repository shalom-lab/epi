import { useEffect, useRef } from 'react'
import { Icon } from '../../components/Icon.jsx'
import { calc, display } from './math.js'

export function OrRrNotes({ state, drawer, onClose }) {
  const values = display(calc(state.or, state.p))
  const or = state.or.toFixed(2)

  const dialog = useRef(null)
  useEffect(() => {
    if (drawer) dialog.current.showModal()
  }, [drawer])
  const Container = drawer ? 'dialog' : 'aside'

  return (
    <Container ref={dialog} id="or-rr-notes" className="notes-panel panel" aria-label="读图与公式"
      onCancel={onClose} onClick={event => {
        if (drawer && event.target === dialog.current) onClose()
      }}>
      <div className="notes-panel-head">
        <h2>读图与公式</h2>
        {drawer && <button className="notes-close" aria-label="收起说明" onClick={onClose}>
          <Icon name="close" />
        </button>}
      </div>
      <div className="or-notes-body">
        <p className="notes-lead">
          固定 OR 时，对照组风险越低，RR 越接近 OR。随对照组风险升高，RR 趋近于 1。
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
        <p className="notes-aside">本页的对照组指未暴露组。病例对照研究通常不能直接估计发病风险。</p>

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

        <p className="notes-foot">四格表每行概率之和为 1。没有样本量，无法据此计算病例数或置信区间。</p>
      </div>
    </Container>
  )
}
