import type { PuzzleCategory, PuzzleDifficulty } from '../exercise'
import type { CoachMark } from '../coach'
import type { PlacementReasonKey } from '../placement'
import type { LevelId, Rank } from '../ranks'
import type { SuggestionKind } from '../recommendations'

export const SUPPORTED_LOCALES = ['en'] as const
export type Locale = (typeof SUPPORTED_LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'en'

export interface EmptyOutputMessage {
  before: string
  code?: string
  after: string
  action?: string
  tail?: string
}

export interface Messages {
  appTitle: string
  breadcrumbAreaLabel: string
  modes: {
    groupLabel: string
    learn: string
    exam: string
  }
  theme: {
    groupLabel: string
    system: string
    light: string
    dark: string
  }
  actions: {
    backToPath: string
    back: string
    returnTo(title: string): string
    check: string
    run: string
    runTooltip: string
    stop: string
    reset: string
    submit: string
    newAttempt: string
    sendInput: string
    previous: string
    next: string
    nextTopic: string
    finishPath: string
    startReview: string
    practiceAgain: string
  }
  nav: {
    homeLabel: string
    home: string
    library: string
    review(count: number): string
    settings: string
    cardsLabel: string
    placementLabel: string
  }
  home: {
    regionLabel: string
    title: string
    continue: string
    start: string
    codeLabel: string
    step(topicTitle: string, current: number, total: number): string
    cards(due: number, total: number): string
    languageLabel(title: string): string
    librarySummary: string
    pathProgress(done: number, total: number): string
    weekTitle(days: number, goal: number): string
    weekNote(left: number): string
    weekdays: readonly string[]
    weekTime(minutes: number): string
    weekTimeLabel: string
    dayTime(minutes: number): string
    nameLabel: string
    changePicture: string
    ranksLabel: string
    statsLabel: string
    statSolved: string
    statCards: string
    statPuzzles: string
    lastSolved: string
    firstSolved: string
    weekdaysLong: readonly string[]
    dayLabel(day: string, minutes: number, counted: boolean): string
  }
  library: {
    backHome: string
    computerScience: string
    languagesAndMaths: string
    beginnerNote: string
    intermediateNote: string
    advancedNote: string
    topicCount(count: number): string
    planned: string
    plannedTopics: Record<'memory' | 'threads' | 'network', string>
  }
  ranks: {
    label(rank: Rank): string
    title: string
    intro: string
    slipNote: string
    rules: Record<Rank, string>
    levels: Record<LevelId, string>
    levelLabel(level: string): string
    xp(amount: number): string
    xpGained(amount: number): string
    bestKept: string
    levelUp: string
    xpToNext(amount: number, level: string): string
    close: string
  }
  complete: {
    title(topicTitle: string): string
    note: string
    codeLabel: string
    exercisesLabel: string
    continueWith(title: string): string
  }
  settings: {
    title: string
    appearance: string
    languages: string
    builtIn: string
    optionalInstall: string
    ready: string
    checking: string
    unavailable: string
    install: string
    progress: string
    removePicture: string
    introduction: string
    sound: string
    soundOn: string
    soundOff: string
    volume: string
  }
  picture: {
    title: string
    own: string
    choose: string
    background: string
    backgroundNote: string
    avatars: Record<
      'editor' | 'cat' | 'fox' | 'panda' | 'bunny' | 'owl' | 'frog' | 'penguin' | 'octopus' | 'robot' | 'ghost',
      string
    >
    colors: Record<
      'blue' | 'teal' | 'green' | 'yellow' | 'orange' | 'red' | 'pink' | 'purple' | 'light' | 'dark',
      string
    >
  }
  onboarding: {
    regionLabel: string
    startTitle: string
    levels: Record<'new' | 'switch' | 'refresh', { title: string; note: string }>
    languageLabel: string
    languages: Record<'python' | 'javascript' | 'lean' | 'maths', string>
    newNote: string
    setupTitle: string
    phasesTitle: string
    phaseNotes: readonly string[]
    next: string
    back: string
    skip: string
    startFirst: string
    startCheck: string
  }
  areaView: {
    regionLabel: string
    pathsHeading: string
    advancedHeading: string
    plannedHeading: string
    plannedTopics: Record<'memory' | 'threads' | 'network', string>
    practiceHeading: string
    startPlacement: string
    retakePlacement: string
    placementPrevious(pathTitle: string, topicTitle: string): string
    cardsSummary(total: number, due: number): string
    intermediateBridgeTitle: string
    intermediateBridgeSummary: string
  }
  status: {
    idle: string
    loadingPackages: string
    running: string
    testing: string
    recording: string
    input: string
  }
  phases: readonly [string, string, string, string]
  path: {
    regionLabel: string
    title: string
    subtitle(areaName: string, version: string): string
    titles: Record<string, string>
    subtitles: Record<string, (areaName: string, version: string) => string>
    learnSyntaxNote: string
    openCardsLink: string
    intermediateBridgeTitle: string
    intermediateBridgeBody: string
    languageGroupLabel: string
    startLearning: string
    continueLearning: string
    allDone: string
    reviewPath: string
    progressSummary(
      mastered: number,
      understood: number,
      totalTopics: number,
      doneSteps: number,
      totalSteps: number
    ): string
    status: {
      notStarted: string
      inProgress: string
      understood: string
      mastered: string
    }
    stepsDone(done: number, total: number): string
    proveState(done: number, understood: boolean): string
    markTopicUnderstood: string
    reopenTopic: string
    exportProgress: string
    importProgress: string
    exportedNotice: string
    importedNotice: string
    importTooLargeNotice: string
    importInvalidNotice: string
  }
  help: {
    feelingStuckFullExplanation: string
    openConceptLesson: string
    conceptBadge: string
  }
  topicMap: {
    recommendedFirstLabel: string
    packageOnDemandTitle: string
    reviewNow: string
    reviewDueBadge: string
    nextReviewIn(days: number): string
    dueNow: string
  }
  suggestions: {
    heading: string
    kinds: Record<SuggestionKind, string>
    dueCardsTitle(count: number): string
    dueReviewTitle(topicTitle: string): string
    continueStep(topicTitle: string, itemTitle: string): string
    openCards: string
    continueButton: string
  }
  topicReview: {
    examBadgeOpen: string
    areaCardSummary(count: number): string
    startDueReview: string
    pathDueBanner(count: number): string
    masteredScheduleNote(days: number): string
  }
  puzzles: {
    title: string
    subtitle(total: number): string
    solved(done: number, total: number): string
    allSolved: string
    solvedTag: string
    start: string
    next: string
    back: string
    filterLabel: string
    all: string
    findBug: string
    showAll: string
    allLevels: string
    difficulties: Record<PuzzleDifficulty, string>
    categories: Record<PuzzleCategory, string>
  }
  mockExam: {
    title: string
    summary(tasks: number, minutes: number): string
    lastResult(points: number, maxPoints: number): string
    running: string
    intro(tasks: number, minutes: number): string
    rules: string
    timerSetting: string
    timerOn(minutes: number): string
    timerOff: string
    howHeading: string
    historyHeading: string
    historyItem(points: number, maxPoints: number, timed: boolean): string
    timerNote: string
    xpNote(maxXp: number): string
    start: string
    tasksLabel: string
    taskTab(index: number): string
    timeLeft(clock: string): string
    timeUsed(clock: string): string
    submit: string
    confirmTitle: string
    confirmText: string
    keepWorking: string
    grading(done: number, total: number): string
    points(points: number, maxPoints: number): string
    timeUp: string
    rankNote(timed: boolean): string
    newExam: string
    tileMinutes(minutes: number): string
    tileRunning: string
  }
  cards: {
    regionLabel: string
    title: string
    subtitle(total: number, due: number): string
    reviewDue: string
    reviewDeck(title: string): string
    practiceAll: string
    allCaughtUp: string
    modeSettingLabel: string
    modeExamNote: string
    modeLearnNote: string
    ratingSolid: string
    ratingWorksBut: string
    ratingAgain: string
    nextReviewMinutes(minutes: number): string
    nextReviewDays(days: number): string
    learnIntervalNote: string
    yourCodeHeading: string
    tryAgain: string
    nextCard: string
    backToDecks: string
    sessionCounter(current: number, total: number): string
    restrictionNotice: string
    statusNew: string
    statusDue: string
    statusNextDays(days: number): string
  }
  placement: {
    regionLabel: string
    title: string
    subtitle: string
    qProgrammed: string
    qKnowsLanguage(languageName: string): string
    yes: string
    no: string
    knowsNo: string
    knowsSome: string
    knowsWell: string
    startCheck: string
    skipToManual: string
    stepCounter(current: number, total: number): string
    mistakesCounter(mistakes: number, max: number): string
    checkAnswer: string
    nextTask: string
    finishCheck: string
    correctLabel: string
    incorrectLabel: string
    resultHeading: string
    scoreSummary(score: number, answered: number): string
    stoppedEarlyNote: string
    skippedBeginnerNote: string
    skippedManualNote: string
    recommendedPathLabel: string
    startingTopicLabel: string
    applyAndStart: string
    retake: string
    reasons: Record<PlacementReasonKey, (languageName: string) => string>
  }
  setup: {
    title: (name: string) => string
    intro: (name: string) => string
    install: (name: string) => string
    later: string
    installing: string
    cancel: string
    failed: string
    manualIntro: string
    copy: string
    copied: string
    checkAgain: string
    stillMissing: string
    ready: (name: string) => string
    start: string
    logLabel: string
  }
  lesson: {
    exploreSteps: string
    tryCode: string
    backToReading: string
    nextStep: string
    restartSteps: string
    skipToPredict: string
    editedPrompt: string
    tryItYourself: string
    keyTerm: string
    simplifiedLabel: string
    sourceLabel: string
    understoodBadge: string
    markAndContinue: string
    nextLesson: string
    skipLesson: string
    continueToPredict: string
    editedCodeNotice: string
    codeRegionLabel: string
    outputRegionLabel: string
    hideOutput: string
  }
  predict: {
    readOnlyPill: string
    yourPredictionLabel: string
    placeholder: string
    checkButton: string
    correctHeading: string
    incorrectHeading: string
    tryAgain: string
    actualOutputLabel: string
    lockedNotice: string
    continueButton: string
  }
  task: {
    regionLabel: string
    showLarge: string
    showSmall: string
    goToCode: string
    phasesLabel: string
    examplesLabel: string
    inputsLabel: string
    inputExampleLabel: string
    fixBadge: string
    sampleSolutionLabel: string
    exerciseNavLabel: string
    previousExercise: string
    nextExercise: string
    exerciseCount(current: number, total: number): string
    completedMark: string
    examBadgeOpen: string
    examBadgeChecking: string
    examBadgePassed: string
    examBadgeFailed: string
    examNoteOpen: string
    examNoteSubmitted: string
    codeLocked: string
  }
  bottom: {
    tabsLabel: string
    testsTab: string
    stepsTab: string
    outputTab: string
    graphTab: string
    examLockedNotice: string
    outputRegionLabel: string
    inputLabel: string
    testsRegionLabel: string
    testsEmptyBefore: string
    testsEmptyAction: string
    testsEmptyAfter: string
    testsRunning: string
    testsFailedHeader: string
    testsSummary(passed: number, total: number): string
    passedTag: string
    failedTag: string
    yourResultLabel: string
    expectedLabel: string
    noOutputLearn(printSnippet?: string): EmptyOutputMessage
    noOutputProgram(printCall: string): string
    noOutputExamBefore: string
    noOutputExamTab: string
    noOutputExamAfter: string
    plotLabel(number: number): string
    stoppedMarker: string
    testStoppedError: string
  }
  coach: {
    title: string
    marks: Record<CoachMark, string>
    empty: string
    reviewing: string
    outdated: string
    nothingToAdd: string
    unknownCause: string
    unknownCauseWithTest: string
    line(line: number): string
    lineInFile(line: number, file: string): string
    showHint(next: number, total: number): string
  }
  steps: {
    targetLabel: string
    wholeProgram: string
    show: string
    back: string
    next: string
    sliderLabel: string
    position(step: number, total: number): string
    empty: string
    recording: string
    failed: string
    unavailable: string
    nothing: string
    truncated: string
    lineNext(line: number): string
    lineReads: string
    returns(name: string, value: string): string
    programEnd: string
    diagramLabel: string
    treeLabel(tree: string): string
    graphLabel(graph: string): string
    graphWaitingCalls: string
    mainProgram: string
    noVariables: string
    emptyObject: string
    more(count: number): string
    callStackHeading(depth: number): string
    frameActive: string
    frameWaiting(line: number): string
    frameReturning(value: string): string
  }
  graph: {
    addNode: string
    removeNode: string
    clear: string
    oneWay: string
    start: string
    goal: string
    edit: string
    hint: string
    selectedHint(node: string): string
    nodeLabel(node: string): string
    codeLabel: string
  }
  editor: {
    ariaLabel: string
  }
  files: {
    tabsLabel: string
    readOnly: string
    remarks(count: number): string
  }
  contentUpdate: {
    lessonUpdatedBadge(version: number): string
    itemUpdatedBadge(version: number): string
    lessonUpdatedBody: string
    itemUpdatedBody: string
    markSeen: string
    updatedTag: string
    topicsUpdated(count: number): string
    versionLabel(version: number): string
  }
}
