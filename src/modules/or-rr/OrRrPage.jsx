import { useMemo, useState } from 'react'
import { usePersistedFlag } from '../../lib/persist.js'
import { Button } from '../../components/Button.jsx'
import { exportFigure } from './exportFigure.js'
import { calc, display, initialState } from './math.js'
import { OrRrCharts } from './OrRrCharts.jsx'
import { OrRrNotes } from './OrRrNotes.jsx'
import { OrRrParams } from './OrRrParams.jsx'
import { OrRrResults } from './OrRrResults.jsx'

export function OrRrPage({ state, setState }) {
  const [hoverP, setHoverP] = useState(null)
  const [notesOpen, setNotesOpen] = usePersistedFlag('epilab.notesOpen', window.innerWidth >= 1280)
  const current = state ?? initialState()
  const readout = display(calc(current.or, current.p))

  const update = (patch) => {
    setHoverP(null)
    setState((prev) => ({ ...(prev ?? initialState()), ...patch }))
  }

  const toggle = (key) => {
    const pair = { risk: 'ref', ref: 'risk', rr: 'or', or: 'rr' }
    setState((prev) => {
      const base = prev ?? initialState()
      const visible = { ...base.visible, [key]: !base.visible[key] }
      if (!visible[key] && !visible[pair[key]]) visible[pair[key]] = true
      return { ...base, visible }
    })
  }

  const pageState = useMemo(() => current, [current])

  return (
    <article className="or-page">
      <header className="or-head">
        <div>
          <div className="or-kicker">
            <b>模块 01</b>
            <i />
            <span>效应量</span>
          </div>
          <h1>OR 与对照组风险</h1>
          <p>同一个比值比（OR），在不同对照组风险下对应多大的相对风险和风险差？</p>
        </div>
        <div className="or-head-actions no-print">
          <div className="readout" aria-label="当前选中读数">
            <span>
              <b>OR</b>
              <strong>{pageState.or.toFixed(2)}</strong>
            </span>
            <span>
              <b>p₀</b>
              <strong>{readout.p}</strong>
            </span>
            <span>
              <b>RR</b>
              <strong>{readout.rr}</strong>
            </span>
            <span>
              <b>RD</b>
              <strong>{readout.rd}</strong>
            </span>
          </div>
          <Button icon="reset" onClick={() => update(initialState())}>
            重置
          </Button>
          <Button icon="save" primary onClick={() => exportFigure(pageState)}>
            导出图表
          </Button>
        </div>
      </header>
      <div className={`or-workspace ${notesOpen ? 'notes-open' : 'notes-collapsed'}`}>
        <div className="or-board">
          <OrRrCharts
            state={pageState}
            hoverP={hoverP}
            onHover={setHoverP}
            onSelect={(p) => update({ p })}
            onToggle={toggle}
          />
          <OrRrParams
            state={pageState}
            onOr={(or) => update({ or })}
            onP={(p) => update({ p })}
            onPreset={(or) => update({ or })}
          />
          <OrRrResults state={pageState} hoverP={hoverP} />
        </div>
        <OrRrNotes state={pageState} open={notesOpen} onToggle={() => setNotesOpen((value) => !value)} />
      </div>
    </article>
  )
}
