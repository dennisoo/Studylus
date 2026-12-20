import type { Messages } from './types'

export const en: Messages = {
  appTitle: 'Studylus',
  breadcrumbAreaLabel: 'Current view',
  modes: {
    groupLabel: 'Workspace mode',
    learn: 'Learn',
    exam: 'Exam'
  },
  theme: {
    groupLabel: 'Color theme',
    system: 'System',
    light: 'Light',
    dark: 'Dark'
  },
  actions: {
    backToPath: 'Path',
    back: 'Back',
    returnTo: (title) => `Back to ${title}`,
    check: 'Check',
    run: 'Run',
    runTooltip: 'Run code directly (shows printed output)',
    stop: 'Stop',
    reset: 'Reset',
    submit: 'Submit',
    newAttempt: 'New attempt',
    sendInput: 'Send',
    previous: 'Previous',
    next: 'Next',
    nextTopic: 'Next topic',
    finishPath: 'Back to path',
    startReview: 'Start review',
    practiceAgain: 'Practice again'
  },
  nav: {
    homeLabel: 'Studylus',
    home: 'Home',
    library: 'Library',
    review: (count) => `Review ${count}`,
    settings: 'Settings',
    cardsLabel: 'Flashcards',
    placementLabel: 'Placement'
  },
  home: {
    regionLabel: 'Home',
    title: 'Studylus',
    continue: 'Continue',
    start: 'Start',
    codeLabel: 'Your code',
    step: (topicTitle, current, total) => `${topicTitle}, step ${current} of ${total}`,
    cards: (due, total) => (due === 0 ? `${total} short drills` : `${due} due today`),
    languageLabel: (title) => `Language for ${title}`,
    librarySummary: 'All courses',
    pathProgress: (done, total) => `${done} of ${total}`,
    weekTitle: (days, goal) => `${days} of ${goal} ${goal === 1 ? 'day' : 'days'}`,
    weekNote: (left) =>
      left <= 0 ? 'Weekly goal reached' : left === 1 ? 'One more for your weekly goal' : `${left} more for your weekly goal`,
    weekdays: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    weekTime: (minutes) => (minutes < 60 ? `${minutes}m` : `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, '0')}m`),
    weekTimeLabel: 'Study time this week',
    dayTime: (minutes) => `${minutes} min`,
    nameLabel: 'Your name',
    changePicture: 'Change picture',
    ranksLabel: 'Your ranks',
    statsLabel: 'Your statistics',
    statSolved: 'Solved',
    statCards: 'Cards',
    statPuzzles: 'Puzzles',
    lastSolved: 'Last solved',
    firstSolved: 'Your first solved exercise shows up here',
    weekdaysLong: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    dayLabel: (day, minutes, counted) => `${day}: ${minutes} min, ${counted ? 'counted as a learning day' : 'no learning day'}`
  },
  library: {
    backHome: 'Home',
    computerScience: 'Computer Science',
    languagesAndMaths: 'Languages and maths',
    beginnerNote: 'Start from zero with Python',
    intermediateNote: 'Data structures and algorithms, in Python or JavaScript',
    advancedNote: 'Bigger subjects that build on everything before',
    topicCount: (count) => (count === 1 ? '1 topic' : `${count} topics`),
    planned: 'Planned',
    plannedTopics: { memory: 'Memory', threads: 'Threads', network: 'Networks' }
  },
  ranks: {
    label: (rank) => `Rank ${rank}`,
    title: 'Levels and ranks',
    intro: 'You earn XP when you pass an exercise you wrote yourself. Start it again for a better rank, your best one counts.',
    slipNote: 'A slip is a failed check, an opened hint or a coach remark that is more than a matter of taste.',
    rules: {
      SS: 'Prove, first submission, clean code',
      S: 'First check, no hints, clean code',
      A: 'One slip',
      B: 'Two slips',
      C: 'Three slips',
      D: 'Four slips or more',
      F: 'Not passed yet'
    },
    levels: { bit: 'Bit', byte: 'Byte', list: 'List', tree: 'Tree', graph: 'Graph', neuron: 'Neuron' },
    levelLabel: (level) => `Level: ${level}. Show levels and ranks`,
    xp: (amount) => `${amount.toLocaleString('en')} XP`,
    xpGained: (amount) => `+${amount} XP`,
    bestKept: 'Your best rank stays',
    levelUp: 'Level up!',
    xpToNext: (amount, level) => `${amount.toLocaleString('en')} XP to ${level}`,
    close: 'Close'
  },
  complete: {
    title: (topicTitle) => `${topicTitle} complete`,
    note: 'You proved it without any help.',
    codeLabel: 'The code you wrote',
    exercisesLabel: 'Your exercises',
    continueWith: (title) => `Continue with ${title}`
  },
  settings: {
    title: 'Settings',
    appearance: 'Appearance',
    languages: 'Languages',
    builtIn: 'Built into Studylus',
    optionalInstall: 'Optional. Downloads once, then works offline',
    ready: 'Ready',
    checking: 'Checking …',
    unavailable: 'Not available here',
    install: 'Install',
    progress: 'Progress',
    removePicture: 'Remove profile picture',
    introduction: 'Show the introduction again',
    sound: 'Sound',
    soundOn: 'Sound on',
    soundOff: 'Sound off',
    volume: 'Volume'
  },
  picture: {
    title: 'Profile picture',
    own: 'Your own picture',
    choose: 'Choose your own picture …',
    background: 'Background',
    backgroundNote: 'You also see it behind your own picture where that is transparent.',
    avatars: {
      editor: 'Editor',
      cat: 'Cat',
      fox: 'Fox',
      panda: 'Panda',
      bunny: 'Bunny',
      owl: 'Owl',
      frog: 'Frog',
      penguin: 'Penguin',
      octopus: 'Octopus',
      robot: 'Robot',
      ghost: 'Ghost'
    },
    colors: {
      blue: 'Blue',
      teal: 'Teal',
      green: 'Green',
      yellow: 'Yellow',
      orange: 'Orange',
      red: 'Red',
      pink: 'Pink',
      purple: 'Purple',
      light: 'Light gray',
      dark: 'Dark gray'
    }
  },
  onboarding: {
    regionLabel: 'Introduction',
    startTitle: 'Where do you want to start?',
    levels: {
      new: { title: 'I am new to coding', note: 'Start with variables, step by step' },
      switch: { title: 'I know another language', note: 'Go straight to the new syntax' },
      refresh: { title: 'I want to code without AI again', note: 'A short check finds your starting point' }
    },
    languageLabel: 'What do you want to learn?',
    languages: {
      python: 'Good first choice',
      javascript: 'The language of the web',
      lean: 'Functional programming',
      maths: 'The maths behind the code'
    },
    newNote: 'We start with Python. It reads almost like English, and everything you learn carries over to other languages.',
    setupTitle: 'Almost everything is ready.',
    phasesTitle: 'Every topic goes the same way.',
    phaseNotes: [
      'See how it works, step by step',
      'Say what the code will do before you run it',
      'Write it yourself, with a coach next to your code',
      'Once more without any help. That is when you know it'
    ],
    next: 'Next',
    back: 'Back',
    skip: 'Skip setup',
    startFirst: 'Start the first lesson',
    startCheck: 'Start the check'
  },
  areaView: {
    regionLabel: 'Language overview',
    pathsHeading: 'Learning paths',
    advancedHeading: 'Topics',
    plannedHeading: 'Planned for later',
    plannedTopics: {
      memory: 'Stack and heap, references, garbage collection, manual allocation and ownership',
      threads: 'Processes, threads, async/await, race conditions, locks and channels',
      network: 'Clients and servers, TCP/UDP, DNS, HTTP, REST/JSON APIs and sockets'
    },
    practiceHeading: 'Practice & placement',
    startPlacement: 'Start placement check',
    retakePlacement: 'Retake placement check',
    placementPrevious: (pathTitle, topicTitle) => `Last placement: ${pathTitle} (${topicTitle})`,
    cardsSummary: (total, due) => `${total} cards · ${due} due now`,
    intermediateBridgeTitle: 'Intermediate',
    intermediateBridgeSummary:
      'Ready after Basics or Learn Syntax: core computer-science concepts such as hash maps, explained once and practised in your language.'
  },
  status: {
    idle: 'Ready',
    loadingPackages: 'Loading packages …',
    running: 'Running …',
    testing: 'Checking …',
    recording: 'Recording steps …',
    input: 'Waiting for input'
  },
  phases: ['Understand', 'Predict', 'Write', 'Prove'],
  path: {
    regionLabel: 'Learning path',
    title: 'Complete Beginner',
    subtitle: (areaName, version) => `${areaName} ${version} · Step by step from first principles`,
    titles: {
      'complete-beginner': 'Complete Beginner',
      'learn-syntax': 'Learn Syntax',
      'keep-learning': 'Keep Learning',
      intermediate: 'Intermediate',
      advanced: 'Advanced',
      'machine-learning': 'Machine Learning',
      'maths-introduction': 'Introduction',
      'ml-maths': 'Maths for Machine Learning',
      'functional-programming': 'Functional Programming'
    },
    subtitles: {
      'complete-beginner': (areaName, version) =>
        `${areaName} ${version} · Step by step from first principles`,
      'learn-syntax': (areaName, version) =>
        `${areaName} ${version} · Concise syntax & pitfalls for programmers`,
      'keep-learning': (areaName, version) =>
        `${areaName} ${version} · Standard library & everyday tools in any order`,
      intermediate: (areaName, version) =>
        `${areaName} ${version} · Concepts, data structures & problem solving`,
      'machine-learning': (_areaName, version) =>
        `Python ${version} · Prepare data, train models & judge them honestly. Best after NumPy, pandas & Matplotlib in Keep Learning and Maths for Machine Learning`,
      'maths-introduction': (_areaName, version) =>
        `Python ${version} · Vectors, matrices and functions from the very start, as pictures and small functions`,
      'ml-maths': (_areaName, version) =>
        `Python ${version} · Averages and spread, distances and gradients. Best after the Introduction`,
      'functional-programming': (areaName, version) =>
        `${areaName} ${version} · Think in values and functions: data types, recursion and higher-order functions`
    },
    learnSyntaxNote:
      'Already know how to code? Read the concise overview, or jump straight to Prove — passing Prove immediately masters the topic.',
    openCardsLink: 'Practise with Flashcards',
    intermediateBridgeTitle: 'Up next: Intermediate',
    intermediateBridgeBody:
      'Once you know functions and lists, learn how core data structures and algorithms work and build them yourself.',
    languageGroupLabel: 'Language',
    startLearning: 'Start learning',
    continueLearning: 'Continue',
    allDone: 'All topics completed',
    reviewPath: 'No open topics left. Pick any topic or step below to revisit or test yourself.',
    progressSummary: (mastered, understood, totalTopics, doneSteps, totalSteps) =>
      understood > 0
        ? `${mastered} mastered, ${understood} marked understood (of ${totalTopics} topics)`
        : `${mastered} of ${totalTopics} topics mastered · ${doneSteps} of ${totalSteps} steps done`,
    status: {
      notStarted: 'Not started',
      inProgress: 'In progress',
      understood: 'Understood',
      mastered: 'Mastered'
    },
    stepsDone: (done, total) => `${done} of ${total} steps done`,
    proveState: (done, understood) => (done > 0 ? 'Passed' : understood ? 'Skipped' : 'Open'),
    markTopicUnderstood: 'Mark as understood',
    reopenTopic: 'Mark as open',
    exportProgress: 'Export progress',
    importProgress: 'Import progress',
    exportedNotice: 'Progress exported.',
    importedNotice: 'Progress imported.',
    importTooLargeNotice: 'Could not import progress file: file is too large.',
    importInvalidNotice: 'Could not import progress file.'
  },
  help: {
    feelingStuckFullExplanation: 'Feeling stuck? Take a look at the full explanation',
    openConceptLesson: 'Open general concept lesson',
    conceptBadge: 'General concept'
  },
  topicMap: {
    recommendedFirstLabel: 'Recommended first:',
    packageOnDemandTitle: 'Loaded offline on demand in the worker',
    reviewNow: 'Review now',
    reviewDueBadge: 'Review due',
    nextReviewIn: (days) => (days === 1 ? 'Next review in 1 day' : `Next review in ${days} days`),
    dueNow: 'Due now'
  },
  suggestions: {
    heading: 'Up next',
    kinds: {
      'continue-topic': 'Continue topic',
      'due-review': 'Due review',
      'next-topic': 'Next topic',
      'practice-refresh': 'Refresh',
      'due-cards': 'Flashcards due'
    },
    dueCardsTitle: (count) =>
      count === 1 ? '1 flashcard due for review' : `${count} flashcards due for review`,
    dueReviewTitle: (topicTitle) => `Review ${topicTitle}`,
    continueStep: (topicTitle, itemTitle) => `${topicTitle} · ${itemTitle}`,
    openCards: 'Open flashcards',
    continueButton: 'Continue'
  },
  topicReview: {
    examBadgeOpen: 'Topic review · No aids',
    areaCardSummary: (count) =>
      count === 1
        ? '1 mastered topic is due for spaced review.'
        : `${count} mastered topics are due for spaced review.`,
    startDueReview: 'Start due review',
    pathDueBanner: (count) =>
      count === 1 ? '1 topic is due for spaced review.' : `${count} topics are due for spaced review.`,
    masteredScheduleNote: (days) =>
      days === 0
        ? 'Scheduled for spaced review (due now).'
        : days === 1
          ? 'Next topic review in 1 day.'
          : `Next topic review in ${days} days.`
  },
  puzzles: {
    title: 'Puzzles',
    subtitle: (total) => `${total} single coding tasks. Pick any, in any order. You find the idea yourself.`,
    solved: (done, total) => `${done} of ${total} solved`,
    allSolved: 'All solved. You can still open every puzzle again.',
    solvedTag: 'Solved',
    start: 'Open a random puzzle',
    next: 'Next puzzle',
    back: 'Back to puzzles',
    filterLabel: 'Kind of puzzle',
    all: 'All',
    findBug: 'Find the bug',
    showAll: 'Show all',
    allLevels: 'All levels',
    difficulties: { easy: 'Easy', medium: 'Medium', hard: 'Hard' },
    categories: {
      text: 'Text',
      lists: 'Lists',
      numbers: 'Numbers',
      grids: 'Grids',
      simulation: 'Simulation',
      search: 'Search'
    }
  },
  mockExam: {
    title: 'Mock exam',
    summary: (tasks, minutes) => `${tasks} random tasks from all topics and the puzzles, planned for ${minutes} minutes`,
    lastResult: (points, maxPoints) => `Last result: ${points} of ${maxPoints} points`,
    running: 'An exam is running. Continue it',
    intro: (tasks, minutes) =>
      `${tasks} random tasks, planned for ${minutes} minutes: Prove tasks from the topics of this course and an easy and a medium puzzle. Every exam is new and earns XP again.`,
    rules:
      'Like every Prove: no hints, and no running code before you hand it in. Switch between the tasks as you like. All of them are handed in and graded together. Each task counts on its own, by its passed tests.',
    timerSetting: 'Timer',
    timerOn: (minutes) => `${minutes} min, double XP`,
    timerOff: 'No timer',
    howHeading: 'How it works',
    historyHeading: 'Your last exams',
    historyItem: (points, maxPoints, timed) => `${points} of ${maxPoints} points · ${timed ? 'with timer' : 'without timer'}`,
    timerNote: 'When the time is up, the exam is handed in by itself.',
    xpNote: (maxXp) => `Up to ${maxXp} XP.`,
    start: 'Start exam',
    tasksLabel: 'Exam tasks',
    taskTab: (index) => `Task ${index}`,
    timeLeft: (clock) => `${clock} left`,
    timeUsed: (clock) => `${clock} so far`,
    submit: 'Hand in exam',
    confirmTitle: 'Hand in all tasks?',
    confirmText: 'After that you cannot change your code anymore.',
    keepWorking: 'Keep working',
    grading: (done, total) => `Grading task ${done} of ${total} …`,
    points: (points, maxPoints) => `${points} / ${maxPoints} points`,
    timeUp: 'Time is up. Your exam was handed in.',
    rankNote: (timed) => (timed ? 'Mock exam with timer' : 'Mock exam without timer'),
    newExam: 'New mock exam',
    tileMinutes: (minutes) => `${minutes} min`,
    tileRunning: 'In progress'
  },
  cards: {
    regionLabel: 'Flashcards',
    title: 'Flashcards',
    subtitle: (total, due) => `${total} short implementation drills · ${due} due for review`,
    reviewDue: 'Review due cards',
    reviewDeck: (title) => `Practice ${title}`,
    practiceAll: 'Practice all cards',
    allCaughtUp: 'All due cards reviewed for now.',
    modeSettingLabel: 'Card mode',
    modeExamNote: 'Default: Exam mode (no editor aids until you check).',
    modeLearnNote: 'Learn mode: editor aids active; passed cards return sooner.',
    ratingSolid: 'Solid',
    ratingWorksBut: 'Works, but …',
    ratingAgain: 'Again',
    nextReviewMinutes: (minutes) => `Comes back in ${minutes} min`,
    nextReviewDays: (days) => (days === 1 ? 'Comes back in 1 day' : `Comes back in ${days} days`),
    learnIntervalNote: 'Shorter interval because Learn mode aids were enabled.',
    yourCodeHeading: 'Your code',
    tryAgain: 'Try again',
    nextCard: 'Next card',
    backToDecks: 'Back to decks',
    sessionCounter: (current, total) => `Card ${current} of ${total}`,
    restrictionNotice: 'Follow the restriction in the task — built-in shortcuts are checked automatically.',
    statusNew: 'New',
    statusDue: 'Due now',
    statusNextDays: (days) => (days === 1 ? 'In 1 day' : `In ${days} days`)
  },
  placement: {
    regionLabel: 'Placement check',
    title: 'Placement check',
    subtitle: 'Two quick questions and up to 10 short tasks find the right starting path for you.',
    qProgrammed: 'Have you programmed before?',
    qKnowsLanguage: (languageName) => `Do you already know ${languageName}?`,
    yes: 'Yes',
    no: 'No',
    knowsNo: 'Not yet',
    knowsSome: 'A little',
    knowsWell: 'Yes, fairly well',
    startCheck: 'Start check',
    skipToManual: 'Skip and choose manually',
    stepCounter: (current, total) => `Task ${current} of ${total}`,
    mistakesCounter: (mistakes, max) => `Mistakes: ${mistakes} / ${max}`,
    checkAnswer: 'Check answer',
    nextTask: 'Next task',
    finishCheck: 'See recommendation',
    correctLabel: 'Correct',
    incorrectLabel: 'Not quite',
    resultHeading: 'Recommended starting point',
    scoreSummary: (score, answered) => `Score: ${score} of ${answered} answered tasks`,
    stoppedEarlyNote: 'Stopped early after 3 mistakes so you do not have to guess through harder tasks.',
    skippedBeginnerNote:
      'Since you have not programmed before, Complete Beginner builds everything step by step from first principles.',
    skippedManualNote: 'Pick any learning path and starting topic below.',
    recommendedPathLabel: 'Learning path',
    startingTopicLabel: 'Starting topic',
    applyAndStart: 'Apply & start',
    retake: 'Retake check',
    reasons: {
      beginner: () => 'Complete Beginner introduces variables, conditions, loops, functions, and lists from scratch.',
      switcherStart: (languageName) =>
        `Learn Syntax skips what programming concepts are and focuses directly on ${languageName} basics.`,
      switcherMid: (languageName) =>
        `You already know core syntax — start partway through Learn Syntax in ${languageName} and skip mastered topics with Prove.`,
      switcherAdvanced: (languageName) =>
        `You handled most ${languageName} fundamentals; finish with collections and pitfalls or jump straight into Prove.`,
      readyIntermediate: (languageName) =>
        `You solved the ${languageName} check cleanly and are ready for Intermediate.`,
      readyKeepLearning: (languageName) =>
        `You solved the ${languageName} check cleanly and are ready for Keep Learning.`
    }
  },
  setup: {
    title: (name) => `Set up ${name}`,
    intro: (name) =>
      `${name} is not part of Studylus: it runs on your computer and has to be installed once (a download of about 500 MB, about 2.5 GB on disk). Studylus can do that for you. It uses the official installer and only installs this exact version. Like in an editor such as VS Code, code you run in this course runs on your computer with your permissions.`,
    install: (name) => `Install ${name}`,
    later: 'Later',
    installing: 'Installing … This can take several minutes.',
    cancel: 'Cancel',
    failed: 'The installation did not finish.',
    manualIntro:
      'Install it by hand instead: open a terminal (PowerShell on Windows), run these commands one after the other, then check again.',
    copy: 'Copy',
    copied: 'Copied',
    checkAgain: 'Check again',
    stillMissing: 'Still not found. Did every command finish without an error?',
    ready: (name) => `${name} is ready.`,
    start: 'Start learning',
    logLabel: 'Installation output'
  },
  lesson: {
    exploreSteps: 'Explore step by step',
    tryCode: 'Try the code',
    backToReading: 'Read explanation',
    nextStep: 'Next step',
    restartSteps: 'Restart',
    skipToPredict: 'Skip to Predict',
    editedPrompt: 'You changed the code. Click Show steps to trace your version.',
    tryItYourself: 'Try it yourself',
    keyTerm: 'Key term',
    simplifiedLabel: 'Simplified',
    sourceLabel: 'Source',
    understoodBadge: 'Understood',
    markAndContinue: 'Mark understood & continue',
    nextLesson: 'Next lesson',
    skipLesson: 'Skip to next lesson',
    continueToPredict: 'Continue to Predict',
    editedCodeNotice: 'Edited code — stepping through your version.',
    codeRegionLabel: 'Interactive code',
    outputRegionLabel: 'Output',
    hideOutput: 'Hide'
  },
  predict: {
    readOnlyPill: 'Read-only code',
    yourPredictionLabel: 'Your prediction',
    placeholder: 'Type the exact output line by line …',
    checkButton: 'Check prediction',
    correctHeading: 'Correct',
    incorrectHeading: 'Not quite',
    tryAgain: 'Try again',
    actualOutputLabel: 'Actual output',
    lockedNotice: 'Submit your prediction first to see the actual output and step-by-step trace.',
    continueButton: 'Continue'
  },
  task: {
    regionLabel: 'Exercise',
    showLarge: 'Show exercise large',
    showSmall: 'Show exercise small',
    goToCode: 'Go to code',
    phasesLabel: 'Learning phases',
    examplesLabel: 'Examples',
    inputsLabel: 'Input',
    inputExampleLabel: 'e.g.',
    fixBadge: 'Fix the bug',
    sampleSolutionLabel: 'Sample solution',
    exerciseNavLabel: 'Exercises in this topic',
    previousExercise: 'Previous exercise',
    nextExercise: 'Next exercise',
    exerciseCount: (current, total) => `${current} of ${total}`,
    completedMark: 'Completed',
    examBadgeOpen: 'Exam mode · No aids',
    examBadgeChecking: 'Submitted · Checking',
    examBadgePassed: 'Submitted · Passed',
    examBadgeFailed: 'Submitted · Failed',
    examNoteOpen: 'No running code and no autocompletion before submitting.',
    examNoteSubmitted: 'Your submitted code is locked. Running code, test results, coach and steps are now unlocked for review.',
    codeLocked: 'Code locked'
  },
  bottom: {
    tabsLabel: 'Results',
    testsTab: 'Tests',
    stepsTab: 'Steps',
    outputTab: 'Output',
    graphTab: 'Your graph',
    examLockedNotice: 'Running code and tests are unlocked only after submitting.',
    outputRegionLabel: 'Output',
    inputLabel: 'Input',
    testsRegionLabel: 'Test results',
    testsEmptyBefore: 'Not checked yet. Click ',
    testsEmptyAction: 'Check',
    testsEmptyAfter: ' to run all test cases.',
    testsRunning: 'Running test cases …',
    testsFailedHeader: 'Tests failed',
    testsSummary: (passed, total) => `Tests: ${passed} / ${total} passed`,
    passedTag: 'Passed',
    failedTag: 'Failed',
    yourResultLabel: 'Your result',
    expectedLabel: 'Expected',
    noOutputLearn: (printSnippet) =>
      printSnippet
        ? {
            before: 'Program finished with no output. Defining a function alone does not print anything — call it (e.g. ',
            code: printSnippet,
            after: ') or click ',
            action: 'Check',
            tail: ' to run the tests.'
          }
        : {
            before: 'Program finished with no output. Defining a function alone does not print anything — click ',
            after: '',
            action: 'Check',
            tail: ' to run the tests.'
          },
    noOutputProgram: (printCall) => `Program finished with no output. Use ${printCall} to show text on the screen.`,
    noOutputExamBefore: 'Program finished with no output. View the test results in the ',
    noOutputExamTab: 'Tests',
    noOutputExamAfter: ' tab.',
    plotLabel: (number) => `Plot ${number}`,
    stoppedMarker: '[Stopped]',
    testStoppedError: 'Test run was stopped.'
  },
  coach: {
    title: 'Coach',
    marks: {
      '!!': 'Excellent',
      '!': 'Good',
      '?!': 'Inaccurate',
      '?': 'Mistake',
      '??': 'Blunder'
    },
    empty: 'Check your code, and the coach adds its remarks next to the lines.',
    reviewing: 'Looking at your code …',
    outdated: 'You have changed the code since this check. Check again for new remarks.',
    nothingToAdd: 'All tests passed. The coach has nothing to add.',
    unknownCause: 'Something is wrong, but the coach has no rule that explains the cause.',
    unknownCauseWithTest: 'The coach has no rule that explains the cause. Go through this failed test step by step:',
    line: (line) => `Line ${line}`,
    lineInFile: (line, file) => `${file}, line ${line}`,
    showHint: (next, total) => `Show hint ${next} of ${total}`
  },
  steps: {
    targetLabel: 'What to show',
    wholeProgram: 'Whole program',
    show: 'Show steps',
    back: 'Back',
    next: 'Next',
    sliderLabel: 'Step',
    position: (step, total) => `Step ${step} of ${total}`,
    empty: 'Choose a test or the whole program to see what happens line by line.',
    recording: 'Recording steps …',
    failed: 'The steps could not be recorded within the time limit.',
    unavailable: 'Step-by-step recording is not available for this language.',
    nothing: 'None of your lines ran.',
    truncated: 'Recording stopped here because the run has too many steps.',
    lineNext: (line) => `Line ${line} runs next.`,
    lineReads: 'It reads the outlined values.',
    returns: (name, value) => `${name} returns ${value}.`,
    programEnd: 'The program has ended.',
    diagramLabel: 'Variables and objects',
    treeLabel: (tree) => `Tree: ${tree}`,
    graphLabel: (graph) => `Graph: ${graph}`,
    graphWaitingCalls: 'waiting calls',
    mainProgram: 'Main program',
    noVariables: 'No variables yet',
    emptyObject: 'Empty',
    more: (count) => `and ${count} more`,
    callStackHeading: (depth) => `Call stack · Depth ${depth}`,
    frameActive: 'Active',
    frameWaiting: (line) => `waiting · line ${line}`,
    frameReturning: (value) => `returns ${value}`
  },
  graph: {
    addNode: 'Add node',
    removeNode: 'Remove node',
    clear: 'Clear',
    oneWay: 'One-way connections',
    start: 'Start',
    goal: 'Goal',
    edit: 'Edit graph',
    hint: 'Select two nodes to connect them. Do it again to remove the connection.',
    selectedHint: (node) => `${node} is selected. Select the node to connect it with.`,
    nodeLabel: (node) => `Node ${node}`,
    codeLabel: 'The same graph as code'
  },
  editor: {
    ariaLabel: 'Code'
  },
  files: {
    tabsLabel: 'Files',
    readOnly: 'read only',
    remarks: (count) => (count === 1 ? '1 coach remark' : `${count} coach remarks`)
  },
  contentUpdate: {
    lessonUpdatedBadge: (version) => `Lesson updated · v${version}`,
    itemUpdatedBadge: (version) => `Updated · v${version}`,
    lessonUpdatedBody: 'This lesson has been updated since you last completed it. Review the changes and mark it as seen when ready.',
    itemUpdatedBody: 'This task has been updated since you last completed it. Review the changes or mark it as seen.',
    markSeen: 'Mark as seen',
    updatedTag: 'Updated',
    topicsUpdated: (count) => (count === 1 ? '1 lesson updated' : `${count} lessons updated`),
    versionLabel: (version) => `v${version}`
  }
}
