'use client'

import { createContext, useContext, useEffect, useState } from 'react'

export type Theme = 'light' | 'dark' | 'glass' | 'midnight' | 'aurora' | 'cyber' | 'sunset' | 'ocean'

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('dark')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Only access localStorage on client
    const savedTheme = localStorage.getItem('framecraft-theme') as Theme
    if (savedTheme) {
      setThemeState(savedTheme)
      document.documentElement.classList.add(savedTheme)
    } else {
      document.documentElement.classList.add('dark')
    }
  }, [])

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme)
    localStorage.setItem('framecraft-theme', newTheme)
    
    // Remove all theme classes
    document.documentElement.classList.remove(
      'light', 'dark', 'glass', 'midnight', 'aurora', 'cyber', 'sunset', 'ocean'
    )
    
    // Add new theme class
    document.documentElement.classList.add(newTheme)
  }

  // Render children immediately to avoid hydration mismatch
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}
