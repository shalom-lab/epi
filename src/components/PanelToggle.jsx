export function PanelToggle({ side, open, onClick }) {
  const left = side === 'left'
  const title = (open ? '收起' : '展开') + (left ? '导航' : '说明')
  return (
    <button type="button" className={`panel-toggle ${side} no-print`} title={title}
      aria-label={title} aria-expanded={open} aria-controls={left ? 'sidebar' : open ? 'or-rr-notes' : undefined}
      onClick={onClick}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <g transform={left ? undefined : 'translate(24 0) scale(-1 1)'}>
          <rect x="2" y="3.5" width="20" height="17" rx="3"/>
          <path d="M8.5 4v16"/>
          {open && <rect x="3" y="4.5" width="5" height="15" rx="1" fill="currentColor" opacity=".22" stroke="none"/>}
          <path d={open ? 'M16.5 9l-3 3 3 3' : 'M14 9l3 3-3 3'}/>
        </g>
      </svg>
      {!left && '说明'}
    </button>
  )
}
