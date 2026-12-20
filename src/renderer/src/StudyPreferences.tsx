import type { Messages } from '../../shared/i18n'
import type { ThemePreference } from '../../shared/theme'
import { Icon } from './art'

interface StudyPreferencesProps {
  t: Messages
  theme: ThemePreference
  goal: number
  onThemeChange(theme: ThemePreference): void
  onGoalChange(days: number): void
}

export function StudyPreferences({ t, theme, goal, onThemeChange, onGoalChange }: StudyPreferencesProps) {
  return (
    <div className="study-preferences">
      <section>
        <h3><Icon name="system" size={26} />{t.settings.appearance}</h3>
        <div className="segmented theme-options" role="group" aria-label={t.theme.groupLabel}>
          {(['dark', 'light', 'system'] as const).map((id) => (
            <button key={id} type="button" className="seg-btn" aria-pressed={theme === id} onClick={() => onThemeChange(id)}>
              <Icon name={id} size={22} />{t.theme[id]}
            </button>
          ))}
        </div>
      </section>
      <section>
        <h3><Icon name="calendar" size={26} />Weekly goal</h3>
        <div className="segmented goal-options" role="group" aria-label="Weekly goal">
          {[1, 2, 3, 4, 5, 6, 7].map((days) => (
            <button key={days} type="button" className="seg-btn" aria-pressed={days === goal}
              aria-label={days === 1 ? '1 day' : `${days} days`} onClick={() => onGoalChange(days)}>
              {days}
            </button>
          ))}
        </div>
        <small aria-live="polite">Study {goal === 1 ? '1 day' : `${goal} days`} a week</small>
      </section>
    </div>
  )
}
