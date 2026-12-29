const PATHS = {
  curve: 'M3 3v18h18M6 16c1-8 5-10 14-11M7 18l2-2m3-3 2-2m3-3 2-2',
  reset: 'M3 5v6h6M4 10a8.5 8.5 0 1 1 1 7',
  save: 'M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5',
  arrow: 'm9 5 7 7-7 7',
  pointer: 'M5 4l15 7-7 2-2 7zM15 15l6 6',
  menu: 'M3 5h18M3 12h18M3 19h18',
  close: 'M5 5l14 14M19 5 5 19',
  left: 'm15 6-6 6 6 6',
  right: 'm9 6 6 6-6 6',
  book: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 0-3 3V4zm0 16h11',
}

export function Icon({ name, className = 'h-[18px] w-[18px]' }) {
  return (
    <svg
      className={`shrink-0 ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
