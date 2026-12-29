import { BrandMark } from '../components/BrandMark.jsx'
import { Icon } from '../components/Icon.jsx'

export function Topbar({ menuOpen, onOpenMenu }) {
  return (
    <header className="topbar no-print sticky top-0 z-[6] h-[54px] items-center gap-3 border-b border-rule px-5 max-[720px]:px-3">
      <button
        className="grid h-9 w-9 place-items-center"
        aria-label="打开导航"
        aria-expanded={menuOpen}
        aria-controls="sidebar"
        onClick={onOpenMenu}
      >
        <Icon name="menu" />
      </button>
      <BrandMark className="h-8 w-8" />
      <b className="text-[19px] tracking-[-0.7px]">EpiLab</b>
      <small className="text-xs text-muted">流行病学交互实验室</small>
    </header>
  )
}
