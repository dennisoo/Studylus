import { resolveExerciseText } from '../../shared/exercise'
import type { Locale, Messages } from '../../shared/i18n'
import type { LearningProgress } from '../../shared/progress'
import { shownRank, topicRank, totalXp } from '../../shared/ranks'
import { resolveTopicText, type Topic } from '../../shared/topic'
import { RankBadge } from './art'
import { CodeBlock } from './CodeBlock'
import { LevelButton } from './Level'

interface CompleteViewProps {
  t: Messages
  locale: Locale
  topic: Topic
  progress: LearningProgress
  nextLabel: string
  onNext(): void
  onHome(): void
  onOpenLevels(): void
}

/** After the proof: the learner's own code of the topic, the ranks, and one button to go on. */
export function CompleteView({ t, locale, topic, progress, nextLabel, onNext, onHome, onOpenLevels }: CompleteViewProps) {
  const passed = [...topic.write, ...topic.prove].filter((exercise) => progress.items[exercise.id]?.completed)
  const rank = topicRank(topic, progress)

  return (
    <section className="complete" aria-labelledby="complete-title">
      <div className="box complete-code" role="region" aria-label={t.complete.codeLabel} tabIndex={0}>
        {passed.map((exercise) => {
          const solution = progress.items[exercise.id]?.solutions?.[0]
          if (!solution) return null
          return (
            <article key={exercise.id}>
              <h2>{resolveExerciseText(exercise, locale).title}</h2>
              <CodeBlock code={solution.code.trim()} language={topic.language} />
            </article>
          )
        })}
      </div>
      <div className="box complete-side">
        <div className="complete-scroll">
          {rank && <RankBadge rank={rank} size={150} label={t.ranks.label(rank)} />}
          <h1 id="complete-title">{t.complete.title(resolveTopicText(topic, locale).title)}</h1>
          <p>{t.complete.note}</p>
          <ul className="complete-list" aria-label={t.complete.exercisesLabel}>
            {passed.map((exercise) => {
              const own = shownRank(progress, exercise.id)
              return (
                <li key={exercise.id}>
                  {resolveExerciseText(exercise, locale).title}
                  {own && <RankBadge rank={own} size={34} label={t.ranks.label(own)} />}
                </li>
              )
            })}
          </ul>
          <LevelButton t={t} xp={totalXp(progress)} size={40} detailed onClick={onOpenLevels} />
        </div>
        <div className="complete-actions">
          <button type="button" className="btn" onClick={onHome}>
            {t.nav.home}
          </button>
          <button type="button" className="btn btn-primary btn-big" autoFocus onClick={onNext}>
            {nextLabel}
          </button>
        </div>
      </div>
    </section>
  )
}
