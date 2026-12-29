import { useId } from 'react'

export function BrandMark({ className = 'h-10 w-10' }) {
  const gid = useId().replace(/:/g, '')
  return (
    <svg className={`shrink-0 ${className}`} viewBox="0 0 42 42" aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="6" y1="4" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#27c4ae" />
          <stop offset="1" stopColor="#0a7d6e" />
        </linearGradient>
      </defs>
      <rect width="42" height="42" rx="13" fill={`url(#${gid})`} />
      <rect x="1.15" y="1.15" width="39.7" height="39.7" rx="12" fill="none" stroke="#ffffff2e" />
      <path d="M8.5 27.5C12 12.5 30 12.5 33.5 27.5" fill="none" stroke="#fff" strokeWidth="2.7" strokeLinecap="round" />
      <path d="M8.5 14.5C12 29.5 30 29.5 33.5 14.5" fill="none" stroke="#c9f7ea" strokeWidth="2.35" strokeLinecap="round" />
      <circle cx="21" cy="21" r="3.15" fill="#fff" />
      <circle cx="21" cy="21" r="1.35" fill="#0a7d6e" />
    </svg>
  )
}
