import type { ReactNode } from 'react'
import { TOPICS } from '../../content/topics'
import type { Locale, Messages } from '../../shared/i18n'
import {
  isTopicMastered,
  isTopicUnderstood,
  type LearningProgress,
  nextRecommendedItem,
  pathProgressSummary,
  topicProgressSummary
} from '../../shared/progress'
import { shownRank } from '../../shared/ranks'
import { daysUntilReview, isReviewDue } from '../../shared/srs'
import { resolveTopicText, TOPIC_PHASES, type Topic, type TopicItemRef } from '../../shared/topic'
import { Icon, RankBadge, topicIcon } from './art'
import { CourseMeter, CoursePage, CourseRow } from './Course'
import { StatusIcon, topicOutlineItems } from './topicParts'

interface TopicViewProps {
  t: Messages
  back: ReactNode
  locale: Locale
  topic: Topic
  progress: LearningProgress
  onOpenItem(ref: TopicItemRef): void
  /** Opens a topic that is recommended first, also from another area such as Maths. */
  onOpenTopic(topic: Topic): void
  onReviewTopic(topic: Topic): void
  onToggleTopicUnderstood(topicId: string, understood: boolean): void
}

/** The page of a single topic: its steps, grouped by phase. */
export function TopicView({
  t,
  back,
  locale,
  topic,
  progress,
  onOpenItem,
  onOpenTopic,
  onReviewTopic,
  onToggleTopicUnderstood
}: TopicViewProps) {
  const text = resolveTopicText(topic, locale)
  const summary = topicProgressSummary(topic, progress)
  const { stepsDone, stepsTotal } = pathProgressSummary([topic], progress)
  const review = progress.reviews[topic.id]
  const isDue = summary.mastered && isReviewDue(review)
  const nextItem = nextRecommendedItem([topic], progress)
  const items = topicOutlineItems(topic, progress, locale, t)
  const unmetPrereqs = TOPICS.filter(
    (candidate) =>
      topic.prerequisites?.includes(candidate.id) &&
      !isTopicMastered(candidate, progress) &&
      !isTopicUnderstood(candidate, progress)
  )
  const phaseStates = {
    understand: `${summary.understandDone}/${summary.understandTotal}`,
    predict: `${summary.predictDone}/${summary.predictTotal}`,
    write: `${summary.writeDone}/${summary.writeTotal}`,
    prove: t.path.proveState(summary.proveDone, summary.understood)
  }

  const side = (
    <>
      <Icon name={topicIcon(topic)} size={72} />
      <div>
        <h1>{text.title}</h1>
        <p>{text.summary}</p>
      </div>

      {topic.packages && topic.packages.length > 0 && (
        <div className="package-row" title={t.topicMap.packageOnDemandTitle}>
          {topic.packages.map((pkg) => (
            <span key={pkg} className="package-badge">
              {pkg}
            </span>
          ))}
        </div>
      )}

      {unmetPrereqs.length > 0 && (
        <p className="prereq-note">
          {t.topicMap.recommendedFirstLabel}{' '}
          {unmetPrereqs.map((prereq, i) => (
            <span key={prereq.id}>
              {i > 0 && ', '}
              <button type="button" className="link-btn" onClick={() => onOpenTopic(prereq)}>
                {resolveTopicText(prereq, locale).title}
              </button>
            </span>
          ))}
        </p>
      )}

      <div className="course-progress">
        <CourseMeter label={text.title} done={stepsDone} total={stepsTotal} />
        <p>
          {summary.mastered
            ? t.path.status.mastered
            : summary.understood
              ? t.path.status.understood
              : t.path.stepsDone(stepsDone, stepsTotal)}
        </p>
      </div>

      {nextItem && (
        <button type="button" className="btn btn-primary btn-big" onClick={() => onOpenItem(nextItem)}>
          {stepsDone === 0 ? t.path.startLearning : t.path.continueLearning}
        </button>
      )}
      {summary.mastered ? (
        <div className="course-progress">
          <button
            type="button"
            className={nextItem ? 'btn' : 'btn btn-primary btn-big'}
            onClick={() => onReviewTopic(topic)}
          >
            {t.topicMap.reviewNow}
          </button>
          {review && <p>{isDue ? t.topicMap.dueNow : t.topicMap.nextReviewIn(daysUntilReview(review))}</p>}
        </div>
      ) : (
        <button type="button" className="link-btn" onClick={() => onToggleTopicUnderstood(topic.id, !summary.understood)}>
          {summary.understood ? t.path.reopenTopic : t.path.markTopicUnderstood}
        </button>
      )}
    </>
  )

  return (
    <CoursePage label={text.title} back={back} side={side}>
      <div className="course-phases" data-topic-page={topic.id}>
        {TOPIC_PHASES.map((phase, i) => {
          const phaseItems = items.filter((item) => item.phase === phase)
          if (phaseItems.length === 0) return null
          return (
            <section key={phase} className="box course-group" data-phase={phase}>
              <div className="course-phase">
                <Icon name={phase === 'prove' ? 'medal' : phase} size={32} />
                <h2>{t.phases[i]}</h2>
                <small>{phaseStates[phase]}</small>
              </div>
              <ul className="course-list">
                {phaseItems.map((item) => {
                  const done = Boolean(progress.items[item.id]?.completed)
                  const rank = shownRank(progress, item.id)
                  return (
                    <CourseRow
                      key={item.id}
                      icon={
                        <span className={done ? 'item-state is-done' : 'item-state'}>
                          <StatusIcon kind={done ? 'mastered' : 'notStarted'} />
                        </span>
                      }
                      title={item.title}
                      isCurrent={item.id === nextItem?.itemId}
                      onOpen={() => onOpenItem({ topicId: topic.id, phase, itemId: item.id })}
                    >
                      {item.isFix && <span className="item-tag">{t.task.fixBadge}</span>}
                      {item.updated && <span className="item-tag is-updated">{t.contentUpdate.updatedTag}</span>}
                      {rank && <RankBadge rank={rank} size={62} label={t.ranks.label(rank)} />}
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
