import { useEffect, useState } from 'react'

/**
 * useTheme — manages light / dark mode.
 *
 * - Reads the saved preference from localStorage (falls back to the
 *   operating system preference on first visit).
 * - Syncs the chosen theme onto the <html> element via the
 *   `data-theme` attribute, which CSS variables react to.
 * - Persists the selection so it survives page reloads.
 */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  })

  // Apply + persist whenever the theme changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  /** Flip between light and dark. */
  const toggleTheme = () =>
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))

  return { theme, toggleTheme }
}
