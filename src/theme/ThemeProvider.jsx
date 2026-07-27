/* eslint-disable react-refresh/only-export-components */
import { useEffect } from 'react'

export const defaultPreferences = {
  animations: true,
  compact: false,
  largeText: false,
  highContrast: false,
  largeControls: false,
  reduceTransparency: false,
  quietSuccess: false,
  hideSystemStatus: false,
}

export const readPreferences = () => {
  try { return { ...defaultPreferences, ...JSON.parse(localStorage.getItem('sokanex-preferences') || '{}') } }
  catch { return defaultPreferences }
}

export const applyPreferences = (preferences) => {
  const root = document.documentElement
  root.classList.toggle('reduce-motion', !preferences.animations)
  root.classList.toggle('compact-ui', preferences.compact)
  root.classList.toggle('large-text', preferences.largeText)
  root.classList.toggle('high-contrast', preferences.highContrast)
  root.classList.toggle('large-controls', preferences.largeControls)
  root.classList.toggle('solid-panels', preferences.reduceTransparency)
  root.classList.toggle('hide-system-status', preferences.hideSystemStatus)
}

export function ThemeProvider({ children }) {
  useEffect(() => {
    document.documentElement.classList.add('dark')
    document.documentElement.style.colorScheme = 'dark'
    localStorage.setItem('sokanex-theme', 'dark')
    document.documentElement.dataset.accent = localStorage.getItem('sokanex-accent') || 'blue'
    document.documentElement.dataset.fontSize = localStorage.getItem('sokanex-font-size') || 'medium'
    document.documentElement.dataset.surface = localStorage.getItem('sokanex-surface') || 'navy'
    document.documentElement.classList.toggle('hide-market-charts', localStorage.getItem('sokanex-show-charts') === 'false')
    document.documentElement.classList.toggle('appearance-reduce-motion', localStorage.getItem('sokanex-soft-motion') === 'false')
    const sync = (event) => applyPreferences(event.detail || readPreferences())
    applyPreferences(readPreferences())
    window.addEventListener('sokanex:preferences', sync)
    return () => window.removeEventListener('sokanex:preferences', sync)
  }, [])
  return children
}
