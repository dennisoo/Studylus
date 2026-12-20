import type { Lesson, LessonMeta } from '../shared/topic'
import { filesByLocale, ITEM_FOLDERS, parseContentVersion, requireCodeFile, requireFile } from './files'

export const LESSONS: readonly Lesson[] = Array.from(ITEM_FOLDERS.entries())
  .filter(([, files]) => 'lesson.json' in files)
  .map(([dir, files]) => {
    const meta = JSON.parse(requireFile(dir, files, 'lesson.json')) as LessonMeta
    if (!meta.i18n?.en) {
      throw new Error(`Lesson ${dir} is missing i18n.en in lesson.json`)
    }
    const markdownByLocale = filesByLocale(files, 'content', 'md')
    if (markdownByLocale.en === undefined) {
      throw new Error(`Lesson ${dir} is missing content.en.md`)
    }
    return {
      ...meta,
      contentVersion: parseContentVersion(dir, meta.contentVersion),
      markdownByLocale,
      demoCode: requireCodeFile(dir, files, 'demo')
    }
  })
  .sort((a, b) => a.id.localeCompare(b.id))
