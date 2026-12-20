import { useEffect, useState } from 'react'
import {
  DEFAULT_THEME,
  isThemePreference,
  resolveTheme,
  type ThemePreference,
  type ThemeState
} from '../../shared/theme'

const STORAGE_KEY = 'studylus.theme'

function readSystemDark(): boolean {
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: dark)').matches
}

function readInitialPreference(): ThemePreference {
  if (window.studylusTheme) return 'system'
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return isThemePreference(stored) ? stored : DEFAULT_THEME
  } catch {
    return DEFAULT_THEME
  }
}

export function useTheme() {
  const [state, setState] = useState<ThemeState>(() => {
    const preference = readInitialPreference()
    return { preference, resolved: resolveTheme(preference, readSystemDark()) }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = state.resolved
  }, [state.resolved])

  useEffect(() => {
    const bridge = window.studylusTheme
    if (bridge) {
      let active = true
      void bridge.get().then((initial) => {
        if (active) setState(initial)
      })
      const unsubscribe = bridge.onChange((next) => {
        if (active) setState(next)
      })
      return () => {
        active = false
        unsubscribe()
      }
    }

    if (typeof window.matchMedia !== 'function') return undefined
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onSystemChange = (event: MediaQueryListEvent) => {
      setState((prev) =>
        prev.preference === 'system'
          ? { preference: 'system', resolved: resolveTheme('system', event.matches) }
          : prev
      )
    }
    media.addEventListener('change', onSystemChange)
    return () => media.removeEventListener('change', onSystemChange)
  }, [])

  function setPreference(next: ThemePreference) {
    if (window.studylusTheme) {
      void window.studylusTheme.set(next).then((updated) => setState(updated))
      return
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage may be unavailable in restricted contexts.
    }
    setState({ preference: next, resolved: resolveTheme(next, readSystemDark()) })
  }

  return {
    preference: state.preference,
    resolved: state.resolved,
    setPreference
  }
}
