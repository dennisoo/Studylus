export type ThemePreference = 'system' | 'light' | 'dark'
export const DEFAULT_THEME: ThemePreference = 'dark'
export type ResolvedTheme = 'light' | 'dark'
export type CodeFontId = 'jetbrains' | 'cascadia' | 'system'

export interface ThemeState {
  preference: ThemePreference
  resolved: ResolvedTheme
}

export const WINDOW_BACKGROUND: Record<ResolvedTheme, string> = {
  light: '#E6E9E9',
  dark: '#2A2D2E'
}

/** Minimize, maximize and close, drawn by the system on top of the toolbar. Same as `--text`. */
export const WINDOW_BUTTONS: Record<ResolvedTheme, string> = {
  light: '#1D2021',
  dark: '#F2F2EF'
}

export const THEME_CHANNELS = {
  get: 'theme:get',
  set: 'theme:set',
  changed: 'theme:changed'
} as const

export function isThemePreference(value: unknown): value is ThemePreference {
  return value === 'system' || value === 'light' || value === 'dark'
}

export function resolveTheme(preference: ThemePreference, systemDark: boolean): ResolvedTheme {
  if (preference === 'light' || preference === 'dark') return preference
  return systemDark ? 'dark' : 'light'
}
