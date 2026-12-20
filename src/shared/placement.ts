export type KnowsLanguageLevel = 'no' | 'some' | 'well'

export interface PlacementIntake {
  hasProgrammed: boolean
  knowsLanguage: KnowsLanguageLevel
}

export interface PlacementTaskBase {
  id: string
  difficulty: number
  topicFolder: string
  languageVersion?: string
  pythonVersion?: string
  status: 'draft' | 'reviewed'
  sources: string[]
  i18n: Record<string, { title: string; prompt: string }>
}

export interface PlacementPredictTask extends PlacementTaskBase {
  kind: 'predict'
  code: string
  expectedOutput: string
}

export interface PlacementWriteTask extends PlacementTaskBase {
  kind: 'write'
  starterCode: string
  solutionCode: string
  testsCode: string
}

export type PlacementTask = PlacementPredictTask | PlacementWriteTask

export interface PlacementPack {
  area: string
  language: string
  tasks: PlacementTask[]
}

export type PlacementReasonKey =
  | 'beginner'
  | 'switcherStart'
  | 'switcherMid'
  | 'switcherAdvanced'
  | 'readyIntermediate'
  | 'readyKeepLearning'

export interface PlacementRecommendation {
  areaId: string
  pathId: string
  topicFolder: string
  reasonKey: PlacementReasonKey
}

export interface PlacementResult {
  areaId: string
  pathId: string
  topicFolder: string
  score: number
  answered: number
  total: number
  skipped: boolean
  stoppedEarly: boolean
  completedAt: string
}

export const MAX_PLACEMENT_ERRORS = 3

/**
 * Recommends a starting learning path and topic based on the intake answers and quiz score.
 */
export function recommendPlacement(
  intake: PlacementIntake,
  score: number,
  areaId = 'python'
): PlacementRecommendation {
  if (!intake.hasProgrammed) {
    return {
      areaId: 'python',
      pathId: 'complete-beginner',
      topicFolder: 'variables',
      reasonKey: 'beginner'
    }
  }
  if (score <= 2) {
    return {
      areaId,
      pathId: 'learn-syntax',
      topicFolder: 'syntax-basics',
      reasonKey: 'switcherStart'
    }
  }
  if (score <= 4) {
    return {
      areaId,
      pathId: 'learn-syntax',
      topicFolder: 'syntax-control-flow',
      reasonKey: 'switcherMid'
    }
  }
  if (score <= 6) {
    return {
      areaId,
      pathId: 'learn-syntax',
      topicFolder: 'syntax-functions',
      reasonKey: 'switcherMid'
    }
  }
  if (score <= 8) {
    return {
      areaId,
      pathId: 'learn-syntax',
      topicFolder: 'syntax-collections',
      reasonKey: 'switcherAdvanced'
    }
  }
  if (areaId === 'python') {
    return {
      areaId: 'intermediate',
      pathId: 'intermediate',
      topicFolder: 'recursion',
      reasonKey: 'readyIntermediate'
    }
  }
  return {
    areaId,
    pathId: 'keep-learning',
    topicFolder: areaId === 'javascript' ? 'kl-arrays-iterables' : 'syntax-pitfalls',
    reasonKey: 'readyKeepLearning'
  }
}
