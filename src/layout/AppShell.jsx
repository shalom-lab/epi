import { createContext, useEffect, useState } from 'react'
import { usePersistedFlag } from '../lib/persist.js'
import { Sidebar } from './Sidebar.jsx'
import { Topbar } from './Topbar.jsx'

export const NavigationContext = createContext(null)

export function AppShell({ modules, activeId, onSelect, children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = usePersistedFlag('epilab.sidebarCollapsed', false)
  const [desktopNav, setDesktopNav] = useState(() => window.innerWidth >= 1021)

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1021px)')
    const sync = () => setDesktopNav(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape' && menuOpen) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo(0, 0)
  }, [activeId])

  return (
    <div className={`app-shell ${menuOpen ? 'menu-open' : ''} ${sidebarCollapsed && desktopNav ? 'sidebar-collapsed' : ''}`}>
      <Topbar menuOpen={menuOpen} onOpenMenu={() => setMenuOpen(true)} />
      {menuOpen ? (
        <div className="fixed inset-0 z-[4] bg-[#0c242366] min-[1021px]:hidden" onClick={() => setMenuOpen(false)} />
      ) : null}
      <Sidebar
        modules={modules}
        activeId={activeId}
        onSelect={(id) => { setMenuOpen(false); onSelect(id) }}
        collapsed={sidebarCollapsed && desktopNav}
        onClose={() => setMenuOpen(false)}
      />
      <main className="app-main px-[clamp(18px,2.2vw,36px)] max-[1020px]:px-[18px] max-[720px]:px-3">
        <div className="app-stage mx-auto w-full max-w-[1760px]">
          <NavigationContext.Provider value={{ desktopNav, sidebarCollapsed, setSidebarCollapsed }}>
            {children}
          </NavigationContext.Provider>
        </div>
      </main>
    </div>
  )
}
