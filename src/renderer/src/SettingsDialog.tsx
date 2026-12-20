import { type ReactNode, useState } from 'react'
import type { Locale, Messages } from '../../shared/i18n'
import { LanguageList } from './LanguageList'
import { ModalDialog } from './ModalDialog'
import { getSoundSettings, playCue, setSoundSettings } from './sounds'

interface SettingsDialogProps {
  updates: ReactNode
  t: Messages
  locale: Locale
  preferences: ReactNode
  hasPicture: boolean
  notice: { kind: 'ok' | 'error'; text: string } | null
  onExport(): void
  onImport(): void
  onRemovePicture(): void
  onShowIntroduction(): void
  onClose(): void
}

export function SettingsDialog({
  updates,
  t,
  locale,
  preferences,
  hasPicture,
  notice,
  onExport,
  onImport,
  onRemovePicture,
  onShowIntroduction,
  onClose
}: SettingsDialogProps) {
  const [sound, setSound] = useState(getSoundSettings)
  const changeSound = (next: Partial<typeof sound>) => {
    setSoundSettings(next)
    setSound(getSoundSettings())
  }
  return (
    <ModalDialog title={t.settings.title} closeLabel={t.ranks.close} onClose={onClose}>
      {preferences}

      <h3>{t.settings.sound}</h3>
      <div className="settings-actions">
        <button type="button" className="btn" aria-pressed={!sound.muted} onClick={() => changeSound({ muted: !sound.muted })}>
          {sound.muted ? t.settings.soundOff : t.settings.soundOn}
        </button>
        <label>
          {t.settings.volume}{' '}
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(sound.volume * 100)}
            onChange={(event) => changeSound({ volume: Number(event.target.value) / 100, muted: false })}
            onPointerUp={() => playCue('deck')}
          />
        </label>
      </div>

      <h3>{t.settings.languages}</h3>
      <LanguageList t={t} locale={locale} />

      <h3>Updates</h3>
      {updates}

      <h3>{t.settings.progress}</h3>
      <div className="settings-actions">
        <button type="button" className="btn" onClick={onExport}>
          {t.path.exportProgress}
        </button>
        <button type="button" className="btn" onClick={onImport}>
          {t.path.importProgress}
        </button>
        {hasPicture && (
          <button type="button" className="btn" onClick={onRemovePicture}>
            {t.settings.removePicture}
          </button>
        )}
        <button type="button" className="btn" onClick={onShowIntroduction}>
          {t.settings.introduction}
        </button>
      </div>
      {notice && (
        <p className={notice.kind === 'error' ? 'path-notice is-error' : 'path-notice'} role="status">
          {notice.text}
        </p>
      )}
      <h3>Local data</h3>
      <button type="button" className="btn delete-data" onClick={() => void window.maintenance.reset()}>
        Delete my data...
      </button>
    </ModalDialog>
  )
}
