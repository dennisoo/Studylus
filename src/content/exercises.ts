import type { CoachFinding, CoachText } from '../shared/coach'
import { type Exercise, type ExerciseMeta, PUZZLE_CATEGORIES, PUZZLE_DIFFICULTIES, type PuzzleFilter } from '../shared/exercise'
import { filesByLocale, ITEM_FOLDERS, parseContentVersion, readExtraFiles, requireCodeFile, requireFile } from './files'

export interface AreaTopicPillarMeta {
  id: string
  i18n: Record<string, { title: string; summary: string }>
}

export interface AreaCardDeckMeta {
  id: string
  i18n: Record<string, { title: string; summary: string }>
}

export interface AreaMeta {
  id: string
  language: string
  /** concepts: each learning path of the area holds the same topics in another language. */
  kind?: 'language' | 'concepts'
  /** The section of the home page. Without it the area belongs to Computer Science. */
  section?: 'maths'
  order?: number
  names: Record<string, string>
  i18n?: Record<string, { summary?: string }>
  /** Topic folders in the order of each learning path. A full topic id refers to a topic of another area. */
  paths: Record<string, string[]>
  topicPillars?: AreaTopicPillarMeta[]
  cardDecks?: AreaCardDeckMeta[]
  /** Topic folders the mock exam leaves out, such as a bonus chapter. */
  mockExamSkip?: string[]
}

const rawAreaFiles = import.meta.glob('../../content/*/area.json', {
  eager: true,
  query: '?raw',
  import: 'default'
}) as Record<string, string>

export const AREAS: readonly AreaMeta[] = Object.values(rawAreaFiles)
  .map((content) => {
    const area = JSON.parse(content) as AreaMeta
    return { ...area, paths: area.paths ?? {} }
  })
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.id.localeCompare(b.id))

export function getArea(areaId: string): AreaMeta | undefined {
  return AREAS.find((candidate) => candidate.id === areaId)
}

export function resolveAreaName(areaId: string, locale: string): string {
  const area = AREAS.find((candidate) => candidate.id === areaId)
  if (!area) return areaId
  return area.names[locale] ?? area.names.en ?? areaId
}

const rawCoachFiles = import.meta.glob('../../content/*/coach.*.json', {
  eager: true,
  query: '?raw',
  import: 'default'
}) as Record<string, string>

const coachTexts = new Map<string, Record<string, CoachText>>()
for (const [path, content] of Object.entries(rawCoachFiles)) {
  const [, language, locale] = /([^/]+)\/coach\.([^.]+)\.json$/.exec(path)!
  coachTexts.set(`${language}/${locale}`, JSON.parse(content))
}

export function resolveCoachText(exercise: Exercise, finding: CoachFinding, locale: string): CoachText {
  const note = finding.mistake === undefined ? undefined : exercise.commonMistakes[finding.mistake]?.note
  const text =
    note?.i18n[locale] ??
    note?.i18n.en ??
    coachTexts.get(`${exercise.language}/${locale}`)?.[finding.rule] ??
    coachTexts.get(`${exercise.language}/en`)?.[finding.rule]
  if (!text) throw new Error(`Missing explanation for coach rule ${finding.rule}`)
  const fill = (part: string) => part.replaceAll('{detail}', () => finding.detail ?? '')
  return { ...text, what: fill(text.what), why: fill(text.why), hints: text.hints.map(fill) }
}

export const EXERCISES: readonly Exercise[] = Array.from(ITEM_FOLDERS.entries())
  .filter(([, files]) => 'exercise.json' in files)
  .map(([dir, files]) => {
    const meta = JSON.parse(requireFile(dir, files, 'exercise.json')) as ExerciseMeta
    if (!meta.i18n?.en) {
      throw new Error(`Exercise ${dir} is missing i18n.en in exercise.json`)
    }
    const taskMarkdownByLocale = filesByLocale(files, 'task', 'md')
    if (taskMarkdownByLocale.en === undefined) {
      throw new Error(`Exercise ${dir} is missing task.en.md`)
    }
    const extra = readExtraFiles(dir)
    if (meta.kind === 'card' && extra.extraFiles.length > 0) {
      throw new Error(`Card ${dir} must have a single file`)
    }
    if (
      meta.kind === 'puzzle' &&
      !(PUZZLE_DIFFICULTIES.includes(meta.difficulty!) && PUZZLE_CATEGORIES.includes(meta.category!) && meta.mode === 'learn')
    ) {
      throw new Error(`Puzzle ${dir} needs a difficulty, a category and mode "learn"`)
    }
    return {
      ...meta,
      contentVersion: parseContentVersion(dir, meta.contentVersion),
      form: meta.form ?? 'function',
      task: meta.task ?? 'write',
      taskMarkdownByLocale,
      starterCode: requireCodeFile(dir, files, 'starter'),
      solutionCode: requireCodeFile(dir, files, 'solution'),
      testsCode: requireCodeFile(dir, files, 'tests'),
      ...extra
    }
  })
  .sort((a, b) => a.id.localeCompare(b.id))

export const CARDS: readonly Exercise[] = EXERCISES.filter((exercise) => exercise.kind === 'card')

export function getAreaCards(areaId: string): Exercise[] {
  return CARDS.filter((card) => card.area === areaId)
}

export function getDeckCards(areaId: string, deckId: string): Exercise[] {
  return CARDS.filter((card) => card.area === areaId && card.deck === deckId)
}

/** By title: puzzles have no order of their own. */
const PUZZLES: readonly Exercise[] = EXERCISES.filter((exercise) => exercise.kind === 'puzzle').sort((a, b) =>
  a.i18n.en!.title.localeCompare(b.i18n.en!.title)
)

export function getAreaPuzzles(areaId: string, { category, difficulty }: PuzzleFilter = {}): Exercise[] {
  return PUZZLES.filter(
    (puzzle) =>
      puzzle.area === areaId &&
      (!category || puzzle.category === category) &&
      (!difficulty || puzzle.difficulty === difficulty)
  )
}
