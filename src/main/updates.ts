import { app, BrowserWindow, ipcMain } from 'electron'
import updater from 'electron-updater'
import type { UpdateState } from '../shared/updates'

export function registerUpdates() {
  const { autoUpdater } = updater
  autoUpdater.autoInstallOnAppQuit = false
  autoUpdater.autoDownload = true
  autoUpdater.logger = null
  let state: UpdateState = 'idle'
  function change(next: UpdateState) {
    state = next
    for (const win of BrowserWindow.getAllWindows()) win.webContents.send('updates:state', next)
    return next
  }

  autoUpdater.on('update-available', () => change('downloading'))
  autoUpdater.on('update-downloaded', () => change('ready'))
  // Errors are handled by the corresponding check/download promise below.
  autoUpdater.on('error', (error) => {
    if (state === 'ready') change('error')
    if (!error.message.includes('/releases/download/v1.0.0/latest.yml')) console.warn(error.message)
  })
  ipcMain.handle('updates:check', async () => {
    if (!app.isPackaged || process.platform !== 'win32') return change('development')
    if (state === 'checking' || state === 'downloading' || state === 'ready') return state
    change('checking')
    try {
      const result = await autoUpdater.checkForUpdates()
      if (!result) return change('error')
      if (!result.downloadPromise) return change('current')
      await result.downloadPromise
      return state
    } catch (error) {
      // The first public installer predates the update feed.
      if ((error as NodeJS.ErrnoException).code === 'ERR_UPDATER_CHANNEL_FILE_NOT_FOUND' &&
          String(error).includes('/releases/download/v1.0.0/latest.yml')) return change('current')
      return change('error')
    }
  })
  ipcMain.on('updates:install', () => {
    if (state === 'ready') autoUpdater.quitAndInstall(true, true)
  })
}
