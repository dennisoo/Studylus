import type { ReactNode } from 'react'
import { getArea, getAreaCards, getAreaPuzzles, resolveAreaName } from '../../content/exercises'
import { getPlacementPack } from '../../content/placement'
import { getPathLanguage, getPathTopics } from '../../content/topics'
import type { Locale, Messages } from '../../shared/i18n'
import { countUpdatedTopics, getDueTopics, type LearningProgress, pathProgressSummary } from '../../shared/progress'
import { MOCK_EXAM_MINUTES, MOCK_EXAM_TASKS } from '../../shared/mockExam'
import { buildDueQueue } from '../../shared/srs'
import { resolveLanguageVersion, resolveTopicText, type Topic } from '../../shared/topic'
import { areaIcon, Icon, type IconName } from './art'
import { CourseMeter, CoursePage, CourseRow } from './Course'
import { hasMockExam, isMockExamRunning } from './MockExamView'

interface AreaViewProps {
  t: Messages
  back: ReactNode
  locale: Locale
  areaId: string
  progress: LearningProgress
  onOpenPath(pathId: string): void
  onOpenCards(): void
  onOpenPuzzles(): void
  onOpenPlacement(): void
  onOpenMockExam(): void
  onOpenIntermediate(): void
  onReviewTopic?(topic: Topic): void
}

export function AreaView({
  t,
  back,
  locale,
  areaId,
  progress,
  onOpenPath,
  onOpenCards,
  onOpenPuzzles,
  onOpenPlacement,
  onOpenMockExam,
  onOpenIntermediate,
  onReviewTopic
}: AreaViewProps) {
  const area = getArea(areaId)
  const areaName = resolveAreaName(areaId, locale)
  const pathIds = Object.keys(area?.paths ?? {}).filter((pathId) => pathId !== 'complete-beginner')
  const areaCourseTopics = pathIds.flatMap((pathId) => getPathTopics(areaId, pathId))
  const dueAreaTopics = getDueTopics(areaCourseTopics, progress)
  const cards = getAreaCards(areaId)
  const puzzles = getAreaPuzzles(areaId)
  const dueCards = buildDueQueue(
    cards.map((card) => card.id),
    progress.reviews
  )
  const isAdvanced = areaId === 'advanced'
  const hasIntermediate =
    areaId !== 'intermediate' &&
    Object.keys(getArea('intermediate')?.paths ?? {}).some((pathId) => getPathLanguage('intermediate', pathId) === area?.language)
  // Advanced and Maths have no cards, no puzzles and no bridge to Intermediate, so their practice part shows only due reviews.
  const isTopicArea = isAdvanced || area?.section === 'maths' || (areaId !== 'intermediate' && !hasIntermediate && cards.length === 0 && puzzles.length === 0 && !getPlacementPack(areaId))
  const hasPlacement = Boolean(getPlacementPack(areaId))
  const lastExam = progress.mockExams?.find((result) => result.areaId === areaId)

  const areaPlacement =
    progress.placement &&
    (progress.placement.areaId === areaId ||
      (areaId === 'python' && progress.placement.areaId === 'intermediate'))
      ? progress.placement
      : undefined
  const previousPlacementTopic = areaPlacement
    ? getPathTopics(areaPlacement.areaId, areaPlacement.pathId).find(
        (topic) => topic.folder === areaPlacement.topicFolder
      )
    : undefined

  const planned = Object.keys(t.areaView.plannedTopics) as (keyof typeof t.areaView.plannedTopics & IconName)[]

  const side = (
    <>
      <Icon name={isAdvanced ? 'learning' : areaIcon(areaId)} size={72} />
      <div>
        <h1>{areaName}</h1>
        {area?.i18n && <p>{area.i18n[locale]?.summary ?? area.i18n.en?.summary ?? ''}</p>}
      </div>
      {dueAreaTopics.length > 0 && onReviewTopic && (
        <div className="course-progress">
          <p>{t.topicReview.areaCardSummary(dueAreaTopics.length)}</p>
          <button type="button" className="btn btn-primary btn-big" onClick={() => onReviewTopic(dueAreaTopics[0]!)}>
            {t.topicReview.startDueReview}
          </button>
        </div>
      )}
    </>
  )

  return (
    <CoursePage label={t.areaView.regionLabel} back={back} side={side}>
      <section className="box course-group">
        <div className="course-group-head">
          <h2>{isAdvanced ? t.areaView.advancedHeading : t.areaView.pathsHeading}</h2>
        </div>
        <ul className="course-list">
          {pathIds.map((pathId) => {
            const topics = getPathTopics(areaId, pathId)
            const summary = pathProgressSummary(topics, progress)
            const updatedCount = countUpdatedTopics(topics, progress)
            const title = t.path.titles[pathId] ?? pathId
            const subtitle = t.path.subtitles[pathId] ?? t.path.subtitle
            return (
              <CourseRow
                key={pathId}
                icon={<Icon name={isAdvanced ? 'learning' : 'book'} size={40} />}
                title={title}
                summary={subtitle(areaName, resolveLanguageVersion(topics[0]?.understand[0])).trim()}
                onOpen={() => onOpenPath(pathId)}
              >
                {updatedCount > 0 && (
                  <span className="item-tag is-updated">{t.contentUpdate.topicsUpdated(updatedCount)}</span>
                )}
                <span className="course-row-meter">
                  <span>{t.home.pathProgress(summary.topicsMastered, summary.topicsTotal)}</span>
                  <CourseMeter label={title} done={summary.stepsDone} total={summary.stepsTotal} />
                </span>
              </CourseRow>
            )
          })}
        </ul>
      </section>

      {isAdvanced && (
        <section className="box course-group">
          <div className="course-group-head">
            <h2>{t.areaView.plannedHeading}</h2>
          </div>
          <ul className="course-list">
            {planned.map((id) => (
              <li key={id} className="course-row is-planned">
                <Icon name={id} size={40} />
                <div className="course-row-text">
                  <h3 className="topic-title">{t.library.plannedTopics[id]}</h3>
                  <p>{t.areaView.plannedTopics[id]}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {!isTopicArea && (
        <section className="box course-group">
          <div className="course-group-head">
            <h2>{t.areaView.practiceHeading}</h2>
          </div>
          <ul className="course-list">
            {cards.length > 0 && (
              <CourseRow
                icon={<Icon name="cards" size={40} />}
                title={t.cards.title}
                summary={t.areaView.cardsSummary(cards.length, dueCards.length)}
                onOpen={onOpenCards}
              />
            )}
            {puzzles.length > 0 && (
              <CourseRow
                icon={<Icon name="puzzle" size={40} />}
                title={t.puzzles.title}
                summary={t.puzzles.solved(puzzles.filter(({ id }) => progress.items[id]?.completed).length, puzzles.length)}
                onOpen={onOpenPuzzles}
              />
            )}
            {hasMockExam(areaId) && (
              <CourseRow
                icon={<Icon name="exam" size={40} />}
                title={t.mockExam.title}
                summary={
                  isMockExamRunning(areaId)
                    ? t.mockExam.running
                    : lastExam
                      ? t.mockExam.lastResult(lastExam.points, lastExam.maxPoints)
                      : t.mockExam.summary(MOCK_EXAM_TASKS, MOCK_EXAM_MINUTES)
                }
                onOpen={onOpenMockExam}
              />
            )}
            {hasPlacement && (
              <CourseRow
                icon={<Icon name="medal" size={40} />}
                title={areaPlacement ? t.areaView.retakePlacement : t.areaView.startPlacement}
                summary={
                  areaPlacement
                    ? t.areaView.placementPrevious(
                        t.path.titles[areaPlacement.pathId] ?? areaPlacement.pathId,
                        previousPlacementTopic
                          ? resolveTopicText(previousPlacementTopic, locale).title
                          : areaPlacement.topicFolder
                      )
                    : t.placement.subtitle
                }
                onOpen={onOpenPlacement}
              />
            )}
            {hasIntermediate && (
              <CourseRow
                icon={<Icon name={areaIcon('intermediate')} size={40} />}
                title={t.areaView.intermediateBridgeTitle}
                summary={t.areaView.intermediateBridgeSummary}
                onOpen={onOpenIntermediate}
              />
            )}
          </ul>
        </section>
      )}
    </CoursePage>
  )
}
