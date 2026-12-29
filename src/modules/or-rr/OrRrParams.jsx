import { Panel, PanelHead } from '../../components/Panel.jsx'
import { PRESETS } from './math.js'
import { SliderField } from './SliderField.jsx'

export function OrRrParams({ state, onOr, onP, onPreset }) {
  return (
    <Panel className="or-params p-5 [grid-area:params]">
      <PanelHead title="参数设置" extra={<span className="panel-kicker">输入</span>} />
      <div className="max-[799px]:grid max-[799px]:grid-cols-2 max-[799px]:gap-x-[22px] max-[620px]:block">
        <div>
          <SliderField
            id="or"
            label="比值比 OR"
            min={0.1}
            max={10}
            step={0.01}
            digits={2}
            value={state.or}
            onChange={onOr}
          />
          <div className="preset-row" aria-label="常用 OR 值">
            {PRESETS.map((preset) => (
              <button
                key={preset}
                className="preset"
                aria-pressed={preset === state.or}
                aria-label={`OR 设为 ${preset}`}
                onClick={() => onPreset(preset)}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
        <SliderField
          id="p"
          label="对照组风险 p₀"
          ariaLabel="对照组风险 p₀"
          min={0}
          max={1}
          step={0.001}
          digits={3}
          value={state.p}
          onChange={onP}
        />
      </div>
    </Panel>
  )
}
