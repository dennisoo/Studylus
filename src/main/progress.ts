import { readFileSync, statSync, writeFileSync } from 'node:fs'
import { type BrowserWindow, dialog } from 'electron'
import {
  MAX_PROGRESS_BYTES,
  parseProgressImport,
  type ProgressExportResult,
  type ProgressImportResult
} from '../shared/progress'

export async function exportProgressFile(
  win: BrowserWindow | null,
  jsonText: unknown
): Promise<ProgressExportResult> {
  if (typeof jsonText !== 'string' || Buffer.byteLength(jsonText, 'utf8') > MAX_PROGRESS_BYTES) {
    throw new Error('Invalid progress payload size')
  }
  // Ensure only valid Studylus progress data is written to disk.
  parseProgressImport(jsonText)

  const options = {
    defaultPath: 'studylus-progress.json',
    filters: [{ name: 'JSON', extensions: ['json'] }]
  }
  const { canceled, filePath } = win
    ? await dialog.showSaveDialog(win, options)
    : await dialog.showSaveDialog(options)
  if (canceled || !filePath) {
    return { status: 'canceled' }
  }
  writeFileSync(filePath, jsonText, 'utf8')
  return { status: 'saved' }
}

export async function importProgressFile(win: BrowserWindow | null): Promise<ProgressImportResult> {
  const options = {
    properties: ['openFile' as const],
    filters: [{ name: 'JSON', extensions: ['json'] }]
  }
  const { canceled, filePaths } = win
    ? await dialog.showOpenDialog(win, options)
    : await dialog.showOpenDialog(options)
  if (canceled || filePaths.length === 0) {
    return { status: 'canceled' }
  }
  const filePath = filePaths[0]!
  if (statSync(filePath).size > MAX_PROGRESS_BYTES) {
    return { status: 'too-large' }
  }
  return { status: 'loaded', content: readFileSync(filePath, 'utf8') }
}
