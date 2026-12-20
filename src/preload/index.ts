import { contextBridge, ipcRenderer, type IpcRendererEvent } from 'electron'
import { LEAN_CHANNELS, type LeanFiles, type LeanInstallResult, type LeanResult, type LeanSetupStatus } from '../shared/lean'
import { PROGRESS_CHANNELS, type ProgressExportResult, type ProgressImportResult } from '../shared/progress'
import { THEME_CHANNELS, type ThemePreference, type ThemeState } from '../shared/theme'

contextBridge.exposeInMainWorld('studylusTheme', {
  get: (): Promise<ThemeState> => ipcRenderer.invoke(THEME_CHANNELS.get),
  set: (preference: ThemePreference): Promise<ThemeState> => ipcRenderer.invoke(THEME_CHANNELS.set, preference),
  onChange: (listener: (state: ThemeState) => void): (() => void) => {
    const handler = (_event: IpcRendererEvent, state: ThemeState) => listener(state)
    ipcRenderer.on(THEME_CHANNELS.changed, handler)
    return () => {
      ipcRenderer.off(THEME_CHANNELS.changed, handler)
    }
  }
})

contextBridge.exposeInMainWorld('studylusProgress', {
  exportFile: (jsonText: string): Promise<ProgressExportResult> =>
    ipcRenderer.invoke(PROGRESS_CHANNELS.exportFile, jsonText),
  importFile: (): Promise<ProgressImportResult> => ipcRenderer.invoke(PROGRESS_CHANNELS.importFile)
})

contextBridge.exposeInMainWorld('studylusLean', {
  run: (runId: string, code: string, timeoutMs: number, files?: LeanFiles, name?: string): Promise<LeanResult> =>
    ipcRenderer.invoke(LEAN_CHANNELS.run, runId, code, timeoutMs, files, name),
  stop: (runId: string): Promise<void> => ipcRenderer.invoke(LEAN_CHANNELS.stop, runId),
  status: (): Promise<LeanSetupStatus> => ipcRenderer.invoke(LEAN_CHANNELS.status),
  install: (onLog: (text: string) => void): Promise<LeanInstallResult> => {
    const handler = (_event: IpcRendererEvent, text: string) => onLog(text)
    ipcRenderer.on(LEAN_CHANNELS.installLog, handler)
    return ipcRenderer.invoke(LEAN_CHANNELS.install).finally(() => ipcRenderer.off(LEAN_CHANNELS.installLog, handler))
  },
  cancelInstall: (): Promise<void> => ipcRenderer.invoke(LEAN_CHANNELS.cancelInstall)
})

const maintenance: Window['maintenance'] = {
  check: () => ipcRenderer.invoke('updates:check'),
  install: () => ipcRenderer.send('updates:install'),
  reset: () => ipcRenderer.invoke('data:reset'),
  subscribe(listener) {
    const handler = (_event: IpcRendererEvent, state: import('../shared/updates').UpdateState) => listener(state)
    ipcRenderer.on('updates:state', handler)
    return () => ipcRenderer.off('updates:state', handler)
  }
}
contextBridge.exposeInMainWorld('maintenance', maintenance)
