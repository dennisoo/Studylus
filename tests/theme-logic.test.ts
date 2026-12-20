import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, describe, expect, test } from 'vitest'
import { loadThemePreference, PREFERENCES_FILE, saveThemePreference } from '../src/main/theme'
import { isThemePreference, resolveTheme } from '../src/shared/theme'

const tempDirs: string[] = []

function makeTempDir(): string {
  const dir = mkdtempSync(join(tmpdir(), 'studylus-theme-logic-'))
  tempDirs.push(dir)
  return dir
}

afterEach(() => {
  while (tempDirs.length > 0) {
    rmSync(tempDirs.pop()!, { recursive: true, force: true })
  }
})

describe('shared theme helpers', () => {
  test('isThemePreference accepts only valid theme preferences', () => {
    expect(isThemePreference('system')).toBe(true)
    expect(isThemePreference('light')).toBe(true)
    expect(isThemePreference('dark')).toBe(true)

    expect(isThemePreference('')).toBe(false)
    expect(isThemePreference('auto')).toBe(false)
    expect(isThemePreference(null)).toBe(false)
    expect(isThemePreference(undefined)).toBe(false)
    expect(isThemePreference(42)).toBe(false)
    expect(isThemePreference({})).toBe(false)
  })

  test('resolveTheme handles all combinations of preference and OS theme', () => {
    expect(resolveTheme('system', false)).toBe('light')
    expect(resolveTheme('system', true)).toBe('dark')
    expect(resolveTheme('light', false)).toBe('light')
    expect(resolveTheme('light', true)).toBe('light')
    expect(resolveTheme('dark', false)).toBe('dark')
    expect(resolveTheme('dark', true)).toBe('dark')
  })
})

describe('main theme persistence', () => {
  test('falls back to system when preferences file is missing or invalid', () => {
    const dir = makeTempDir()
    expect(loadThemePreference(dir)).toBe('system')

    writeFileSync(join(dir, PREFERENCES_FILE), '{not-valid-json', 'utf8')
    expect(loadThemePreference(dir)).toBe('system')

    writeFileSync(join(dir, PREFERENCES_FILE), JSON.stringify(['dark']), 'utf8')
    expect(loadThemePreference(dir)).toBe('system')

    writeFileSync(join(dir, PREFERENCES_FILE), JSON.stringify({ theme: 'neon' }), 'utf8')
    expect(loadThemePreference(dir)).toBe('system')
  })

  test('saves and loads theme preference while preserving unrelated settings', () => {
    const nestedDir = join(makeTempDir(), 'nested-user-data')
    saveThemePreference(nestedDir, 'dark')
    expect(loadThemePreference(nestedDir)).toBe('dark')

    const filePath = join(nestedDir, PREFERENCES_FILE)
    writeFileSync(filePath, JSON.stringify({ theme: 'dark', codeFont: 'cascadia' }), 'utf8')

    saveThemePreference(nestedDir, 'light')
    expect(loadThemePreference(nestedDir)).toBe('light')
    expect(JSON.parse(readFileSync(filePath, 'utf8'))).toEqual({
      theme: 'light',
      codeFont: 'cascadia'
    })

    saveThemePreference(nestedDir, 'system')
    expect(loadThemePreference(nestedDir)).toBe('system')
  })
})
