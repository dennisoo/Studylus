import { type ReactNode, useEffect, useState } from 'react'
import { AREAS, EXERCISES, getAreaCards, getAreaPuzzles, resolveAreaName } from '../../content/exercises'
import { getPathTopics } from '../../content/topics'
import type { Locale, Messages } from '../../shared/i18n'
import { isTopicMastered, type LearningProgress, MAX_NAME_LENGTH, type Profile } from '../../shared/progress'
import { resolveExerciseText } from '../../shared/exercise'
import { countRanks, learningWeek, profileStats, RANKS, studyWeek, topicRank, totalXp, weeklyGoal } from '../../shared/ranks'
import { countDueReviews } from '../../shared/srs'
import { resolveTopicText } from '../../shared/topic'
import { Icon, RankBadge, topicIcon } from './art'
import { CodeBlock } from './CodeBlock'
import { LevelButton } from './Level'
import { PictureDialog, ProfilePicture } from './ProfilePicture'
import { lastCardArea, rememberCardArea } from './cardArea'
import { StatusIcon } from './topicParts'

const PREVIEW_LINES = 14
const PATH_LENGTH = 5
const EXERCISE_BY_ID = new Map(EXERCISES.map((exercise) => [exercise.id, exercise]))

/** Where the learner goes on, prepared by App. */
export interface ContinueInfo {
  areaId: string
  pathId: string
  topicId: string
  title: string
  topicTitle: string
  step: number
  steps: number
  code: string
  language: string
  /** Every topic of the path is done: the box leads to the path page. */
  done: boolean
}

interface HomeViewProps {
  t: Messages
  locale: Locale
  progress: LearningProgress
  next: ContinueInfo
  isNew: boolean
  onContinue(): void
  onOpenPath(areaId: string, pathId: string): void
  onOpenTopic(areaId: string, pathId: string, topicId: string): void
  onOpenCards(areaId: string): void
  onOpenPuzzles(areaId: string): void
  onOpenLibrary(): void
  onOpenLevels(): void
  onOpenExercise(id: string): void
  onSaveProfile(profile: Profile): void
}

export function HomeView({
  t,
  locale,
  progress,
  next,
  isNew,
  onContinue,
  onOpenPath,
  onOpenTopic,
  onOpenCards,
  onOpenPuzzles,
  onOpenLibrary,
  onOpenLevels,
  onOpenExercise,
  onSaveProfile
}: HomeViewProps) {
  const topics = getPathTopics(next.areaId, next.pathId)
  const currentIndex = Math.max(0, topics.findIndex((topic) => topic.id === next.topicId))
  // The row shows five topics with the current one as far in the middle as possible.
  const from = Math.max(0, Math.min(currentIndex - 2, topics.length - PATH_LENGTH))
  const mastered = topics.filter((topic) => isTopicMastered(topic, progress)).length

  const cardAreas = AREAS.map((area) => area.id).filter((areaId) => getAreaCards(areaId).length > 0)
  const puzzleAreas = AREAS.map((area) => area.id).filter((areaId) => getAreaPuzzles(areaId).length > 0)
  const [cardChoice, setCardChoice] = useState(lastCardArea)
  // The language used last for flashcards, at first the one of the current course.
  const cardArea = [cardChoice, next.areaId, next.language, 'python'].find((areaId) => areaId && cardAreas.includes(areaId))!
  const [puzzleChoice, setPuzzleChoice] = useState<string>()
  const puzzleArea = [puzzleChoice, next.areaId, next.language].find((areaId) => areaId && puzzleAreas.includes(areaId)) ?? puzzleAreas[0]!
  const puzzles = getAreaPuzzles(puzzleArea)
  const cards = getAreaCards(cardArea).map((card) => card.id)

  const ranks = countRanks(progress)
  const reached = RANKS.toReversed().filter((rank) => ranks[rank] > 0)
  const stats = profileStats(progress, (id) => EXERCISE_BY_ID.get(id)?.kind)
  const last = stats.last && { rank: stats.last.rank, title: resolveExerciseText(EXERCISE_BY_ID.get(stats.last.id)!, locale).title }
  const week = learningWeek(progress)
  const goal = weeklyGoal(progress)
  const days = week.filter(Boolean).length
  const seconds = studyWeek(progress)
  const minutes = seconds.map((s) => Math.floor(s / 60))
  const weekMinutes = Math.floor(seconds.reduce((sum, s) => sum + s, 0) / 60)
  // At least half an hour fills the bars, so a short day does not look like a long one.
  const barScale = Math.max(30, ...minutes)
  const pathTitle = t.path.titles[next.areaId === 'intermediate' ? 'intermediate' : next.pathId] ?? next.pathId
  const lines = next.code.trimEnd().split('\n').slice(0, PREVIEW_LINES)

  return (
    <section className="home" aria-label={t.home.regionLabel}>
      <h1 className="visually-hidden">{t.home.title}</h1>
      <div className="home-grid">
        <article className="box home-continue">
          <div className="home-code" role="img" aria-label={t.home.codeLabel}>
            <pre aria-hidden="true">{lines.map((_, i) => i + 1).join('\n')}</pre>
            <CodeBlock code={lines.join('\n')} language={next.language} />
          </div>
          <div className="home-next">
            <div>
              <h2>{next.done ? t.path.allDone : next.title}</h2>
              <p>{next.done ? pathTitle : t.home.step(next.topicTitle, next.step, next.steps)}</p>
            </div>
            <button type="button" className="btn btn-primary btn-big" onClick={onContinue}>
              {next.done ? t.actions.finishPath : isNew ? t.home.start : t.home.continue}
            </button>
          </div>
        </article>

        <ProfileBox t={t} progress={progress} onSaveProfile={onSaveProfile}>
          <LevelButton t={t} xp={totalXp(progress)} size={44} detailed onClick={onOpenLevels} />
          {reached.length > 0 && (
            <ul className="home-ranks" aria-label={t.home.ranksLabel}>
              {reached.map((rank) => (
                <li key={rank}>
                  <RankBadge rank={rank} size={32} label={t.ranks.label(rank)} />
                  {ranks[rank]}
                </li>
              ))}
            </ul>
          )}
          <ul className="home-stats" aria-label={t.home.statsLabel}>
            {(
              [
                ['solved', stats.solved, t.home.statSolved],
                ['cards', stats.cards, t.home.statCards],
                ['puzzle', stats.puzzles, t.home.statPuzzles]
              ] as const
            ).map(([icon, count, label]) => (
              <li key={icon}>
                <Icon name={icon} size={24} />
                <strong>{count}</strong>
                <small>{label}</small>
              </li>
            ))}
          </ul>
          {last ? (
            <button type="button" className="home-last" onClick={() => onOpenExercise(stats.last!.id)}>
              <RankBadge rank={last.rank} size={40} label={t.ranks.label(last.rank)} />
              <span>
                <small>{t.home.lastSolved}</small>
                <strong>{last.title}</strong>
              </span>
            </button>
          ) : (
            <p className="home-last">
              <Icon name="medal" size={32} />
              <span>{t.home.firstSolved}</span>
            </p>
          )}
        </ProfileBox>

        <div className="box home-tile has-language">
          <button type="button" className="home-tile" onClick={() => onOpenCards(cardArea)}>
            <Icon name="cards" size={44} />
            <span>
              <strong>{t.cards.title}</strong>
              <small>{t.home.cards(countDueReviews(cards, progress.reviews), cards.length)}</small>
            </span>
          </button>
          <LanguageChoice
            label={t.home.languageLabel(t.cards.title)}
            locale={locale}
            areas={cardAreas}
            value={cardArea}
            onChange={(areaId) => {
              rememberCardArea(areaId)
              setCardChoice(areaId)
            }}
          />
        </div>
        <div className="box home-tile has-language">
          <button type="button" className="home-tile" onClick={() => onOpenPuzzles(puzzleArea)}>
            <Icon name="puzzle" size={44} />
            <span>
              <strong>{t.puzzles.title}</strong>
              <small>{t.puzzles.solved(puzzles.filter(({ id }) => progress.items[id]?.completed).length, puzzles.length)}</small>
            </span>
          </button>
          <LanguageChoice
            label={t.home.languageLabel(t.puzzles.title)}
            locale={locale}
            areas={puzzleAreas}
            value={puzzleArea}
            onChange={setPuzzleChoice}
          />
        </div>
        <button type="button" className="box home-tile" onClick={onOpenLibrary}>
          <Icon name="shelf" size={44} />
          <span>
            <strong>{t.nav.library}</strong>
            <small>{t.home.librarySummary}</small>
          </span>
        </button>

        <section className="box home-path">
          <button type="button" className="home-path-head" onClick={() => onOpenPath(next.areaId, next.pathId)}>
            <strong>{pathTitle}</strong>
            <small>{t.home.pathProgress(mastered, topics.length)}</small>
          </button>
          <ol>
            {topics.slice(from, from + PATH_LENGTH).map((topic) => {
              const isCurrent = topic.id === next.topicId
              const isDone = isTopicMastered(topic, progress)
              const rank = topicRank(topic, progress)
              return (
                <li key={topic.id}>
                  <button
                    type="button"
                    className={isCurrent ? 'is-current' : isDone ? undefined : 'is-later'}
                    aria-current={isCurrent ? 'step' : undefined}
                    onClick={() => onOpenTopic(next.areaId, next.pathId, topic.id)}
                  >
                    <span className="home-path-top">
                      <Icon name={topicIcon(topic)} size={34} />
                      {rank ? (
                        <RankBadge rank={rank} size={42} label={t.ranks.label(rank)} />
                      ) : (
                        isDone && <StatusIcon kind="mastered" />
                      )}
                    </span>
                    {resolveTopicText(topic, locale).title}
                  </button>
                </li>
              )
            })}
          </ol>
        </section>

        <section className="box home-week">
          <div className="home-week-head">
            <Icon name="flame" size={42} />
            <span>
              <strong>{t.home.weekTitle(days, goal)}</strong>
              <small>{t.home.weekNote(goal - days)}</small>
            </span>
          </div>
          <div className="week-time">
            <small>{t.home.weekTimeLabel}</small>
            <strong>{t.home.weekTime(weekMinutes)}</strong>
          </div>
          <div className="week-bars" role="group" aria-label={t.home.weekTimeLabel}>
            {week.map((done, i) => (
              <div key={i} role="img" aria-label={t.home.dayLabel(t.home.weekdaysLong[i]!, minutes[i]!, done)} title={t.home.dayTime(minutes[i]!)}>
                {/* The room above the day circle is the column minus circle (30px) and gap (6px). */}
                <i style={{ height: `max(3px, calc((100% - 36px) * ${minutes[i]! / barScale}))` }} className={minutes[i] ? 'has-time' : undefined} />
                <span className={done ? 'is-done' : undefined}>{t.home.weekdays[i]}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  )
}

interface LanguageChoiceProps {
  label: string
  locale: Locale
  areas: readonly string[]
  value: string
  onChange(areaId: string): void
}

/** A menu, or just the name while there is only one language. */
function LanguageChoice({ label, locale, areas, value, onChange }: LanguageChoiceProps) {
  if (areas.length === 1) return <span className="home-language">{resolveAreaName(value, locale)}</span>
  return (
    <select className="home-language" aria-label={label} value={value} onChange={(event) => onChange(event.target.value)}>
      {areas.map((areaId) => (
        <option key={areaId} value={areaId}>
          {resolveAreaName(areaId, locale)}
        </option>
      ))}
    </select>
  )
}

interface ProfileBoxProps {
  t: Messages
  progress: LearningProgress
  onSaveProfile(profile: Profile): void
  children: ReactNode
}

export function ProfileBox({ t, progress, onSaveProfile, children }: ProfileBoxProps) {
  const savedName = progress.profile?.name ?? ''
  const [name, setName] = useState(savedName)
  // An import changes the saved name while this box stays mounted; a key would drop the focus.
  useEffect(() => setName(savedName), [savedName])
  const [choosing, setChoosing] = useState(false)

  return (
    <section className="box home-profile">
      <button type="button" className="profile-picture" aria-label={t.home.changePicture} onClick={() => setChoosing(true)}>
        <ProfilePicture profile={progress.profile} />
        <span className="profile-picture-edit" aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m10.500 3 2.500 2.500-7.200 7.200-3 .5.5-3zM9 4.500 11.500 7" />
          </svg>
        </span>
      </button>
      {choosing && (
        <PictureDialog t={t} profile={progress.profile} onSave={onSaveProfile} onClose={() => setChoosing(false)} />
      )}
      <input
        className="profile-name"
        value={name}
        maxLength={MAX_NAME_LENGTH}
        placeholder={t.home.nameLabel}
        aria-label={t.home.nameLabel}
        spellCheck={false}
        onChange={(event) => setName(event.target.value)}
        onKeyDown={(event) => event.key === 'Enter' && event.currentTarget.blur()}
        onBlur={() => name.trim() !== savedName && onSaveProfile({ name: name.trim() })}
      />
      {children}
    </section>
  )
}
