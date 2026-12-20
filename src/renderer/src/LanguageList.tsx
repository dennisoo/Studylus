import { useEffect, useState } from 'react'
import { AREAS, resolveAreaName } from '../../content/exercises'
import { getLanguage, type LanguageSetup } from '../../languages/runtime'
import type { Locale, Messages } from '../../shared/i18n'
import { areaIcon, Icon } from './art'
import { SetupDialog } from './SetupDialog'

type SetupStatus = Awaited<ReturnType<LanguageSetup['status']>>

const languages = [...new Set(AREAS.map((area) => area.language))]

/** All languages of the app: built in, or installed on the computer with one button. */
export function LanguageList({ t, locale }: { t: Messages; locale: Locale }) {
  return (
    <ul className="option-list">
      {languages.map((id) => {
        const { setup } = getLanguage(id)
        return (
          <li key={id}>
            <Icon name={areaIcon(id)} size={30} />
            <span>
              <strong>{resolveAreaName(id, locale)}</strong>
              <small>{setup ? t.settings.optionalInstall : t.settings.builtIn}</small>
            </span>
            {setup ? <InstallState t={t} setup={setup} /> : <em className="is-ready">{t.settings.ready}</em>}
          </li>
        )
      })}
    </ul>
  )
}

function InstallState({ t, setup }: { t: Messages; setup: LanguageSetup }) {
  const [status, setStatus] = useState<SetupStatus>()
  const [asking, setAsking] = useState(false)

  // Checked again after the install window closes.
  useEffect(() => {
    if (asking) return
    let left = false
    void setup.status().then((next) => {
      if (!left) setStatus(next)
    })
    return () => {
      left = true
    }
  }, [setup, asking])

  if (status === undefined) return <em>{t.settings.checking}</em>
  if (status === null) return <em>{t.settings.unavailable}</em>
  if (status.ready) return <em className="is-ready">{t.settings.ready}</em>
  return (
    <>
      <button type="button" className="btn" onClick={() => setAsking(true)}>
        {t.settings.install}
      </button>
      {asking && <SetupDialog t={t} setup={setup} commands={status.commands} onClose={() => setAsking(false)} />}
    </>
  )
}
