import type { LeanFiles, LeanInstallResult, LeanResult, LeanSetupStatus } from '../../shared/lean'
import type { ProgressExportResult, ProgressImportResult } from '../../shared/progress'
import type { ThemePreference, ThemeState } from '../../shared/theme'

export interface StudylusThemeBridge {
  get(): Promise<ThemeState>
  set(preference: ThemePreference): Promise<ThemeState>
  onChange(listener: (state: ThemeState) => void): () => void
}

export interface StudylusProgressBridge {
  exportFile(jsonText: string): Promise<ProgressExportResult>
  importFile(): Promise<ProgressImportResult>
}

export interface StudylusLeanBridge {
  /** files: the other files of the exercise; name: which file `code` is (default Main.lean). */
  run(runId: string, code: string, timeoutMs: number, files?: LeanFiles, name?: string): Promise<LeanResult>
  stop(runId: string): Promise<void>
  status(): Promise<LeanSetupStatus>
  install(onLog: (text: string) => void): Promise<LeanInstallResult>
  cancelInstall(): Promise<void>
}

declare global {
  interface Window {
    studylusTheme?: StudylusThemeBridge
    studylusProgress?: StudylusProgressBridge
    studylusLean?: StudylusLeanBridge
  }
}
