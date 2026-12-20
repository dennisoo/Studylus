import type { Messages } from '../../shared/i18n'
import type { LearningProgress } from '../../shared/progress'
import { topicProgressSummary } from '../../shared/progress'
import { TOPIC_PHASES, type Topic, type TopicPhase } from '../../shared/topic'

interface PhaseBarProps {
  t: Messages
  topic: Topic
  progress: LearningProgress
  activePhase: TopicPhase
  onSelectPhase(phase: TopicPhase): void
}

export function PhaseBar({ t, topic, progress, activePhase, onSelectPhase }: PhaseBarProps) {
  const summary = topicProgressSummary(topic, progress)
  const doneByPhase: Record<TopicPhase, boolean> = {
    understand: summary.understandTotal > 0 && summary.understandDone === summary.understandTotal,
    predict: summary.predictTotal > 0 && summary.predictDone === summary.predictTotal,
    write: summary.writeTotal > 0 && summary.writeDone === summary.writeTotal,
    prove: summary.mastered
  }

  return (
    <div className="phase-steps" role="navigation" aria-label={t.task.phasesLabel}>
      {TOPIC_PHASES.map((phase, idx) => {
        const label = t.phases[idx]!
        const isActive = phase === activePhase
        const isDone = doneByPhase[phase]
        const className = isActive ? 'phase-step is-active' : isDone ? 'phase-step is-done' : 'phase-step'
        return (
          <span key={phase} className="phase-item">
            {idx > 0 && (
              <span className="phase-sep" aria-hidden="true">
                ·
              </span>
            )}
            <button
              type="button"
              className={className}
              aria-current={isActive ? 'step' : undefined}
              aria-label={isDone ? `${label} · ${t.task.completedMark}` : label}
              onClick={() => onSelectPhase(phase)}
            >
              {isDone && !isActive && (
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3.2 8.4 6.5 11.7 13 4.5" />
                </svg>
              )}
              {label}
            </button>
          </span>
        )
      })}
    </div>
  )
}
