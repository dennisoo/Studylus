import type { ReactNode } from 'react'
import { getAreaPuzzles } from '../../content/exercises'
import { type Exercise, PUZZLE_CATEGORIES, PUZZLE_DIFFICULTIES, type PuzzleFilter, resolveExerciseText } from '../../shared/exercise'
import type { Locale, Messages } from '../../shared/i18n'
import { isItemUpdated, type LearningProgress } from '../../shared/progress'
import { shownRank } from '../../shared/ranks'
import { Icon, RankBadge } from './art'
import { CourseMeter, CoursePage, CourseRow } from './Course'

interface PuzzlesViewProps {
  t: Messages
  back: ReactNode
  locale: Locale
  areaId: string
  areaName: string
  filter: PuzzleFilter
  progress: LearningProgress
  onFilter(filter: PuzzleFilter): void
  onOpenPuzzle(puzzleId: string): void
}

export const unsolved = (puzzles: readonly Exercise[], progress: LearningProgress) =>
  puzzles.filter((puzzle) => !progress.items[puzzle.id]?.completed)

export const pickAny = (puzzles: readonly Exercise[]) => puzzles[Math.floor(Math.random() * puzzles.length)]!

/** So many fit into a box before its "Show all" is needed. */
const BOX_SIZE = 8

/** Single coding tasks in one box per difficulty: no lesson, no order, no reviews. */
export function PuzzlesView({ t, back, locale, areaId, areaName, filter, progress, onFilter, onOpenPuzzle }: PuzzlesViewProps) {
  const all = getAreaPuzzles(areaId)
  const shown = getAreaPuzzles(areaId, filter)
  const categories = PUZZLE_CATEGORIES.filter((id) => all.some((puzzle) => puzzle.category === id))
  const isSolved = (id: string) => progress.items[id]?.completed === true
  const solved = all.filter((puzzle) => isSolved(puzzle.id)).length
  const open = unsolved(shown, progress)

  const side = (
    <>
      <Icon name="puzzle" size={72} />
      <div>
        <h1>{t.puzzles.title}</h1>
        <p>{t.puzzles.subtitle(all.length)}</p>
      </div>
      <div className="course-progress">
        <p>{t.puzzles.solved(solved, all.length)}</p>
        <CourseMeter label={t.puzzles.title} done={solved} total={all.length} />
      </div>
      {open.length > 0 ? (
        <button type="button" className="btn btn-primary btn-big" onClick={() => onOpenPuzzle(pickAny(open).id)}>
          {t.puzzles.start}
        </button>
      ) : (
        <p>{t.puzzles.allSolved}</p>
      )}
    </>
  )

  return (
    <CoursePage label={`${areaName} ${t.puzzles.title}`} back={back} side={side}>
      {categories.length > 1 && (
        <div className="segmented puzzle-filter" role="group" aria-label={t.puzzles.filterLabel}>
          {[undefined, ...categories].map((id) => (
            <button
              key={id ?? 'all'}
              type="button"
              className="seg-btn"
              aria-pressed={filter.category === id}
              onClick={() => {
                // A level without this kind would leave the page empty.
                const keepsLevel = getAreaPuzzles(areaId, { ...filter, category: id }).length > 0
                onFilter({ category: id, difficulty: keepsLevel ? filter.difficulty : undefined })
              }}
            >
              {id ? t.puzzles.categories[id] : t.puzzles.all}
            </button>
          ))}
        </div>
      )}
      <div className="puzzle-boxes">
        {PUZZLE_DIFFICULTIES.map((difficulty) => {
          const puzzles = shown.filter((puzzle) => puzzle.difficulty === difficulty)
          if (puzzles.length === 0) return null
          const open = unsolved(puzzles, progress)
          const openFirst = [...open, ...puzzles.filter((puzzle) => !open.includes(puzzle))]
          const isWhole = filter.difficulty === difficulty
          return (
            <section key={difficulty} className={isWhole ? 'box course-group is-whole' : 'box course-group'}>
              <div className="course-group-head puzzle-box-head">
                <Icon name={difficulty} size={44} />
                <div>
                  <h2>{t.puzzles.difficulties[difficulty]}</h2>
                  <p>{t.puzzles.solved(puzzles.length - open.length, puzzles.length)}</p>
                </div>
                {(isWhole || puzzles.length > BOX_SIZE) && (
                  <button
                    type="button"
                    className="btn btn-small"
                    onClick={() => onFilter({ ...filter, difficulty: isWhole ? undefined : difficulty })}
                  >
                    {isWhole ? t.puzzles.allLevels : t.puzzles.showAll}
                  </button>
                )}
              </div>
              <ul className={isWhole ? 'course-list is-grid' : 'course-list'}>
                {openFirst.slice(0, isWhole ? undefined : BOX_SIZE).map((puzzle) => {
                  const rank = shownRank(progress, puzzle.id)
                  const kind = t.puzzles.categories[puzzle.category!]
                  return (
                    <CourseRow
                      key={puzzle.id}
                      title={resolveExerciseText(puzzle, locale).title}
                      summary={puzzle.task === 'fix' ? `${kind} · ${t.puzzles.findBug}` : kind}
                      onOpen={() => onOpenPuzzle(puzzle.id)}
                    >
                      {isItemUpdated(puzzle, progress) && (
                        <span className="item-tag is-updated">{t.contentUpdate.updatedTag}</span>
                      )}
                      {rank ? (
                        <RankBadge rank={rank} size={62} label={t.ranks.label(rank)} />
                      ) : (
                        isSolved(puzzle.id) && <span className="card-status-tag is-later">{t.puzzles.solvedTag}</span>
                      )}
                    </CourseRow>
                  )
                })}
              </ul>
            </section>
          )
        })}
      </div>
    </CoursePage>
  )
}
