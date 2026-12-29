import { BrandMark } from '../components/BrandMark.jsx'
import { Icon } from '../components/Icon.jsx'

function SideArt() {
  return (
    <svg className="side-art mb-3 block w-full" viewBox="0 0 170 90" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => {
        const d = `M1 78 C ${18 + i * 6} ${14 + i * 7} ${113 + i * 4} ${83 - i * 7} 169 9`
        return (
          <path
            key={d}
            d={d}
            fill="none"
            stroke="#8fd9c8"
            strokeWidth="1.15"
            opacity={0.16 + Math.abs(i - 4.5) * 0.07}
          />
        )
      })}
    </svg>
  )
}

export function Sidebar({ modules, activeId, onSelect, collapsed, onToggle, onClose }) {
  return (
    <aside
      id="sidebar"
      className={`sidebar no-print fixed inset-y-0 left-0 z-[5] flex-col overflow-auto ${
        collapsed ? 'sidebar-collapsed px-2.5 pt-5 pb-4' : 'px-4 pt-7 pb-5 max-[1170px]:px-3 max-[1020px]:px-4'
      }`}
    >
      <div className={`flex items-center ${collapsed ? 'mb-4 justify-center' : 'mb-7 mx-[8px] gap-[11px] max-[1170px]:mx-1.5'}`}>
        <BrandMark className={collapsed ? 'h-9 w-9' : 'h-10 w-10'} />
        {collapsed ? null : (
          <div>
            <strong className="brand-title block text-[23px] leading-[1.1] tracking-[-0.9px]">EpiLab</strong>
            <small className="brand-sub mt-1 block text-[11px] tracking-[0.16em]">流行病学实验室</small>
          </div>
        )}
        <button className="ml-auto hidden h-9 w-9 place-items-center text-[#d5e7e2] max-[1020px]:grid" aria-label="关闭导航" onClick={onClose}>
          <Icon name="close" />
        </button>
      </div>
      {collapsed ? <div className="mx-auto mb-3 h-px w-8 bg-[#2a5550]" /> : (
        <div className="nav-head mb-2 mx-[13px] flex items-center justify-between text-[11px] font-semibold tracking-[0.12em]">
          交互模块
        </div>
      )}
      <nav className={`flex flex-col ${collapsed ? 'items-center gap-1.5' : 'gap-[5px]'}`} aria-label="模块导航">
        {modules.map((mod) => {
          const current = mod.id === activeId
          return (
            <a
              key={mod.id}
              href={`#${mod.id}`}
              title={mod.title}
              className={`nav-item flex items-center rounded-[12px] font-medium ${
                collapsed
                  ? 'h-10 w-10 justify-center'
                  : 'min-h-[46px] gap-[11px] px-[13px] py-[11px] max-[1170px]:gap-2 max-[1170px]:px-2.5'
              } ${current ? 'current font-[700]' : ''}`}
              aria-current={current ? 'page' : undefined}
              onClick={(event) => {
                event.preventDefault()
                onSelect(mod.id)
              }}
            >
              <Icon name={mod.icon || 'curve'} />
              {collapsed ? <span className="sr-only">{mod.title}</span> : mod.title}
              {!collapsed && current ? <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-[#b7f3df]" /> : null}
            </a>
          )
        })}
      </nav>
      <div className={`mt-auto ${collapsed ? 'flex justify-center pt-6' : 'px-2 pt-8'}`}>
        {collapsed ? null : <SideArt />}
        <button
          className={`sidebar-toggle hidden items-center rounded-[11px] min-[1021px]:flex ${
            collapsed
              ? 'h-10 w-10 justify-center border'
              : 'mb-3 h-9 w-full gap-2 border px-2.5 text-[13px] font-medium'
          }`}
          aria-label={collapsed ? '展开导航' : '收起导航'}
          aria-expanded={!collapsed}
          title={collapsed ? '展开导航' : '收起导航'}
          onClick={onToggle}
        >
          <Icon name={collapsed ? 'right' : 'left'} />
          {collapsed ? null : <span>收起导航</span>}
        </button>
        {collapsed ? null : (
          <div className="side-foot flex items-center justify-between text-[11px] font-semibold tracking-[0.12em]">
            <span>EPILAB</span>
            <span>v1.0</span>
          </div>
        )}
      </div>
    </aside>
  )
}
