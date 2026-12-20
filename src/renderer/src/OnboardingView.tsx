import { type ReactNode, useRef, useState } from 'react'
import { resolveAreaName } from '../../content/exercises'
import type { Locale, Messages } from '../../shared/i18n'
import { TOPIC_PHASES } from '../../shared/topic'
import { Icon } from './art'
import { LanguageList } from './LanguageList'

type Experience = 'new' | 'switch' | 'refresh'
type Course = 'python' | 'javascript' | 'lean' | 'maths'

const EXPERIENCE_ICONS = { new: 'book', switch: 'functions', refresh: 'write' } as const
const PAGE_ICONS = ['learning', 'record', 'flame', 'modules', 'medal'] as const
const LAST_PAGE = PAGE_ICONS.length - 1

const EXPERIENCES: readonly Experience[] = ['new', 'switch', 'refresh']
const FIRST_PATH: Record<Course, string> = {
  python: 'learn-syntax',
  javascript: 'learn-syntax',
  lean: 'functional-programming',
  maths: 'maths-introduction'
}
const COURSES = Object.keys(FIRST_PATH) as Course[]

interface OnboardingViewProps {
  children: ReactNode
  preferences: ReactNode
  t: Messages
  locale: Locale
  onStart(areaId: string, pathId: string): void
  onStartCheck(areaId: string): void
  onSkip(): void
}

/** The first start: where the learner stands, what is installed, how a topic works. Then straight into the first step. */
export function OnboardingView({ children, preferences, t, locale, onStart, onStartCheck, onSkip }: OnboardingViewProps) {
  const [page, setPage] = useState(0)
  const [experience, setExperience] = useState<Experience>('new')
  const [course, setCourse] = useState<Course>('python')
  const primary = useRef<HTMLButtonElement>(null)

  const hasCheck = experience === 'refresh' && (course === 'python' || course === 'javascript')
  const title = [t.onboarding.startTitle, 'Your profile and updates', 'Theme and weekly goal', t.onboarding.setupTitle, t.onboarding.phasesTitle][page]

  function start() {
    if (experience === 'new') onStart('python', 'complete-beginner')
    else if (hasCheck) onStartCheck(course)
    else onStart(course, FIRST_PATH[course])
  }

  return (
    <section className="onboarding" aria-label={t.onboarding.regionLabel}>
      <div className="onboarding-page">
        <h1><Icon name={PAGE_ICONS[page]!} size={38} />{title}</h1>

        {page === 0 && (
          <div className="onboarding-columns">
            <div className="choice-list" role="group" aria-label={t.onboarding.startTitle}>
              {EXPERIENCES.map((id) => (
                <button key={id} type="button" aria-pressed={experience === id} onClick={() => setExperience(id)}>
                  <Icon name={EXPERIENCE_ICONS[id]} size={32} />
                  <span>
                    <strong>{t.onboarding.levels[id].title}</strong>
                    <small>{t.onboarding.levels[id].note}</small>
                  </span>
                </button>
              ))}
            </div>
            {experience === 'new' ? (
              <div className="box onboarding-note">
                <Icon name="python" size={44} />
                <p>{t.onboarding.newNote}</p>
              </div>
            ) : (
              <div className="choice-list" role="group" aria-label={t.onboarding.languageLabel}>
                {COURSES.map((id) => (
                  <button key={id} type="button" aria-pressed={course === id} onClick={() => setCourse(id)}>
                    <Icon name={id} size={30} />
                    <span>
                      <strong>{resolveAreaName(id, locale)}</strong>
                      <small>{t.onboarding.languages[id]}</small>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {page === 1 && children}

        {page === 2 && preferences}

        {page === 3 && (
          <div className="box">
            <LanguageList t={t} locale={locale} />
          </div>
        )}

        {page === 4 && (
          <div className="box">
            <ol className="option-list">
              {TOPIC_PHASES.map((phase, i) => (
                <li key={phase}>
                  <Icon name={phase === 'prove' ? 'medal' : phase} size={32} />
                  <span>
                    <strong>{t.phases[i]}</strong>
                    <small>{t.onboarding.phaseNotes[i]}</small>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="onboarding-actions">
          <button ref={primary} type="button" className="btn btn-primary btn-big" onClick={() => (page === LAST_PAGE ? start() : setPage(page + 1))}>
            {page < LAST_PAGE ? t.onboarding.next : hasCheck ? t.onboarding.startCheck : t.onboarding.startFirst}
            <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 8h12m-5-5 5 5-5 5" />
            </svg>
          </button>
          {page > 0 && (
            <button
              type="button"
              className="btn"
              onClick={() => {
                // Back is gone on the first page and would drop the focus.
                if (page === 1) primary.current?.focus()
                setPage(page - 1)
              }}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 8H2m5-5L2 8l5 5" />
              </svg>
              {t.onboarding.back}
            </button>
          )}
          <button type="button" className="link-btn" onClick={onSkip}>
            {t.onboarding.skip}
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="m3 3 6 5-6 5M13 3v10" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
