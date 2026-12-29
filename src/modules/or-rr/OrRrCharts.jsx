import { Icon } from '../../components/Icon.jsx'
import { PlotFigure } from './PlotFigure.jsx'

function LegendButton({ pressed, children, tone, onClick, dashed = false }) {
  return (
    <button className="plot-legend" aria-pressed={pressed} onClick={onClick}>
      <span className={`swatch ${tone === 'rr' ? 'rr' : ''} ${dashed ? 'dash' : ''}`} />
      {children}
    </button>
  )
}

export function OrRrCharts({ state, hoverP, onHover, onSelect, onToggle }) {
  return (
    <section className="or-plots panel" aria-label="两张共享横坐标的联动图">
      <figure className="m-0 flex min-h-0 flex-1 flex-col px-[18px] pt-[16px] pb-2 max-[1170px]:px-[14px] max-[620px]:px-[11px]">
        <figcaption className="mb-[6px] flex flex-wrap items-center justify-between gap-[9px]">
          <div className="plot-title">
            <span className="plot-badge">A</span>
            暴露组风险
          </div>
          <div className="flex flex-wrap items-center gap-[12px] max-[620px]:gap-2.5">
            <LegendButton pressed={state.visible.risk} onClick={() => onToggle('risk')}>
              暴露组 p₁
            </LegendButton>
            <LegendButton pressed={state.visible.ref} dashed onClick={() => onToggle('ref')}>
              p₁ = p₀
            </LegendButton>
          </div>
        </figcaption>
        <PlotFigure kind="risk" state={state} hoverP={hoverP} onHover={onHover} onSelect={onSelect} />
      </figure>
      <figure className="m-0 flex min-h-0 flex-1 flex-col border-t border-subrule px-[18px] pt-[14px] pb-2 max-[1170px]:px-[14px] max-[620px]:px-[11px]">
        <figcaption className="mb-[6px] flex flex-wrap items-center justify-between gap-[9px]">
          <div className="plot-title">
            <span className="plot-badge rr">B</span>
            相对风险
          </div>
          <div className="flex flex-wrap items-center gap-[12px] max-[620px]:gap-2.5">
            <LegendButton pressed={state.visible.rr} tone="rr" onClick={() => onToggle('rr')}>
              相对风险 RR
            </LegendButton>
            <LegendButton pressed={state.visible.or} dashed onClick={() => onToggle('or')}>
              OR = {state.or.toFixed(2)}
            </LegendButton>
          </div>
        </figcaption>
        <PlotFigure kind="rr" state={state} hoverP={hoverP} onHover={onHover} onSelect={onSelect} />
      </figure>
      <p className="plot-hint">
        <Icon name="pointer" className="h-4 w-4 text-teal" />
        <span>点击任一图固定选点，悬停查看另一组结果。点击图例可隐藏曲线。</span>
      </p>
    </section>
  )
}
