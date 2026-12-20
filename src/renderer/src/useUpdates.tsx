import { useEffect, useState } from 'react'
import type { UpdateState } from '../../shared/updates'

const messages: Record<UpdateState, string> = {
  idle: '',
  checking: 'Checking for updates...',
  current: 'Studylus is up to date.',
  downloading: 'Downloading a Studylus update...',
  ready: 'Update ready.',
  error: 'Could not check or download the update. Please try again.',
  development: 'Updates are available in the installed Windows app.'
}

export function useUpdates(enabled: boolean, flush: () => Promise<void>) {
  const [automatic, setAutomatic] = useState(() => localStorage.getItem('autoUpdates') !== 'off')
  const [state, setState] = useState<UpdateState>('idle')
  const [dismissed, setDismissed] = useState(false)
  const check = () => void window.maintenance.check().then(setState, () => setState('error'))

  useEffect(() => window.maintenance.subscribe(setState), [])
  useEffect(() => {
    if (!enabled || !automatic) return
    const first = setTimeout(check, 2500)
    const timer = setInterval(check, 6 * 60 * 60 * 1000)
    return () => {
      clearTimeout(first)
      clearInterval(timer)
    }
  }, [enabled, automatic])
  useEffect(() => setDismissed(false), [state])

  const toggle = (
    <label>
      <input type="checkbox" checked={automatic} onChange={(event) => {
        localStorage.setItem('autoUpdates', event.target.checked ? 'on' : 'off')
        setAutomatic(event.target.checked)
      }} /> Automatically check for and download updates
    </label>
  )
  const [saveFailed, setSaveFailed] = useState(false)
  const install = () => void flush().then(() => window.maintenance.install(), () => setSaveFailed(true))
  const restart = state === 'ready' && (
    <>
      {saveFailed && <span role="alert">Could not save your progress. Restart cancelled.</span>}
      <button className="btn btn-primary" onClick={install}>Restart now and install</button>
    </>
  )
  const controls = (
    <>
      {toggle}
      <div className="settings-actions update-actions">
        {restart || <button className="btn" disabled={state === 'downloading' || state === 'checking'} onClick={check}>
          Check for updates
        </button>}
        <span role="status">{messages[state]}</span>
      </div>
    </>
  )
  const notification = !dismissed && (state === 'downloading' || state === 'ready') && (
    <div className="box update-notice" role="status">
      {messages[state]} {restart}
      <button className="btn" aria-label="Dismiss" onClick={() => setDismissed(true)}>&times;</button>
    </div>
  )
  return { toggle, controls, notification }
}
