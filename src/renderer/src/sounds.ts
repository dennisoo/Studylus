// Arcade sound kit (the "Dezent" scope of docs/prototypes/studylus-sound-3.html), made with Web Audio.
// Nothing here is a file: every tone is an oscillator, so there is nothing to load or ship.
import { RANKS, type Rank } from '../../shared/ranks'
import { CODE_START_MS, LEVEL_UP_MS, SEGMENT_MS, lineCount, stampMs } from './rankTiming'

export interface SoundSettings {
  volume: number
  muted: boolean
}

const STORAGE_KEY = 'studylus.sound'
const DEFAULTS: SoundSettings = { volume: 0.32, muted: false }

export function parseSoundSettings(raw: string | null): SoundSettings {
  try {
    const value = raw ? (JSON.parse(raw) as Partial<SoundSettings>) : {}
    const volume = typeof value.volume === 'number' && Number.isFinite(value.volume) ? value.volume : DEFAULTS.volume
    return { volume: Math.min(1, Math.max(0, volume)), muted: value.muted === true }
  } catch {
    return { ...DEFAULTS }
  }
}

const storage = (): Storage | undefined => {
  try {
    return typeof window === 'undefined' ? undefined : window.localStorage
  } catch {
    return undefined // blocked storage must never break the app
  }
}

const stored = (): string | null => {
  try {
    return storage()?.getItem(STORAGE_KEY) ?? null
  } catch {
    return null // getItem itself can throw too
  }
}

let settings = parseSoundSettings(stored())
export const getSoundSettings = (): SoundSettings => ({ ...settings })

type AudioWindow = typeof globalThis & { webkitAudioContext?: typeof AudioContext }
let context: AudioContext | undefined
let output: GainNode | undefined
let bus: GainNode | undefined
// A result sound outranks milestone cues: while it plays, a cue is dropped instead of cutting it off.
let rankBus: GainNode | undefined
let rankEnd = 0

/** Browsers only start audio after a user gesture, so the first click or key creates the context. */
function unlock(): void {
  const Ctor = (globalThis as AudioWindow).AudioContext ?? (globalThis as AudioWindow).webkitAudioContext
  if (!Ctor) return
  if (!context) {
    try {
      context = new Ctor()
    } catch {
      return
    }
    output = context.createGain()
    output.gain.value = settings.muted ? 0 : settings.volume
    output.connect(context.destination)
  }
  if (context.state === 'suspended') void context.resume().catch(() => {})
}

if (typeof document !== 'undefined') {
  const onGesture = () => {
    unlock()
    if (context) for (const type of ['pointerdown', 'keydown']) document.removeEventListener(type, onGesture, true)
  }
  for (const type of ['pointerdown', 'keydown']) document.addEventListener(type, onGesture, true)
}

export function setSoundSettings(next: Partial<SoundSettings>): void {
  settings = parseSoundSettings(JSON.stringify({ ...settings, ...next }))
  try {
    storage()?.setItem(STORAGE_KEY, JSON.stringify(settings))
  } catch {
    // The setting still applies for this session.
  }
  if (context && output) output.gain.setTargetAtTime(settings.muted ? 0 : settings.volume, context.currentTime, 0.012)
  if (settings.muted) hush()
}

/** Fades out whatever is playing, so two sounds never pile up. */
function hush(): void {
  if (!bus || !context) return
  const old = bus
  bus = undefined
  old.gain.setTargetAtTime(0, context.currentTime, 0.009)
  setTimeout(() => old.disconnect(), 80)
}

function begin(): number | undefined {
  hush()
  if (!context || !output || settings.muted || settings.volume === 0) return undefined
  if (context.state === 'closed') return undefined
  bus = context.createGain()
  bus.connect(output)
  return context.currentTime + 0.018
}

function tone(t: number, hz: number, len: number, amp: number, wave: OscillatorType = 'sine', bend = 1, attack = 0.005) {
  if (!context || !bus) return
  const osc = context.createOscillator()
  const env = context.createGain()
  osc.type = wave
  osc.frequency.setValueAtTime(hz, t)
  if (bend !== 1) osc.frequency.exponentialRampToValueAtTime(hz * bend, t + Math.min(0.075, len * 0.6))
  env.gain.setValueAtTime(0, t)
  env.gain.linearRampToValueAtTime(amp, t + attack)
  env.gain.exponentialRampToValueAtTime(0.00005, t + len)
  osc.connect(env).connect(bus)
  osc.start(t)
  osc.stop(t + len + 0.01)
}

function noise(t: number, duration: number, frequency: number, amp: number) {
  if (!context || !bus) return
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * (i / data.length) ** 0.55) ** 2
  const src = context.createBufferSource()
  const filter = context.createBiquadFilter()
  const env = context.createGain()
  src.buffer = buffer
  filter.type = 'bandpass'
  filter.frequency.value = frequency
  filter.Q.value = 0.75
  env.gain.value = amp
  src.connect(filter).connect(env).connect(bus)
  src.start(t)
}

// Arcade note: a square blip, an octave above in triangle, then a soft sine tail.
function note(t: number, midi: number, amp: number) {
  const hz = 440 * 2 ** ((midi - 69) / 12)
  tone(t, hz, 0.135, 0.108 * amp, 'square')
  tone(t + 0.026, hz * 2, 0.115, 0.08 * amp, 'triangle')
  tone(t + 0.065, hz, 0.085, 0.065 * amp, 'sine')
}

function play(t: number, notes: readonly number[], spacing: number, amp = 0.8) {
  notes.forEach((midi, i) => note(t + i * spacing, midi, amp * (1 - i * 0.045)))
}

const TAP_HZ = 490
const NOTES = {
  rank: [[52], [55], [60], [60, 64], [60, 67], [60, 67, 76], [60, 64, 67, 74, 79]],
  level: [55, 62, 67, 71, 74],
  goal: [64, 67, 72, 76],
  deck: [67, 71, 74]
} as const

/** When each part of a result sounds, in ms from the start. Exported so a test can pin the timeline. */
export function rankSchedule(rank: Rank, levelUp: boolean, reducedMotion: boolean) {
  const stamp = reducedMotion ? 0 : stampMs(rank)
  return {
    codeAt: reducedMotion ? [] : Array.from({ length: lineCount(rank) }, (_, i) => CODE_START_MS + i * 2 * SEGMENT_MS),
    rankAt: stamp,
    levelAt: levelUp ? stamp + LEVEL_UP_MS : undefined
  }
}

function codeTap(t: number, line: number) {
  tone(t, TAP_HZ * (1 + line * 0.054), 0.092, 0.135, 'triangle', 0.9, 0.002)
  noise(t, 0.021, 1350 + TAP_HZ, 0.114)
  tone(t + SEGMENT_MS / 1000, TAP_HZ * 1.52, 0.038, 0.047, 'sine', 0.88, 0.002)
}

/** Plays the result sound; the returned function stops it (call it when the result view goes away). */
export function playRankSound(rank: Rank, levelUp: boolean, reducedMotion: boolean): () => void {
  const t = begin()
  if (t === undefined) return () => {}
  const mine = bus
  const plan = rankSchedule(rank, levelUp, reducedMotion)
  rankBus = mine
  rankEnd = t + ((plan.levelAt ?? plan.rankAt) + 700) / 1000 // last chord and its tail
  plan.codeAt.forEach((ms, line) => codeTap(t + ms / 1000, line))
  play(t + plan.rankAt / 1000, NOTES.rank[RANKS.indexOf(rank)]!, 0.066, 0.88 * (rank === 'F' ? 0.5 : 1))
  if (plan.levelAt !== undefined) play(t + plan.levelAt / 1000, NOTES.level, 0.076)
  return () => {
    if (bus === mine) hush()
  }
}

/** Short milestone cues outside the result view. */
export function playCue(id: 'goal' | 'deck'): void {
  if (context && bus && bus === rankBus && context.currentTime < rankEnd) return
  const t = begin()
  if (t !== undefined) play(t, NOTES[id], 0.076)
}
