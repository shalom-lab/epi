import { useEffect, useState } from 'react'

export function usePersistedFlag(key, fallback) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved === null ? fallback : saved === '1'
    } catch {
      return fallback
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, value ? '1' : '0')
    } catch {
      /* ignore quota / private mode */
    }
  }, [key, value])

  return [value, setValue]
}
