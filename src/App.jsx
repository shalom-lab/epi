import { useEffect, useState } from 'react'
import { AppShell } from './layout/AppShell.jsx'
import { findModule, modules } from './modules/registry.js'

function readHash() {
  return findModule(location.hash.slice(1)).id
}

export default function App() {
  const [activeId, setActiveId] = useState(readHash)
  const [moduleStates, setModuleStates] = useState(() =>
    Object.fromEntries(modules.map((mod) => [mod.id, mod.initial()])),
  )
  const active = findModule(activeId)
  const Page = active.Page

  useEffect(() => {
    const onHash = () => setActiveId(readHash())
    window.addEventListener('hashchange', onHash)
    if (!location.hash) history.replaceState(null, '', `#${activeId}`)
    document.title = `${active.title} · EpiLab`
    return () => window.removeEventListener('hashchange', onHash)
  }, [active, activeId])

  const select = (id) => {
    setActiveId(id)
    location.hash = id
  }

  return (
    <AppShell modules={modules} activeId={active.id} onSelect={select}>
      <Page
        state={moduleStates[active.id]}
        setState={(updater) =>
          setModuleStates((prev) => ({
            ...prev,
            [active.id]: typeof updater === 'function' ? updater(prev[active.id]) : updater,
          }))
        }
      />
    </AppShell>
  )
}
