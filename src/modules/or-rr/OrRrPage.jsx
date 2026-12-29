import { useContext, useEffect, useState } from 'react'
import { usePersistedFlag } from '../../lib/persist.js'
import { ShareButton } from '../../components/ShareButton.jsx'
import { Button } from '../../components/Button.jsx'
import { exportFigure } from './exportFigure.js'
import { NavigationContext } from '../../layout/AppShell.jsx'
import { PanelToggle } from '../../components/PanelToggle.jsx'
import { initialState } from './math.js'
import { OrRrCharts } from './OrRrCharts.jsx'
import { OrRrNotes } from './OrRrNotes.jsx'
import { OrRrParams } from './OrRrParams.jsx'
import { OrRrResults } from './OrRrResults.jsx'

export function OrRrPage({ state, setState }) {
  const [hoverP, setHoverP] = useState(null)
  const { desktopNav, sidebarCollapsed, setSidebarCollapsed } = useContext(NavigationContext)
  const [wide, setWide] = useState(() => window.innerWidth >= 1240)
  const [pinned, setPinned] = usePersistedFlag('epilab.notesOpen', true)
  const [drawer, setDrawer] = useState(false)
  const notesOpen = wide ? pinned : drawer
  const setNotesOpen = wide ? setPinned : setDrawer
  const pageState = state ?? initialState()

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1240px)')
    const sync = () => {
      setWide(media.matches)
      setDrawer(false)
    }
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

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

  return (
    <article className="or-page">
      <header className="or-head">
        <div className="or-heading">
          {desktopNav && (
            <PanelToggle side="left" open={!sidebarCollapsed} onClick={() => setSidebarCollapsed(!sidebarCollapsed)} />
          )}
          <h1>OR 与对照组风险</h1>
        </div>
        <div className="or-head-actions no-print">
          <ShareButton />
          <Button icon="reset" onClick={() => update(initialState())}>
            重置
          </Button>
          <Button icon="save" primary onClick={() => exportFigure(pageState)}>
            导出图表
          </Button>
          <PanelToggle side="right" open={notesOpen} onClick={() => setNotesOpen(!notesOpen)} />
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
        {notesOpen && <OrRrNotes state={pageState} drawer={!wide} onClose={() => setNotesOpen(false)} />}
      </div>
    </article>
  )
}
