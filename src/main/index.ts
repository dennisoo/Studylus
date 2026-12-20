import { isAbsolute, join, relative } from 'node:path'
import { pathToFileURL } from 'node:url'
import { registerUpdates } from './updates'
import { app, BrowserWindow, dialog, ipcMain, nativeTheme, net, protocol, session } from 'electron'
import { LEAN_CHANNELS } from '../shared/lean'
import { PROGRESS_CHANNELS } from '../shared/progress'
import {
  DEFAULT_THEME,
  isThemePreference,
  resolveTheme,
  THEME_CHANNELS,
  type ThemePreference,
  type ThemeState,
  WINDOW_BACKGROUND,
  WINDOW_BUTTONS
} from '../shared/theme'
import icon from '../../resources/icon.png?asset'
import { installLean, leanSetupStatus, runLean } from './lean'
import { setLeanPackageRoot } from './lean-packages'
import { exportProgressFile, importProgressFile } from './progress'
import { loadThemePreference, saveThemePreference } from './theme'

const RENDERER_DIR = join(import.meta.dirname, '../renderer')
// Set by `electron-vite dev` only.
const devUrl = app.isPackaged ? undefined : process.env.ELECTRON_RENDERER_URL

const SECURITY_HEADERS = {
  // style-src: CodeMirror injects its styles through a <style> element.
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; " +
    // data: shows the profile picture, which is saved with the progress.
    "img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  // Both are required for SharedArrayBuffer, which input() relies on.
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Embedder-Policy': 'require-corp'
}

protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } }
])

async function serveRendererFile(request: Request): Promise<Response> {
  const file = join(RENDERER_DIR, new URL(request.url).pathname)
  const relativePath = relative(RENDERER_DIR, file)
  if (!relativePath || relativePath.startsWith('..') || isAbsolute(relativePath)) {
    return new Response(null, { status: 400 })
  }
  const response = await net.fetch(pathToFileURL(file).href)
  const headers = new Headers(response.headers)
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) headers.set(name, value)
  return new Response(response.body, { status: response.status, headers })
}

let themePreference: ThemePreference = DEFAULT_THEME

function currentThemeState(): ThemeState {
  return {
    preference: themePreference,
    resolved: resolveTheme(themePreference, nativeTheme.shouldUseDarkColors)
  }
}

// Transparent, so the toolbar and the dimming behind dialogs show through. 52 is the height of `.toolbar`.
function windowButtons(): Electron.TitleBarOverlayOptions {
  return { color: '#00000000', symbolColor: WINDOW_BUTTONS[currentThemeState().resolved], height: 52 }
}

function syncWindowsTheme(): void {
  const state = currentThemeState()
  const background = WINDOW_BACKGROUND[state.resolved]
  for (const win of BrowserWindow.getAllWindows()) {
    win.setBackgroundColor(background)
    // macOS colors its own buttons and does not have this method.
    if (process.platform !== 'darwin') win.setTitleBarOverlay(windowButtons())
    win.webContents.send(THEME_CHANNELS.changed, state)
  }
}

function createWindow(): void {
  const resolved = currentThemeState().resolved
  const window = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 480,
    minHeight: 480,
    icon,
    backgroundColor: WINDOW_BACKGROUND[resolved],
    // The toolbar is the title bar. This also hides the menu bar, its shortcuts (zoom, full screen) keep working.
    titleBarStyle: 'hidden',
    titleBarOverlay: windowButtons(),
    webPreferences: {
      preload: join(import.meta.dirname, '../preload/index.cjs'),
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false
    }
  })
  void window.loadURL(devUrl ?? 'app://studylus/index.html')
}

app.on('web-contents-created', (_event, contents) => {
  contents.on('will-navigate', (event) => {
    // Reloading the current page stays possible, everything else is blocked.
    if (event.url !== contents.getURL()) event.preventDefault()
  })
  contents.setWindowOpenHandler(() => ({ action: 'deny' }))
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

void app.whenReady().then(() => {
  const userDataDir = app.getPath('userData')
  registerUpdates()
  ipcMain.handle('data:reset', async (event) => {
    const win = BrowserWindow.fromWebContents(event.sender)
    if (!win) return
    const { response } = await dialog.showMessageBox(win, {
      type: 'warning',
      message: 'Delete all local learning data?',
      detail: 'Your profile, picture, code, progress and settings will be permanently deleted. Export your progress first to keep a backup. Exported files and the Lean installation stay on this computer.',
      buttons: ['Cancel', 'Delete permanently'],
      defaultId: 0,
      cancelId: 0
    })
    if (response !== 1) return
    const url = win.webContents.getURL()
    // Stop timers and pending saves before clearing the app's dedicated storage.
    await win.loadURL('about:blank')
    try {
      await win.webContents.session.clearStorageData({ storages: ['indexdb', 'localstorage'] })
      saveThemePreference(userDataDir, DEFAULT_THEME)
      themePreference = DEFAULT_THEME
      nativeTheme.themeSource = DEFAULT_THEME
      syncWindowsTheme()
    } catch {
      dialog.showErrorBox('Studylus', 'Some data could not be deleted. Please try again.')
    } finally {
      await win.loadURL(url)
    }
  })
  themePreference = loadThemePreference(userDataDir)
  // Apply saved theme before creating the window so native frame and CSS media queries match at first paint.
  nativeTheme.themeSource = themePreference

  ipcMain.handle(THEME_CHANNELS.get, () => currentThemeState())
  ipcMain.handle(THEME_CHANNELS.set, (_event, value: unknown) => {
    if (!isThemePreference(value)) {
      throw new Error('Invalid theme preference')
    }
    themePreference = value
    nativeTheme.themeSource = value
    saveThemePreference(userDataDir, value)
    syncWindowsTheme()
    return currentThemeState()
  })
  nativeTheme.on('updated', () => syncWindowsTheme())

  ipcMain.handle(PROGRESS_CHANNELS.exportFile, (event, jsonText: unknown) =>
    exportProgressFile(BrowserWindow.fromWebContents(event.sender), jsonText)
  )
  ipcMain.handle(PROGRESS_CHANNELS.importFile, (event) =>
    importProgressFile(BrowserWindow.fromWebContents(event.sender))
  )

  setLeanPackageRoot(join(userDataDir, 'lean-packages'))
  const leanRuns = new Map<string, AbortController>()
  ipcMain.handle(LEAN_CHANNELS.run, async (_event, runId: unknown, code: unknown, timeoutMs: unknown, files?: unknown, name?: unknown) => {
    if (typeof runId !== 'string' || typeof code !== 'string' || typeof timeoutMs !== 'number') {
      throw new Error('Invalid Lean run')
    }
    const controller = new AbortController()
    leanRuns.set(runId, controller)
    try {
      return await runLean(code, timeoutMs, controller.signal, files, name)
    } finally {
      leanRuns.delete(runId)
    }
  })
  ipcMain.handle(LEAN_CHANNELS.stop, (_event, runId: unknown) => {
    if (typeof runId === 'string') leanRuns.get(runId)?.abort()
  })
  ipcMain.handle(LEAN_CHANNELS.status, () => leanSetupStatus())
  let leanInstall: AbortController | undefined
  ipcMain.handle(LEAN_CHANNELS.install, async (event) => {
    if (leanInstall) return { ok: false, error: 'An installation is already running.' }
    leanInstall = new AbortController()
    try {
      const sender = event.sender
      return await installLean((text) => {
        if (!sender.isDestroyed()) sender.send(LEAN_CHANNELS.installLog, text)
      }, leanInstall.signal)
    } finally {
      leanInstall = undefined
    }
  })
  ipcMain.handle(LEAN_CHANNELS.cancelInstall, () => leanInstall?.abort())
  // No Lean or installer process may outlive the app.
  app.on('before-quit', () => {
    for (const run of leanRuns.values()) run.abort()
    leanInstall?.abort()
  })

  session.defaultSession.setPermissionCheckHandler(() => false)
  session.defaultSession.setPermissionRequestHandler((_contents, _permission, callback) => callback(false))
  protocol.handle('app', serveRendererFile)
  createWindow()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})
