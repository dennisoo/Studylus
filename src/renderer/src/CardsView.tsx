import type { ReactNode } from 'react'
import { getArea, getAreaCards, getDeckCards } from '../../content/exercises'
import { resolveExerciseText } from '../../shared/exercise'
import type { Locale, Messages } from '../../shared/i18n'
import { isItemUpdated, type LearningProgress } from '../../shared/progress'
import { buildDueQueue, isReviewDue } from '../../shared/srs'
import { Icon } from './art'
import { CoursePage, CourseRow } from './Course'

interface CardsViewProps {
  t: Messages
  back: ReactNode
  locale: Locale
  areaId: string
  progress: LearningProgress
  onSetCardMode(mode: 'learn' | 'exam'): void
  onStartSession(queue: string[], deckId?: string): void
}

export function CardsView({
  t,
  back,
  locale,
  areaId,
  progress,
  onSetCardMode,
  onStartSession
}: CardsViewProps) {
  const area = getArea(areaId)
  const allCards = getAreaCards(areaId)
  const nowMs = Date.now()
  const dueQueue = buildDueQueue(
    allCards.map((card) => card.id),
    progress.reviews,
    nowMs
  )
  const decks = area?.cardDecks ?? []

  function cardStatusText(cardId: string): { text: string; tone: 'new' | 'due' | 'later' } {
    const state = progress.reviews[cardId]
    if (!state) return { text: t.cards.statusNew, tone: 'new' }
    if (isReviewDue(state, nowMs)) return { text: t.cards.statusDue, tone: 'due' }
    const daysLeft = Math.max(1, Math.ceil((Date.parse(state.nextReviewAt) - nowMs) / 86_400_000))
    return { text: t.cards.statusNextDays(daysLeft), tone: 'later' }
  }

  const side = (
    <>
      <Icon name="cards" size={72} />
      <div>
        <h1>{t.cards.title}</h1>
        <p>{t.cards.subtitle(allCards.length, dueQueue.length)}</p>
      </div>
      {dueQueue.length === 0 && <p>{t.cards.allCaughtUp}</p>}
      <button
        type="button"
        className="btn btn-primary btn-big"
        onClick={() => onStartSession(dueQueue.length > 0 ? dueQueue : allCards.map((card) => card.id))}
      >
        {dueQueue.length > 0 ? `${t.cards.reviewDue} (${dueQueue.length})` : t.cards.practiceAll}
      </button>
      <div className="course-progress">
        <p>{t.cards.modeSettingLabel}</p>
        <div className="segmented" role="group" aria-label={t.cards.modeSettingLabel}>
          {(['exam', 'learn'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              className="seg-btn"
              aria-pressed={progress.cardDefaultMode === mode}
              onClick={() => onSetCardMode(mode)}
            >
              {t.modes[mode]}
            </button>
          ))}
        </div>
        <p>{progress.cardDefaultMode === 'exam' ? t.cards.modeExamNote : t.cards.modeLearnNote}</p>
      </div>
    </>
  )

  return (
    <CoursePage label={t.cards.regionLabel} back={back} side={side}>
      {decks.map((deck) => {
        const deckIds = getDeckCards(areaId, deck.id).map((card) => card.id)
        const deckDue = buildDueQueue(deckIds, progress.reviews, nowMs)
        const text = deck.i18n[locale] ?? deck.i18n.en
        const deckTitle = text?.title ?? deck.id
        return (
          <section key={deck.id} className="box course-group">
            <div className="course-group-head has-action">
              <div>
                <h2>{deckTitle}</h2>
                <p>{text?.summary}</p>
              </div>
              <button
                type="button"
                className="btn"
                onClick={() => onStartSession(deckDue.length > 0 ? deckDue : deckIds, deck.id)}
              >
                {t.cards.reviewDeck(deckTitle)}
              </button>
            </div>
            <ul className="course-list is-grid">
              {getDeckCards(areaId, deck.id).map((card) => {
                const status = cardStatusText(card.id)
                return (
                  <CourseRow
                    key={card.id}
                    title={resolveExerciseText(card, locale).title}
                    onOpen={() => onStartSession([card.id, ...deckIds.filter((id) => id !== card.id)], deck.id)}
                  >
                    {isItemUpdated(card, progress) && (
                      <span className="item-tag is-updated">{t.contentUpdate.updatedTag}</span>
                    )}
                    <span className={`card-status-tag is-${status.tone}`}>{status.text}</span>
                  </CourseRow>
                )
              })}
            </ul>
          </section>
        )
      })}
    </CoursePage>
  )
}
