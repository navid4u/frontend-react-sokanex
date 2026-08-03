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

export const applyTheme = (theme) => {
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches
  const dark = theme === 'dark' || (theme === 'system' && prefersDark)
  document.documentElement.classList.toggle('dark', dark)
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
}

export function ThemeProvider({ children }) {
  useEffect(() => {
    // Older builds forced and persisted dark for every visitor. Migrate those
    // installations once to the new light default; later user choices remain.
    if (!localStorage.getItem('sokanex-theme-v2')) {
      localStorage.setItem('sokanex-theme', 'light')
      localStorage.setItem('sokanex-theme-v2', 'migrated')
    }
    const savedTheme = localStorage.getItem('sokanex-theme') || 'light'
    applyTheme(savedTheme)
    if (!localStorage.getItem('sokanex-theme')) localStorage.setItem('sokanex-theme', 'light')
    document.documentElement.dataset.accent = localStorage.getItem('sokanex-accent') || 'blue'
    document.documentElement.dataset.fontSize = localStorage.getItem('sokanex-font-size') || 'medium'
    document.documentElement.dataset.surface = localStorage.getItem('sokanex-surface') || 'navy'
    document.documentElement.classList.toggle('hide-market-charts', localStorage.getItem('sokanex-show-charts') === 'false')
    document.documentElement.classList.toggle('appearance-reduce-motion', localStorage.getItem('sokanex-soft-motion') === 'false')
    const sync = (event) => applyPreferences(event.detail || readPreferences())
    const syncSystemTheme = () => { if ((localStorage.getItem('sokanex-theme') || 'light') === 'system') applyTheme('system') }
    applyPreferences(readPreferences())
    window.addEventListener('sokanex:preferences', sync)
    window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change', syncSystemTheme)
    return () => { window.removeEventListener('sokanex:preferences', sync); window.matchMedia?.('(prefers-color-scheme: dark)').removeEventListener?.('change', syncSystemTheme) }
  }, [])
  return children
}
