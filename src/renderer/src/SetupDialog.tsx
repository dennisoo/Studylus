import { useEffect, useRef, useState } from 'react'
import type { LanguageSetup } from '../../languages/runtime'
import type { Messages } from '../../shared/i18n'

type Phase = 'ask' | 'installing' | 'failed' | 'ready'

interface SetupDialogProps {
  t: Messages
  setup: LanguageSetup
  commands: string[]
  onClose: () => void
}

/** Shown when a course needs a language the learner has not installed yet. */
export function SetupDialog({ t, setup, commands: initialCommands, onClose }: SetupDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [phase, setPhase] = useState<Phase>('ask')
  const [log, setLog] = useState('')
  const [error, setError] = useState<string>()
  const [commands, setCommands] = useState(initialCommands)
  const [copied, setCopied] = useState<number>()
  const [stillMissing, setStillMissing] = useState(false)

  useEffect(() => {
    const element = dialog.current
    if (element && !element.open) element.showModal()
    return () => element?.close()
  }, [])

  async function install() {
    setPhase('installing')
    setLog('')
    setError(undefined)
    setStillMissing(false)
    setCopied(undefined)
    const result = await setup.install((text) => setLog((previous) => (previous + text).slice(-20_000)))
    if (result.ok) {
      setPhase('ready')
      return
    }
    setError(result.error)
    setCommands((await setup.status())?.commands ?? commands)
    setPhase('failed')
  }

  async function checkAgain() {
    const status = await setup.status()
    if (status?.ready) setPhase('ready')
    else {
      setCommands(status?.commands ?? commands)
      setCopied(undefined)
      setStillMissing(true)
    }
  }

  async function copy(index: number) {
    // The command stays visible to copy by hand if the clipboard refuses.
    await navigator.clipboard.writeText(commands[index]!).then(() => setCopied(index), () => {})
  }

  return (
    <dialog
      ref={dialog}
      className="setup-dialog"
      aria-labelledby="setup-title"
      onCancel={(event) => {
        // Escape must not hide a running installation.
        if (phase === 'installing') event.preventDefault()
        else onClose()
      }}
    >
      <h2 id="setup-title">{t.setup.title(setup.name)}</h2>

      {phase === 'ready' ? (
        <p role="status">{t.setup.ready(setup.name)}</p>
      ) : (
        <p>{t.setup.intro(setup.name)}</p>
      )}

      {phase === 'installing' && <p role="status">{t.setup.installing}</p>}
      {phase === 'failed' && (
        <p className="setup-error" role="alert">
          {t.setup.failed} {error}
        </p>
      )}

      {log && (
        <pre className="setup-log" aria-label={t.setup.logLabel} tabIndex={0}>
          {log}
        </pre>
      )}

      {(phase === 'failed' || stillMissing) && commands.length > 0 && (
        <>
          <p>{t.setup.manualIntro}</p>
          <ol className="setup-commands">
            {commands.map((command, index) => (
              <li key={command}>
                <code>{command}</code>
                <button type="button" className="btn" onClick={() => void copy(index)}>
                  {copied === index ? t.setup.copied : t.setup.copy}
                </button>
              </li>
            ))}
          </ol>
          {stillMissing && <p className="setup-error">{t.setup.stillMissing}</p>}
        </>
      )}

      <div className="setup-actions">
        {phase === 'ask' && (
          <>
            <button type="button" className="btn btn-primary" onClick={() => void install()}>
              {t.setup.install(setup.name)}
            </button>
            <button type="button" className="btn" onClick={onClose}>
              {t.setup.later}
            </button>
          </>
        )}
        {phase === 'installing' && (
          <button type="button" className="btn" onClick={() => setup.cancel()}>
            {t.setup.cancel}
          </button>
        )}
        {phase === 'failed' && (
          <>
            <button type="button" className="btn btn-primary" onClick={() => void checkAgain()}>
              {t.setup.checkAgain}
            </button>
            <button type="button" className="btn" onClick={() => void install()}>
              {t.setup.install(setup.name)}
            </button>
            <button type="button" className="btn" onClick={onClose}>
              {t.setup.later}
            </button>
          </>
        )}
        {phase === 'ready' && (
          <button type="button" className="btn btn-primary" onClick={onClose}>
            {t.setup.start}
          </button>
        )}
      </div>
    </dialog>
  )
}
