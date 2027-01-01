// To add a theme: add an entry here, a [data-theme] block in src/theme.css,
// and a themeSwitcher label in each locale and in the ThemeSwitcher component.
export const supportedThemes = [
  'midwest-princess',
  'pink-pony-club',
  'hot-to-go',
  'red-wine-supernova',
  'good-luck-babe',
  'valentino',
] as const
export type Theme = (typeof supportedThemes)[number]

// Used until a theme is chosen, picked by the OS colour scheme.
// Must match the names in the inline script in index.html
export const systemThemes = {
  light: 'midwest-princess',
  dark: 'pink-pony-club',
} as const satisfies Record<'light' | 'dark', Theme>
