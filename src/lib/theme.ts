import { type Theme, supportedThemes, systemThemes } from '@/config/themes'

// Must match the key read by the inline script in index.html
const themeStorageKey = 'theme'

const darkQuery = window.matchMedia('(prefers-color-scheme: dark)')
const listeners = new Set<() => void>()

const isTheme = (value: unknown): value is Theme =>
  supportedThemes.includes(value as Theme)

// null until a theme is chosen, so the OS colour scheme decides
const readStoredTheme = (): Theme | null => {
  try {
    const stored = localStorage.getItem(themeStorageKey)
    return isTheme(stored) ? stored : null
  } catch {
    return null
  }
}

const writeStoredTheme = (theme: Theme) => {
  try {
    localStorage.setItem(themeStorageKey, theme)
  } catch {
    // Storage can be blocked (e.g. private mode); the theme still applies
  }
}

let storedTheme = readStoredTheme()

const resolveTheme = (): Theme =>
  storedTheme ?? systemThemes[darkQuery.matches ? 'dark' : 'light']

const applyTheme = () => {
  document.documentElement.dataset.theme = resolveTheme()
}

const update = () => {
  applyTheme()
  listeners.forEach((listener) => listener())
}

export const getTheme = resolveTheme

export const setTheme = (theme: Theme) => {
  storedTheme = theme
  writeStoredTheme(theme)
  update()
}

export const subscribeToTheme = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

// Follow the OS setting until a theme is chosen
darkQuery.addEventListener('change', update)
applyTheme()
