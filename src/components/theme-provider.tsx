import { createContext, type ReactNode, useContext, useEffect, useState } from 'react'

import darkThemeUrl from 'primereact/resources/themes/lara-dark-blue/theme.css?url'
import lightThemeUrl from 'primereact/resources/themes/lara-light-blue/theme.css?url'

export type Theme = 'dark' | 'light' | 'system'

interface ThemeProviderProps {
  children: ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

interface ThemeProviderState {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const initialState: ThemeProviderState = {
  theme: 'system',
  setTheme: () => null
}

const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

const getOrCreateThemeLink = (): HTMLLinkElement | null => {
  if (typeof document === 'undefined') return null
  const linkId = 'primereact-theme'
  let link = document.getElementById(linkId) as HTMLLinkElement | null
  if (!link) {
    link = document.createElement('link')
    link.id = linkId
    link.rel = 'stylesheet'
    document.head.appendChild(link)
  }
  return link
}

const applyThemeToDom = (effective: 'light' | 'dark') => {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.classList.remove('light', 'dark')
  root.classList.add(effective)
  const link = getOrCreateThemeLink()
  if (link) link.href = effective === 'dark' ? darkThemeUrl : lightThemeUrl
}

export function ThemeProvider({ children, defaultTheme = 'system', storageKey = 'vite-ui-theme' }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      if (typeof window === 'undefined') return defaultTheme
      const stored = window.localStorage.getItem(storageKey) as Theme | null
      return stored ?? defaultTheme
    } catch {
      return defaultTheme
    }
  })

  useEffect(() => {
    if (typeof document === 'undefined' || typeof window === 'undefined') return
    if (theme === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      applyThemeToDom(prefersDark ? 'dark' : 'light')
      return
    }
    applyThemeToDom(theme === 'dark' ? 'dark' : 'light')
  }, [theme])

  // Sync with system theme changes when using "system"
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (theme !== 'system') return
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = () => {
      applyThemeToDom(media.matches ? 'dark' : 'light')
    }
    media.addEventListener?.('change', handleChange)
    return () => media.removeEventListener?.('change', handleChange)
  }, [theme])

  // Sync theme across tabs
  useEffect(() => {
    if (typeof window === 'undefined') return
    const handleStorage = (e: StorageEvent) => {
      if (e.key !== storageKey) return
      const next = (e.newValue as Theme | null) ?? defaultTheme
      setTheme(next)
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [storageKey, defaultTheme])

  const value = {
    theme,
    setTheme: (theme: Theme) => {
      localStorage.setItem(storageKey, theme)
      setTheme(theme)
    }
  }

  return <ThemeProviderContext.Provider value={value}>{children}</ThemeProviderContext.Provider>
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext)

  if (context === undefined) throw new Error('useTheme must be used within a ThemeProvider')

  return context
}
