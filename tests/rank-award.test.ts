import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, test } from 'vitest'
import { RankBadge } from '../src/renderer/src/art'
import { xpAt } from '../src/renderer/src/RankAward'
import { CODE_START_MS, LEVEL_UP_MS, SEGMENT_MS, stampMs } from '../src/renderer/src/rankTiming'
import { RANKS } from '../src/shared/ranks'

const badge = (rank: (typeof RANKS)[number], buildStamp?: number) =>
  renderToStaticMarkup(createElement(RankBadge, { rank, size: 120, label: rank, buildStamp }))

describe('rank award timing', () => {
  test('the badge lands after the code: 190 ms start, 120 ms per line, 90 ms beat', () => {
    expect(CODE_START_MS).toBe(190)
    expect(SEGMENT_MS * 2).toBe(120)
    expect(RANKS.map(stampMs)).toEqual([400, 520, 640, 760, 880, 1000, 1000])
  })

  test('XP shows the prior value first and ends on the real one', () => {
    expect(xpAt(100, 180, 0)).toBe(100)
    expect(xpAt(100, 180, 5000)).toBe(180)
    const mid = xpAt(100, 180, 500)
    expect(mid).toBeGreaterThan(100)
    expect(mid).toBeLessThan(180)
  })

  test('crossing a level fills to its end, waits, then continues with the remainder', () => {
    // Byte ends at 2000: 1940 + 80 = 2020
    expect(xpAt(1940, 2020, LEVEL_UP_MS - 1)).toBeLessThanOrEqual(2000)
    expect(xpAt(1940, 2020, LEVEL_UP_MS - 1)).toBeGreaterThan(1995)
    expect(xpAt(1940, 2020, LEVEL_UP_MS)).toBe(2000)
    expect(xpAt(1940, 2020, LEVEL_UP_MS + 410)).toBe(2020)
  })

  test('the top level and a gain of 0 never move the bar', () => {
    expect(xpAt(40000, 40000, 700)).toBe(40000)
    expect(xpAt(500, 500, 700)).toBe(500)
  })
})

describe('rank badge build-up', () => {
  test('a normal badge has no animation hooks', () => {
    expect(badge('S')).not.toContain('rank-part')
    expect(badge('S')).not.toContain('rank-line')
  })

  test('one line segment per rect, in order, one more line per rank', () => {
    for (const rank of RANKS) {
      const lines = [...badge(rank, 1000).matchAll(/rank-line[^>]*--at:(\d+)ms/g)].map((m) => Number(m[1]))
      const count = Math.min(6, RANKS.indexOf(rank) + 1) * 2
      expect(lines).toEqual(Array.from({ length: count }, (_, i) => CODE_START_MS + i * SEGMENT_MS))
    }
  })

  test('S pops inside a plain group, so its translate/scale/skew stay on the glyph and it stays centred', () => {
    const svg = badge('S', 1000)
    const wrapper = svg.match(/<g class="rank-part"([^>]*)>(<g[^>]*>)/)!
    expect(wrapper[1]).not.toContain('transform=')
    expect(wrapper[2]).toMatch(/transform="translate\(50 [\d.]+\) scale\([\d.]+\) skewX\(-8\)"/)
  })

  test('SS has two staggered S glyphs, F has letter and crack', () => {
    const delays = (rank: (typeof RANKS)[number]) => [...badge(rank, 1000).matchAll(/rank-part[^>]*--at:(\d+)ms/g)].map((m) => Number(m[1]))
    expect(delays('SS').slice(0, 2)).toEqual([1000, 1048])
    expect(delays('F')).toEqual([1000, 1048])
  })
})
