import type { ReactNode } from 'react'
import { type AreaMeta, resolveAreaName } from '../../content/exercises'
import type { Locale, Messages } from '../../shared/i18n'
import {
  countUpdatedTopics,
  getDueTopics,
  type LearningProgress,
  nextStartItem,
  pathProgressSummary,
  placedTopic,
  topicProgressSummary
} from '../../shared/progress'
import { topicRank } from '../../shared/ranks'
import type { NextSuggestion } from '../../shared/recommendations'
import { resolveLanguageVersion, resolveTopicText, type Topic, type TopicItemRef } from '../../shared/topic'
import { areaIcon, Icon, RankBadge, topicIcon } from './art'
import { CourseMeter, CoursePage, CourseRow } from './Course'
import { resolveSuggestionDetails, StatusIcon } from './topicParts'

interface PathViewProps {
  t: Messages
  back: ReactNode
  locale: Locale
  area: AreaMeta
  /** The language the path is taught in. */
  language: string
  pathId: string
  /** The same path in other languages, for concept areas. */
  languageOptions: readonly { pathId: string; label: string }[]
  onSelectLanguage(pathId: string): void
  topics: readonly Topic[]
  allAreaTopics: readonly Topic[]
  progress: LearningProgress
  /** For paths without a fixed order: what to do next, also reviews and flashcards. */
  suggestion: NextSuggestion | null
  onFollowSuggestion(suggestion: NextSuggestion): void
  onOpenTopic(topicId: string): void
  onOpenItem(ref: TopicItemRef): void
  onReviewTopic(topic: Topic): void
  onOpenCards(): void
  onOpenIntermediate(): void
}

/** A learning path: its topics in order, or grouped when the area has pillars. */
export function PathView({
  t,
  back,
  locale,
  area,
  language,
  pathId,
  languageOptions,
  onSelectLanguage,
  topics,
  allAreaTopics,
  progress,
  suggestion: suggested,
  onFollowSuggestion,
  onOpenTopic,
  onOpenItem,
  onReviewTopic,
  onOpenCards,
  onOpenIntermediate
}: PathViewProps) {
  const summary = pathProgressSummary(topics, progress)
  const dueTopics = getDueTopics(topics, progress)
  // A placement chose where to start: it wins over the suggestion, which would pick the first open topic.
  const suggestion = placedTopic(topics, progress, area.id, pathId) ? null : suggested
  const nextItem = nextStartItem(topics, progress, area.id, pathId)
  const next: NextSuggestion | null =
    suggestion ??
    (nextItem && { kind: 'continue-topic', areaId: area.id, pathId, topicId: nextItem.topicId, itemRef: nextItem })
  const nextDetails = next && resolveSuggestionDetails(next, allAreaTopics, locale, t)

  const version = resolveLanguageVersion(topics[0]?.write[0] ?? topics[0]?.understand[0])
  const titleKey = languageOptions.length > 0 ? 'intermediate' : pathId
  const title = t.path.titles[titleKey] ?? t.path.title
  const subtitle = (t.path.subtitles[titleKey] ?? t.path.subtitle)(resolveAreaName(language, locale), version).trim()

  const pillars = area.topicPillars ?? []
  const groups = pillars
    .map((pillar) => ({
      id: pillar.id,
      text: pillar.i18n[locale] ?? pillar.i18n.en,
      topics: topics.filter((topic) => topic.pillar === pillar.id)
    }))
    .filter((group) => group.topics.length > 0)
  const ungrouped = topics.filter((topic) => !pillars.some((pillar) => pillar.id === topic.pillar))
  if (ungrouped.length > 0) groups.push({ id: 'other', text: undefined, topics: ungrouped })

  const side = (
    <>
      <Icon name={area.id === 'advanced' ? 'learning' : areaIcon(area.id)} size={72} />
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      {languageOptions.length > 1 && (
        <div className="segmented" role="group" aria-label={t.path.languageGroupLabel}>
          {languageOptions.map((option) => (
            <button
              key={option.pathId}
              type="button"
              className="seg-btn"
              aria-pressed={option.pathId === pathId}
              onClick={() => onSelectLanguage(option.pathId)}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}

      {pathId === 'learn-syntax' && <p>{t.path.learnSyntaxNote}</p>}

      <div className="course-progress">
        <CourseMeter label={title} done={summary.stepsDone} total={summary.stepsTotal} />
        <p>
          {t.path.progressSummary(
            summary.topicsMastered,
            summary.topicsUnderstood,
            summary.topicsTotal,
            summary.stepsDone,
            summary.stepsTotal
          )}
        </p>
      </div>

      {next && nextDetails ? (
        <section className="course-next" aria-label={t.suggestions.heading}>
          <p>
            {suggestion ? t.suggestions.kinds[suggestion.kind] : t.suggestions.heading}
            <strong>{nextDetails.title}</strong>
          </p>
          <button
            type="button"
            className="btn btn-primary btn-big"
            onClick={() => (suggestion ? onFollowSuggestion(suggestion) : onOpenItem(nextItem!))}
          >
            {suggestion
              ? nextDetails.buttonLabel
              : summary.stepsDone === 0
                ? t.path.startLearning
                : t.path.continueLearning}
          </button>
        </section>
      ) : (
        <p>
          <strong>{t.path.allDone}</strong> {t.path.reviewPath}
        </p>
      )}

      {dueTopics.length > 0 && suggestion?.kind !== 'due-review' && (
        <div className="course-progress">
          <p>{t.topicReview.pathDueBanner(dueTopics.length)}</p>
          <button type="button" className="btn" onClick={() => onReviewTopic(dueTopics[0]!)}>
            {t.topicReview.startDueReview}
          </button>
        </div>
      )}
      {(pathId === 'learn-syntax' || pathId === 'keep-learning') && (
        <button type="button" className="link-btn" onClick={onOpenCards}>
          {t.path.openCardsLink}
        </button>
      )}
    </>
  )

  const topicRow = (topic: Topic) => {
    const text = resolveTopicText(topic, locale)
    const topicSummary = topicProgressSummary(topic, progress)
    const steps = pathProgressSummary([topic], progress)
    const rank = topicRank(topic, progress)
    const isDue = dueTopics.includes(topic)
    const status = isDue
      ? t.topicMap.reviewDueBadge
      : topicSummary.mastered
        ? t.path.status.mastered
        : topicSummary.understood
          ? t.path.status.understood
          : `${steps.stepsDone}/${steps.stepsTotal}`
    return (
      <CourseRow
        key={topic.id}
        icon={<Icon name={topicIcon(topic)} size={40} />}
        title={text.title}
        summary={text.summary}
        isCurrent={topic.id === next?.topicId}
        topicId={topic.id}
        onOpen={() => onOpenTopic(topic.id)}
      >
        {countUpdatedTopics([topic], progress) > 0 && (
          <span className="item-tag is-updated">{t.contentUpdate.updatedTag}</span>
        )}
        <span className={isDue ? 'topic-status is-due' : 'topic-status'}>
          {topicSummary.mastered && !rank && !isDue && <StatusIcon kind="mastered" />}
          {status}
        </span>
        {rank && <RankBadge rank={rank} size={62} label={t.ranks.label(rank)} />}
      </CourseRow>
    )
  }

  return (
    <CoursePage label={t.path.regionLabel} back={back} side={side}>
      {groups.map((group) => (
        <section key={group.id} className="box course-group">
          {group.text && (
            <div className="course-group-head">
              <h2>{group.text.title}</h2>
              <p>{group.text.summary}</p>
            </div>
          )}
          <ol className="course-list">{group.topics.map(topicRow)}</ol>
        </section>
      ))}

      {(pathId === 'complete-beginner' || pathId === 'learn-syntax') && (
        <section className="box course-group">
          <ul className="course-list">
            <CourseRow
              icon={<Icon name={areaIcon('intermediate')} size={40} />}
              title={t.path.intermediateBridgeTitle}
              summary={t.path.intermediateBridgeBody}
              onOpen={onOpenIntermediate}
            />
          </ul>
        </section>
      )}
    </CoursePage>
  )
}
