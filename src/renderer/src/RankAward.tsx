import { memo, type CSSProperties, useEffect, useRef, useState } from 'react'
import type { Messages } from '../../shared/i18n'
import { levelOf, RANKS, type Rank } from '../../shared/ranks'
import { Icon, RankBadge } from './art'
import { CODE_START_MS, LEVEL_UP_MS, SEGMENT_MS, stampMs } from './rankTiming'
import { playRankSound } from './sounds'

// The XP counter changes every frame while the badge animates independently.
const AnimatedBadge = memo(RankBadge)
const LevelIcon = memo(Icon)

const SHINE: Record<Rank, string> = {
  F: '#e59188',
  D: '#d8bd95',
  C: '#8bbdf0',
  B: '#69d9ce',
  A: '#97df76',
  S: '#ffda78',
  SS: '#cdb4ff'
}
const BADGE_SIZE = [92, 98, 104, 110, 118, 128, 126]
const GLYPHS = ['{}', 'λ', '<>', '=>', '01', '∑', '++', ';']
const XP_FILL_AT_MS = 150
const ease = (x: number) => 1 - (1 - Math.max(0, Math.min(x, 1))) ** 2

/** The XP shown `t` ms after the badge landed: fill to the level end, pause, then fill the next level. */
export function xpAt(start: number, end: number, t: number): number {
  const from = levelOf(start)
  const boundary = from.next?.from ?? end
  if (levelOf(end).index > from.index && t >= LEVEL_UP_MS) return boundary + (end - boundary) * ease((t - LEVEL_UP_MS) / 410)
  return start + (Math.min(end, boundary) - start) * ease((t - XP_FILL_AT_MS) / 780)
}

const REDUCED = '(prefers-reduced-motion: reduce)'
function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => matchMedia(REDUCED).matches)
  useEffect(() => {
    const query = matchMedia(REDUCED)
    const update = () => setReduced(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduced
}

/** Code flecks that grow with the rank, a port of the chosen prototype (code signs). Returns a cleanup. */
function sparkle(scene: HTMLElement, rank: Rank, stamp: number): () => void {
  const tier = RANKS.indexOf(rank)
  const hue = SHINE[rank]
  const palette = [hue, hue, tier >= 4 ? '#fff7dd' : hue, tier === 6 ? '#7ceaff' : tier === 5 ? '#ff9b42' : hue]
  const span = Math.min(1, (scene.clientWidth - 24) / 510)
  const made: { el: HTMLElement; animation: Animation }[] = []
  let seed = 814 + 3 * 21 + tier
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  function spark(kind: number, x: number, y: number, dx: number, dy: number, gravity: number, delay: number, life: number, size: number, color: string) {
    const el = document.createElement('i')
    el.className = `rank-fleck k${kind}`
    el.style.cssText = `--ink:${color};--s:${size}px`
    if (kind === 3) el.textContent = GLYPHS[Math.floor(rand() * GLYPHS.length)]!
    scene.append(el)
    const rotation = (Math.atan2(dy, dx) * 180) / Math.PI
    const frames = Array.from({ length: 13 }, (_, j) => {
      const t = j / 12
      const angle = [0, 4, 6].includes(kind) ? rotation : kind === 3 ? Math.sin(t * 5) * 13 : t * 175
      const scale = j === 0 ? 0 : j < 3 ? j * 0.55 : 1 - 0.63 * t
      return {
        opacity: j === 0 ? 0 : t < 0.58 ? 1 : (1 - t) / 0.42,
        transform: `translate(-50%,-50%) translate(${x + dx * t}px,${y + dy * t + gravity * t * t}px) rotate(${angle}deg) scale(${scale})`
      }
    })
    const animation = el.animate(frames, {
      duration: life,
      delay,
      easing: kind === 1 ? 'steps(12)' : 'cubic-bezier(.16,.55,.44,1)',
      fill: 'both'
    })
    made.push({ el, animation })
  }
  function volley(count: number, time: number, echo: boolean) {
    for (let i = 0; i < count; i++) {
      const side = i % 2 ? 1 : -1
      const angle = (rand() - 0.5) * 2.5
      const reach = 0.45 + tier * 0.095
      let dx = side * Math.cos(angle) * (74 + rand() * 136) * reach * span
      let dy = Math.sin(angle) * reach * 100 - 14
      let gravity = 39
      let size = 12 + rand() * 8
      let life = 520 + rand() * 430 + 160
      let at = time + rand() * 155
      let kind = 3
      if (tier === 1) [dy, gravity, life] = [Math.abs(dy) * 0.38, 29, life * 0.72]
      if (tier === 2) [dy, gravity, life] = [-Math.abs(dy) - 9, 18, life * 0.84]
      if (tier === 3 && side === 1) at += 138
      if (!tier) [kind, size, dy, gravity, dx] = [1, 5, 14, 42, side * 24]
      if (echo) [kind, size, dx] = [i % 2 ? 2 : 0, size * 0.72, dx * 1.12]
      if (kind === 3 && i % 3 === 0) kind = 0
      spark(kind, side * 48, (rand() - 0.5) * 68, dx, dy, gravity, at, life, size, palette[i % 4]!)
    }
  }
  const count = Math.max(2, [3, 5, 9, 14, 20, 28, 40][tier]!)
  // One tick per code line, like the build-up.
  for (let i = 1; tier && i < 2 * Math.min(6, tier + 1); i += 2) {
    spark(0, 49, ((i - 1) / 2 - 2) * 16, 24 + rand() * 22, -6 - rand() * 14, 12, CODE_START_MS + i * SEGMENT_MS + 65, 340, 6, palette[i % 4]!)
  }
  volley(count, stamp + 80, false)
  if (tier >= 4) {
    for (const side of [-1, 1]) {
      spark(2, side * 52, -30, side * 41 * span, -38, 0, stamp + 360, 740, 23, '#fff6bd')
      spark(2, side * 52, 30, side * 66 * span, 28, 0, stamp + 440, 620, 14, hue)
    }
  }
  if (tier === 6) volley(Math.ceil(count * 0.52), stamp + 495, true)
  return () => made.forEach(({ el, animation }) => (animation.cancel(), el.remove()))
}

interface RankAwardProps {
  controlsPanel?: boolean
  t: Messages
  rank: Rank
  /** XP this attempt added; 0 when an earlier, better rank stays. */
  gained: number
  /** Total XP after the attempt. */
  xp: number
  /** What the rank stands for here. Missing: the rule of the rank for an exercise. */
  note?: string
}

/** A passed attempt: the code builds up, the badge lands, then the XP bar fills with what was really earned. */
export function RankAward({ t, rank, gained, xp, note, controlsPanel }: RankAwardProps) {
  const [collapsed, setCollapsed] = useState(false)
  const toggleLabel = controlsPanel
    ? collapsed ? 'Expand results' : 'Minimize results'
    : collapsed ? 'Expand rank' : 'Minimize rank'
  const rule = note ?? t.ranks.rules[rank]
  // An exercise keeps its best rank, a mock exam has none to keep.
  const earned = gained > 0 || note ? t.ranks.xpGained(gained) : t.ranks.bestKept
  const reduced = useReducedMotion()
  const scene = useRef<HTMLDivElement>(null)
  const start = xp - gained
  const levelUp = levelOf(xp).index > levelOf(start).index
  const stamp = stampMs(rank)
  const [value, setValue] = useState(start)
  const tier = RANKS.indexOf(rank)

  useEffect(() => playRankSound(rank, levelUp, reduced), [rank, levelUp, reduced])

  useEffect(() => {
    if (reduced || !scene.current) return
    return sparkle(scene.current, rank, stamp)
  }, [rank, reduced, stamp])

  useEffect(() => {
    if (reduced || gained <= 0) {
      setValue(xp)
      return
    }
    setValue(start)
    const began = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const t = now - began - stamp
      setValue(t >= LEVEL_UP_MS + 410 ? xp : xpAt(start, xp, t))
      if (t < LEVEL_UP_MS + 410) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reduced, gained, start, xp, stamp])

  const shown = levelOf(value)
  const crossedNow = levelUp && shown.index > levelOf(start).index
  const toNext = shown.next ? Math.round(shown.next.from - value) : 0
  const style = { '--shine': SHINE[rank], '--stamp': `${stamp}ms`, '--glow': `${3 + tier * 2}px` } as CSSProperties
  const finalLevel = t.ranks.levels[levelOf(xp).id]

  return (
    <div className={`rank-award${collapsed ? ' is-collapsed' : ''}${reduced ? ' is-still' : ''}`} style={style}>
      <button
        type="button"
        className="rank-toggle"
        aria-expanded={!collapsed}
        aria-label={toggleLabel}
        title={toggleLabel}
        onClick={() => setCollapsed((previous) => !previous)}
      >
        <span className="rank-summary" aria-hidden="true">
          <strong>{t.ranks.label(rank)}</strong>
          <span>{earned}</span>
        </span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M3 10l5-5 5 5" />
        </svg>
      </button>
      <div className="rank-details" aria-hidden={collapsed}>
        <div className="rank-show" ref={scene}>
          <div className={`rank-prize${tier ? '' : ' is-shake'}`}>
            <AnimatedBadge rank={rank} size={BADGE_SIZE[tier]} label={t.ranks.label(rank)} buildStamp={reduced ? undefined : stamp} />
            {tier >= 5 && <div className="rank-gleam" />}
          </div>
        </div>
        <div className="rank-outcome">
          <strong>{t.ranks.label(rank)}</strong>
          <small>{rule}</small>
        </div>
        <div className="rank-xp">
          <div className="rank-xp-head">
            <span key={shown.id} className={crossedNow ? 'rank-level is-up' : 'rank-level'}>
              <LevelIcon name={shown.id} size={26} />
              <b>{t.ranks.levels[shown.id]}</b>
              {crossedNow && <span className="rank-up">{t.ranks.levelUp}</span>}
            </span>
            <b className="rank-gained">{earned}</b>
          </div>
          <div className="rank-meter" aria-hidden="true">
            <i style={{ transformOrigin: 'left', transform: `scaleX(${shown.share})` }} />
          </div>
          <div className="rank-xp-foot" aria-hidden="true">
            <small>{t.ranks.xp(Math.round(value))}</small>
            {shown.next && <small>{t.ranks.xpToNext(toNext, t.ranks.levels[shown.next.id])}</small>}
          </div>
        </div>
      </div>
      <span className="visually-hidden" role="status">
        {[t.ranks.label(rank), rule, earned, t.ranks.xp(xp), levelUp ? `${t.ranks.levelUp} ${finalLevel}` : finalLevel].join('. ')}
      </span>
    </div>
  )
}
