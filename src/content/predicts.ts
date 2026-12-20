import type { PredictMeta, PredictTask } from '../shared/topic'
import { filesByLocale, ITEM_FOLDERS, parseContentVersion, requireCodeFile, requireFile } from './files'

export const PREDICTS: readonly PredictTask[] = Array.from(ITEM_FOLDERS.entries())
  .filter(([, files]) => 'predict.json' in files)
  .map(([dir, files]) => {
    const meta = JSON.parse(requireFile(dir, files, 'predict.json')) as PredictMeta
    if (!meta.i18n?.en) {
      throw new Error(`Predict ${dir} is missing i18n.en in predict.json`)
    }
    if (typeof meta.expectedOutput !== 'string') {
      throw new Error(`Predict ${dir} is missing expectedOutput in predict.json`)
    }
    const promptMarkdownByLocale = filesByLocale(files, 'prompt', 'md')
    if (promptMarkdownByLocale.en === undefined) {
      throw new Error(`Predict ${dir} is missing prompt.en.md`)
    }
    return {
      ...meta,
      contentVersion: parseContentVersion(dir, meta.contentVersion),
      promptMarkdownByLocale,
      code: requireCodeFile(dir, files, 'code')
    }
  })
  .sort((a, b) => a.id.localeCompare(b.id))
