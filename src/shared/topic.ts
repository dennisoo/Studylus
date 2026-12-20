import type { Exercise } from './exercise'

export type TopicPhase = 'understand' | 'predict' | 'write' | 'prove'

export const TOPIC_PHASES: readonly TopicPhase[] = ['understand', 'predict', 'write', 'prove']

export const DEFAULT_CONTENT_VERSION = 1

export function getContentVersion(item: { contentVersion?: number }): number {
  return item.contentVersion ?? DEFAULT_CONTENT_VERSION
}

export interface HelpLinkRef {
  itemId: string
  kind: 'beginner' | 'concept'
}

export interface LessonLocalizedText {
  title: string
  term: string
  termSummary: string
  tryPrompt: string
  stepNotes: Record<string, string>
  simplified?: string
  updatedNote?: string
}

export interface LessonMeta {
  id: string
  area: string
  language: string
  paths: string[]
  concept?: boolean
  helpLink?: HelpLinkRef
  packages?: string[]
  contentVersion?: number
  languageVersion?: string
  pythonVersion?: string
  status: 'draft' | 'reviewed'
  sources: string[]
  i18n: Record<string, LessonLocalizedText>
}

export interface Lesson extends LessonMeta {
  markdownByLocale: Record<string, string>
  demoCode: string
}

export interface PredictLocalizedText {
  title: string
  explanation: string
  updatedNote?: string
}

export interface PredictMeta {
  id: string
  area: string
  language: string
  paths: string[]
  helpLink?: HelpLinkRef
  packages?: string[]
  contentVersion?: number
  languageVersion?: string
  pythonVersion?: string
  status: 'draft' | 'reviewed'
  sources: string[]
  expectedOutput: string
  i18n: Record<string, PredictLocalizedText>
}

export interface PredictTask extends PredictMeta {
  promptMarkdownByLocale: Record<string, string>
  code: string
}

export interface TopicLocalizedText {
  title: string
  summary: string
}

export interface TopicMeta {
  id: string
  area: string
  language: string
  paths: string[]
  pillar?: string
  packages?: string[]
  prerequisites?: string[]
  helpLink?: HelpLinkRef
  i18n: Record<string, TopicLocalizedText>
  understand: string[]
  predict: string[]
  write: string[]
  prove: string[]
}

export interface Topic {
  id: string
  folder: string
  area: string
  language: string
  paths: string[]
  pillar?: string
  packages?: string[]
  prerequisites?: string[]
  helpLink?: HelpLinkRef
  i18n: Record<string, TopicLocalizedText>
  understand: Lesson[]
  predict: PredictTask[]
  write: Exercise[]
  prove: Exercise[]
}

export function resolveItemPackages(
  topic: Pick<Topic, 'packages'> | undefined,
  item: { packages?: readonly string[] } | undefined
): string[] {
  const combined = [...(topic?.packages ?? []), ...(item?.packages ?? [])]
  return [...new Set(combined.map((pkg) => pkg.trim()).filter((pkg) => pkg.length > 0))]
}

export function resolveLanguageVersion(
  item?: { languageVersion?: string; pythonVersion?: string }
): string {
  return item?.languageVersion ?? item?.pythonVersion ?? ''
}

export interface TopicItemRef {
  topicId: string
  phase: TopicPhase
  itemId: string
}

/** Matches `same_output` in Python tests: ignores trailing spaces on lines and trailing blank lines. */
export function sameOutputText(actual: string, expected: string): boolean {
  const normalize = (text: string): string[] => {
    const trimmed = text.trimEnd()
    if (trimmed === '') return []
    return trimmed.split(/\r\n|\n|\r/).map((line) => line.trimEnd())
  }
  const left = normalize(actual)
  const right = normalize(expected)
  return left.length === right.length && left.every((line, index) => line === right[index])
}

export function resolveTopicText(topic: Topic, locale: string): TopicLocalizedText {
  const localized = topic.i18n[locale] ?? topic.i18n.en
  if (!localized) {
    throw new Error(`Topic ${topic.id} is missing i18n text`)
  }
  return localized
}

export function resolveLessonText(
  lesson: Lesson,
  locale: string
): LessonLocalizedText & { markdown: string } {
  const localized = lesson.i18n[locale] ?? lesson.i18n.en
  if (!localized) {
    throw new Error(`Lesson ${lesson.id} is missing i18n text`)
  }
  const markdown = lesson.markdownByLocale[locale] ?? lesson.markdownByLocale.en
  if (markdown === undefined) {
    throw new Error(`Lesson ${lesson.id} is missing content markdown`)
  }
  return { ...localized, markdown }
}

export function resolvePredictText(
  predict: PredictTask,
  locale: string
): PredictLocalizedText & { promptMarkdown: string } {
  const localized = predict.i18n[locale] ?? predict.i18n.en
  if (!localized) {
    throw new Error(`Predict ${predict.id} is missing i18n text`)
  }
  const promptMarkdown = predict.promptMarkdownByLocale[locale] ?? predict.promptMarkdownByLocale.en
  if (promptMarkdown === undefined) {
    throw new Error(`Predict ${predict.id} is missing prompt markdown`)
  }
  return { ...localized, promptMarkdown }
}
