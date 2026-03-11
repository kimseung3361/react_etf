'use client'

import { useState, useEffect, useCallback } from 'react'

export function useDarkMode() {
  const [isDark, setIsDark] = useState(false)

  const apply = useCallback((dark: boolean) => {
    if (dark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('darkMode', String(dark))
  }, [])

  const toggle = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev
      apply(next)
      return next
    })
  }, [apply])

  const init = useCallback(() => {
    const saved = localStorage.getItem('darkMode')
    const dark = saved === 'true'
    setIsDark(dark)
    apply(dark)
  }, [apply])

  return { isDark, toggle, init }
}
