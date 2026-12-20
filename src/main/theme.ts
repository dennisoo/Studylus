import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { DEFAULT_THEME, isThemePreference, type ThemePreference } from '../shared/theme'

export const PREFERENCES_FILE = 'preferences.json'

function readPreferencesObject(filePath: string): Record<string, unknown> {
  try {
    const raw = readFileSync(filePath, 'utf8')
    const parsed: unknown = JSON.parse(raw)
    if (parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>
    }
  } catch {
    // Missing or unreadable preferences file falls back to defaults.
  }
  return {}
}

export function loadThemePreference(userDataDir: string): ThemePreference {
  const preferences = readPreferencesObject(join(userDataDir, PREFERENCES_FILE))
  return isThemePreference(preferences.theme) ? preferences.theme : DEFAULT_THEME
}

export function saveThemePreference(userDataDir: string, theme: ThemePreference): void {
  const filePath = join(userDataDir, PREFERENCES_FILE)
  const existing = readPreferencesObject(filePath)
  const next = { ...existing, theme }
  mkdirSync(userDataDir, { recursive: true })
  writeFileSync(filePath, `${JSON.stringify(next, null, 2)}\n`, 'utf8')
}
