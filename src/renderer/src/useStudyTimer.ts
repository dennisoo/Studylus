import { useEffect, useRef } from 'react'

const TICK_MS = 5_000
const FLUSH_SECONDS = 30
/** No click, key or scroll for this long: the learner is away and the time stops counting. */
const IDLE_MS = 120_000

/** Counts the seconds the window is visible, focused and used, and hands them over in small steps. */
export function useStudyTimer(add: (seconds: number) => void) {
  const addRef = useRef(add)
  addRef.current = add

  useEffect(() => {
    let lastInput = Date.now()
    let last = Date.now()
    let pending = 0
    const touch = () => {
      lastInput = Date.now()
    }
    const flush = () => {
      if (pending >= 1) addRef.current(pending)
      pending = 0
    }
    const events = ['pointerdown', 'pointermove', 'keydown', 'wheel'] as const
    events.forEach((name) => window.addEventListener(name, touch, { passive: true }))
    const timer = setInterval(() => {
      const now = Date.now()
      // A tick that came late (sleep, a frozen window) counts at most one tick.
      const elapsed = Math.min(now - last, TICK_MS * 2) / 1000
      last = now
      if (document.visibilityState === 'visible' && document.hasFocus() && now - lastInput < IDLE_MS) pending += elapsed
      if (pending >= FLUSH_SECONDS) flush()
    }, TICK_MS)
    window.addEventListener('pagehide', flush)
    return () => {
      clearInterval(timer)
      events.forEach((name) => window.removeEventListener(name, touch))
      window.removeEventListener('pagehide', flush)
      flush()
    }
  }, [])
}
