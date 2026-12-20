import { AREAS, getAreaCards, getAreaPuzzles, resolveAreaName } from '../../content/exercises'
import { getAreaPaths, getPathTopics } from '../../content/topics'
import type { Locale, Messages } from '../../shared/i18n'
import {
  countUpdatedTopics,
  groupedProgressSummary,
  isTopicMastered,
  type LearningProgress,
  pathProgressSummary
} from '../../shared/progress'
import { MOCK_EXAM_MINUTES } from '../../shared/mockExam'
import { topicRank } from '../../shared/ranks'
import { countDueReviews } from '../../shared/srs'
import { resolveTopicText, type Topic } from '../../shared/topic'
import { areaIcon, Icon, RankBadge, topicIcon } from './art'
import { BackButton } from './Course'
import { hasMockExam, isMockExamRunning } from './MockExamView'
import { StatusIcon } from './topicParts'

interface LibraryViewProps {
  t: Messages
  locale: Locale
  progress: LearningProgress
  /** The Intermediate path in the language the learner is using. */
  intermediatePath: string
  onBack(): void
  onOpenArea(areaId: string): void
  onOpenPath(areaId: string, pathId: string): void
  onOpenTopic(areaId: string, pathId: string, topicId: string): void
  onOpenCards(areaId: string): void
  onOpenPuzzles(areaId: string): void
  onOpenMockExam(areaId: string): void
}

/** Everything there is to learn: the ideas that belong to no language first, then the languages and maths. */
export function LibraryView({
  t,
  locale,
  progress,
  intermediatePath,
  onBack,
  onOpenArea,
  onOpenPath,
  onOpenTopic,
  onOpenCards,
  onOpenPuzzles,
  onOpenMockExam
}: LibraryViewProps) {
  const updatedTag = (topics: readonly Topic[]) =>
    countUpdatedTopics(topics, progress) > 0 && <span className="item-tag is-updated">{t.contentUpdate.updatedTag}</span>

  function stageBox(areaId: string, pathId: string, stage: string, note: string) {
    const topics = getPathTopics(areaId, pathId)
    const summary = pathProgressSummary(topics, progress)
    return (
      <article className="box library-stage" data-stage={stage}>
        <h3>
          <button type="button" className="library-head" onClick={() => onOpenPath(areaId, pathId)}>
            {t.path.titles[stage]}
          </button>
          <small>
            {summary.topicsMastered}/{summary.topicsTotal}
          </small>
        </h3>
        <p>{note}</p>
        <ul>
          {topics.map((topic) => {
            const rank = topicRank(topic, progress)
            return (
              <li key={topic.id}>
                <button type="button" onClick={() => onOpenTopic(areaId, pathId, topic.id)}>
                  <Icon name={topicIcon(topic)} size={28} />
                  <span>{resolveTopicText(topic, locale).title}</span>
                  {updatedTag([topic])}
                  {rank ? (
                    <RankBadge rank={rank} size={62} label={t.ranks.label(rank)} />
                  ) : (
                    isTopicMastered(topic, progress) && <StatusIcon kind="mastered" />
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      </article>
    )
  }

  const subjects = getAreaPaths('advanced')
  const subjectSummary = groupedProgressSummary(subjects.map((subject) => subject.topics), progress)
  const planned = Object.entries(t.library.plannedTopics) as [keyof typeof t.library.plannedTopics, string][]

  function mockExamTile(areaId: string): string {
    if (isMockExamRunning(areaId)) return t.mockExam.tileRunning
    const last = progress.mockExams?.find((result) => result.areaId === areaId)
    return last ? t.mockExam.points(last.points, last.maxPoints) : t.mockExam.tileMinutes(MOCK_EXAM_MINUTES)
  }

  return (
    <section className="library" aria-labelledby="library-title">
      <div className="library-top">
        <BackButton t={t} to={t.library.backHome} onClick={onBack} />
        <h1 id="library-title">{t.nav.library}</h1>
      </div>
      <h2>{t.library.computerScience}</h2>
      <div className="library-science">
        {stageBox('python', 'complete-beginner', 'complete-beginner', t.library.beginnerNote)}
        {stageBox('intermediate', intermediatePath, 'intermediate', t.library.intermediateNote)}
        <article className="box library-stage" data-stage="advanced">
          <h3>
            <button type="button" className="library-head" onClick={() => onOpenArea('advanced')}>
              {t.path.titles.advanced}
            </button>
            <small>
              {subjectSummary.topicsMastered}/{subjectSummary.topicsTotal}
            </small>
          </h3>
          <p>{t.library.advancedNote}</p>
          <ul>
            {subjects.map(({ pathId, topics }) => (
              <li key={pathId}>
                <button type="button" onClick={() => onOpenPath('advanced', pathId)}>
                  <Icon name="learning" size={28} />
                  <span>{t.path.titles[pathId] ?? pathId}</span>
                  {updatedTag(topics)}
                  <small>{t.library.topicCount(topics.length)}</small>
                </button>
              </li>
            ))}
            {planned.map(([icon, name]) => (
              <li key={icon} className="library-planned">
                <Icon name={icon} size={28} />
                <span>{name}</span>
                <small>{t.library.planned}</small>
              </li>
            ))}
          </ul>
        </article>
      </div>

      <h2>{t.library.languagesAndMaths}</h2>
      <div className="library-courses">
        {AREAS.filter((area) => area.id !== 'intermediate' && area.id !== 'advanced').map((area) => {
          const cards = getAreaCards(area.id).map((card) => card.id)
          const puzzles = getAreaPuzzles(area.id)
          return (
            <article key={area.id} className="box library-course" data-area-card={area.id}>
              <h3>
                <Icon name={areaIcon(area.id)} size={38} />
                <button type="button" className="library-head" onClick={() => onOpenArea(area.id)}>
                  {resolveAreaName(area.id, locale)}
                </button>
              </h3>
              <ul>
                {getAreaPaths(area.id)
                  .filter(({ pathId }) => pathId !== 'complete-beginner')
                  .map(({ pathId, topics }) => {
                    const summary = pathProgressSummary(topics, progress)
                    return (
                      <li key={pathId}>
                        <button type="button" onClick={() => onOpenPath(area.id, pathId)}>
                          <Icon name="book" size={24} />
                          <span>{t.path.titles[pathId] ?? pathId}</span>
                          {updatedTag(topics)}
                          <small>
                            {summary.topicsMastered}/{summary.topicsTotal}
                          </small>
                          <span className="meter" aria-hidden="true">
                            <span style={{ width: `${(summary.stepsDone / summary.stepsTotal) * 100}%` }} />
                          </span>
                        </button>
                      </li>
                    )
                  })}
                {cards.length > 0 && (
                  <li>
                    <button type="button" onClick={() => onOpenCards(area.id)}>
                      <Icon name="cards" size={24} />
                      <span>{t.cards.title}</span>
                      <small>{t.home.cards(countDueReviews(cards, progress.reviews), cards.length)}</small>
                    </button>
                  </li>
                )}
                {puzzles.length > 0 && (
                  <li>
                    <button type="button" onClick={() => onOpenPuzzles(area.id)}>
                      <Icon name="puzzle" size={24} />
                      <span>{t.puzzles.title}</span>
                      <small>
                        {t.puzzles.solved(puzzles.filter(({ id }) => progress.items[id]?.completed).length, puzzles.length)}
                      </small>
                    </button>
                  </li>
                )}
                {hasMockExam(area.id) && (
                  <li>
                    <button type="button" onClick={() => onOpenMockExam(area.id)}>
                      <Icon name="exam" size={24} />
                      <span>{t.mockExam.title}</span>
                      <small>{mockExamTile(area.id)}</small>
                    </button>
                  </li>
                )}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}
