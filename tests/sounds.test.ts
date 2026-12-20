import { afterEach, describe, expect, test, vi } from 'vitest'
import { RANKS } from '../src/shared/ranks'
import { LEVEL_UP_MS, lineCount, stampMs } from '../src/renderer/src/rankTiming'
import { parseSoundSettings, playRankSound, rankSchedule } from '../src/renderer/src/sounds'

describe('arcade sounds', () => {
  test('code taps and the badge share one timeline', () => {
    for (const rank of RANKS) {
      const lines = lineCount(rank)
      const plan = rankSchedule(rank, true, false)
      expect(plan.codeAt).toEqual(Array.from({ length: lines }, (_, i) => 190 + i * 120))
      expect(plan.rankAt).toBe(280 + 120 * lines)
      expect(plan.rankAt).toBe(stampMs(rank))
      expect(plan.levelAt).toBe(plan.rankAt + LEVEL_UP_MS)
    }
  })

  test('reduced motion drops the code taps and plays the badge at once', () => {
    expect(rankSchedule('S', false, true)).toEqual({ codeAt: [], rankAt: 0, levelAt: undefined })
  })

  test('settings fall back to safe defaults and stay in range', () => {
    expect(parseSoundSettings(null)).toEqual({ volume: 0.32, muted: false })
    expect(parseSoundSettings('not json')).toEqual({ volume: 0.32, muted: false })
    expect(parseSoundSettings('{"volume":9,"muted":true}')).toEqual({ volume: 1, muted: true })
    expect(parseSoundSettings('{"volume":"loud"}').volume).toBe(0.32)
  })

  test('without audio support the sound is silent and the cleanup is safe', () => {
    expect(() => playRankSound('S', true, false)()).not.toThrow()
  })
})

// A fake Web Audio that only counts: oscillators started, and buses faded out.
function fakeAudio() {
  const log = { osc: 0, faded: 0 }
  const param = () => ({
    value: 0,
    setValueAtTime() {},
    linearRampToValueAtTime() {},
    exponentialRampToValueAtTime() {},
    setTargetAtTime: () => void log.faded++
  })
  const node = (extra = {}) => ({ connect: (n: unknown) => n, disconnect() {}, gain: param(), frequency: param(), Q: param(), ...extra })
  const ctx = {
    state: 'running',
    currentTime: 0,
    sampleRate: 8000,
    destination: {},
    resume: () => Promise.resolve(),
    createGain: () => node(),
    createBiquadFilter: () => node(),
    createOscillator: () => node({ start: () => void log.osc++, stop() {} }),
    createBufferSource: () => node({ start() {} }),
    createBuffer: (_c: number, n: number) => ({ getChannelData: () => new Float32Array(n) })
  }
  let gesture: () => void = () => {}
  vi.stubGlobal('AudioContext', function () { return ctx })
  vi.stubGlobal('document', { addEventListener: (_t: string, f: () => void) => (gesture = f), removeEventListener() {} })
  return { ctx, log, unlock: () => gesture() }
}

async function loadSounds() {
  vi.resetModules()
  const audio = fakeAudio()
  const sounds = await import('../src/renderer/src/sounds')
  audio.unlock()
  return { ...audio, ...sounds }
}

describe('sound priority', () => {
  afterEach(() => vi.unstubAllGlobals())

  test('a cue never cuts off a rank sound that is still playing', async () => {
    const { log, ctx, playRankSound, playCue } = await loadSounds()
    playRankSound('S', true, false)
    const started = log.osc
    const faded = log.faded
    playCue('goal')
    expect(log.osc).toBe(started)
    expect(log.faded).toBe(faded)
    ctx.currentTime = 60 // long after the rank sound: cues work again
    playCue('goal')
    expect(log.osc).toBeGreaterThan(started)
  })

  test('a rank sound replaces a cue that is still playing', async () => {
    const { log, playRankSound, playCue } = await loadSounds()
    playCue('goal')
    const started = log.osc
    const stop = playRankSound('A', false, true)
    expect(log.faded).toBeGreaterThan(0)
    expect(log.osc).toBeGreaterThan(started)
    stop()
  })

  test('a cue plays again once the rank view has gone away', async () => {
    const { log, playRankSound, playCue } = await loadSounds()
    const stop = playRankSound('S', true, false)
    stop()
    const started = log.osc
    playCue('deck')
    expect(log.osc).toBeGreaterThan(started)
  })

  test('storage that throws on getItem does not break startup', async () => {
    vi.resetModules()
    vi.stubGlobal('window', { get localStorage() { return { getItem: () => { throw new Error('blocked') } } } })
    await expect(import('../src/renderer/src/sounds')).resolves.toBeDefined()
    vi.unstubAllGlobals()
  })
})
