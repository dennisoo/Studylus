import { expect, test } from 'vitest'
import { createEmptyProgress, type ItemProgress } from '../src/shared/progress'
import { profileStats } from '../src/shared/ranks'

const kinds = { a: 'exercise', b: 'exercise', p: 'puzzle', c: 'card' } as const
const kindOf = (id: string) => kinds[id as keyof typeof kinds]
const done = (completedAt: string, rank?: ItemProgress['rank']): ItemProgress => ({ completed: true, completedAt, attempts: 1, rank })

test('profile stats: newest first completion wins, unknown ids are skipped, empty progress is zeros', () => {
  expect(profileStats(createEmptyProgress(), kindOf)).toEqual({ solved: 0, cards: 0, puzzles: 0 })

  const progress = {
    ...createEmptyProgress(),
    items: {
      a: done('2026-01-01T10:00:00Z', 'B'),
      b: done('2026-02-01T10:00:00Z', 'S'),
      gone: done('2026-03-01T10:00:00Z', 'SS'),
      p: done('2026-01-15T10:00:00Z'),
      lesson: done('2026-04-01T10:00:00Z')
    },
    reviews: { c: {}, 'topic-id': {} } as never
  }
  expect(profileStats(progress, kindOf)).toEqual({ solved: 2, cards: 1, puzzles: 1, last: { id: 'b', rank: 'S' } })
})
