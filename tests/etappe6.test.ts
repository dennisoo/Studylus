import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { type ElectronApplication, type Page } from 'playwright-core'
import { afterAll, beforeAll, expect, test } from 'vitest'
import { openLibrary, openStep, openTopic, row, skipIntro, startElectron } from './start-electron'

const userDataDir = mkdtempSync(join(tmpdir(), 'studylus-etappe6-e2e-'))
const requests: string[] = []
const problems: string[] = []

let app: ElectronApplication
let page: Page

const button = (name: string) => page.getByRole('button', { name, exact: true })
const navCrumb = (name: string) =>
  page.getByRole('navigation', { name: 'Current view' }).getByRole('button', { name, exact: true })
const phaseButton = (name: string) =>
  page.getByRole('navigation', { name: 'Learning phases' }).getByRole('button', { name, exact: true })
const codeBox = () => page.getByRole('textbox', { name: 'Code' })
const waitForReady = () => page.getByRole('status').filter({ hasText: 'Ready' }).waitFor({ timeout: 30_000 })

beforeAll(async () => {
  app = await startElectron(userDataDir)
  app.context().on('request', (request) => requests.push(request.url()))
  page = await app.firstWindow()
  page.on('pageerror', (error) => problems.push(String(error)))
  await skipIntro(page)
})

afterAll(async () => {
  await app?.close()
  rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
})

test('keeps the expanded Python puzzle level after opening a random task', async () => {
  const language = page.getByRole('combobox', { name: 'Language for Puzzles' })
  expect(await language.inputValue()).toBe('python')
  await page.getByRole('button', { name: /^Puzzles/ }).getByText('Puzzles').click()
  const levels = page.locator('.puzzle-boxes > section')
  const medium = levels.filter({ has: page.getByRole('heading', { name: 'Medium', exact: true }) })
  await medium.getByRole('button', { name: 'Show all' }).click()
  expect(await levels.count()).toBe(1)
  const titles = await medium.locator('.course-row h3').allTextContents()
  expect(titles.length).toBeGreaterThan(8)
  await button('Open a random puzzle').click()
  expect(titles).toContain(await page.locator('h1.task-title').textContent())
  await button('Back').click()
  await medium.getByRole('button', { name: 'All levels' }).click()
  expect(await levels.count()).toBe(3)
  expect(await medium.locator('.course-row').count()).toBe(8)
  await navCrumb('Python').click()
  await row(page, 'Puzzles').getByRole('button').click()
  await page.getByRole('heading', { name: 'Puzzles', exact: true }).waitFor()
  await navCrumb('Studylus').click()
})

test('remembers the language chosen for the flashcards on Home', async () => {
  const language = page.getByRole('combobox', { name: 'Language for Flashcards' })
  expect(await language.inputValue()).toBe('python')
  await language.selectOption('javascript')
  await page.getByRole('button', { name: /^Flashcards/ }).getByText('Flashcards').click()
  await page.getByText('24 short implementation drills').waitFor()
  await navCrumb('Studylus').click()
  expect(await language.inputValue()).toBe('javascript')
})

test('shows JavaScript area without Complete Beginner, navigates breadcrumbs, helpLink, Understand & Predict traces', async () => {
  await openLibrary(page)
  expect(await page.locator('[data-area-card="python"]').isVisible()).toBe(true)
  expect(await page.locator('[data-area-card="python"]').textContent()).toContain('Puzzles')
  const jsCard = page.locator('[data-area-card="javascript"]')
  expect(await jsCard.isVisible()).toBe(true)

  const jsCardText = await jsCard.textContent()
  expect(jsCardText).toContain('Learn Syntax')
  expect(jsCardText).toContain('Keep Learning')
  expect(jsCardText).toContain('Puzzles')
  expect(jsCardText).toContain('Flashcards')
  expect(jsCardText).not.toContain('Complete Beginner')

  await jsCard.getByRole('button', { name: 'JavaScript', exact: true }).click()
  await page.getByRole('heading', { name: 'JavaScript' }).waitFor()
  await row(page, 'Learn Syntax').getByRole('button').click()
  await page.getByRole('heading', { name: 'Learn Syntax' }).waitFor()

  expect(await navCrumb('Studylus').isVisible()).toBe(true)
  expect(await navCrumb('JavaScript').isVisible()).toBe(true)
  expect(await page.getByRole('navigation', { name: 'Current view' }).textContent()).toContain('Learn Syntax')

  const basicsCard = page.locator('[data-topic-id="javascript/syntax-basics"]')
  await openTopic(basicsCard)
  await page.getByRole('button', { name: /JavaScript syntax at a glance/ }).click()
  await page.getByRole('heading', { name: 'JavaScript syntax at a glance' }).waitFor()
  expect(await navCrumb('Learn Syntax').isVisible()).toBe(true)

  await button('Feeling stuck? Take a look at the full explanation').click()
  await page.getByRole('heading', { name: 'Names and values' }).waitFor()
  await button('Back to JavaScript syntax at a glance').click()
  await page.getByRole('heading', { name: 'JavaScript syntax at a glance' }).waitFor()

  await button('Explore step by step').click()
  await page.locator('.diagram').waitFor({ timeout: 30_000 })
  await waitForReady()
  await page.getByRole('slider').press('End')
  const diagramText = await page.locator('.diagram').textContent()
  expect(diagramText).toContain('score: 3, true')
  expect(diagramText).toContain('ready')

  await button('Mark understood & continue').click()
  await page.getByRole('heading', { name: 'Division, truncation, and template strings' }).waitFor()
  await page.getByLabel('Your prediction').fill('3.5\n-4\n-3\n34\n')
  await button('Check prediction').click()
  await page.getByText('Correct').waitFor()
  await waitForReady()
  await page.getByRole('slider').waitFor()
  await page.getByRole('slider').press('End')
  expect(await page.locator('.diagram').textContent()).toContain('-4')
})

test('supports JS Coach hints, Run output, Stop on endless loop, sandbox isolation, Check, and Exam mastery', async () => {
  await button('Path').click()
  await page.getByRole('heading', { name: 'Learn Syntax' }).waitFor()
  const basicsCard = page.locator('[data-topic-id="javascript/syntax-basics"]')
  await openTopic(basicsCard)
  await page.getByRole('button', { name: /Classify JS values strictly/ }).click()
  await page.getByRole('heading', { name: 'Classify JS values strictly' }).waitFor()

  await button('Go to code').click()
  await codeBox().fill(
    'function describeValue(value) {\n  if (value === null || value === undefined) {\n    return "missing";\n  }\n  if (value == "") {\n    return "empty";\n  }\n  if (value === 0) {\n    return "zero";\n  }\n  return "ok";\n}\n'
  )
  await button('Check').click()
  await waitForReady()

  const coachPane = page.getByRole('complementary', { name: 'Coach' })
  const coachText = await coachPane.textContent()
  expect(coachText).toContain('Loose equality')
  expect(coachText).toContain('Line 5')
  await coachPane.getByRole('button', { name: 'Show hint 1 of 3', exact: true }).click()
  await coachPane.locator('.coach-hints').waitFor()

  // Verify Worker sandbox isolates globals like fetch/window/process and Run prints output.
  await codeBox().fill('console.log("hello js", typeof fetch, typeof window, typeof process);\n')
  await button('Run').click()
  await waitForReady()
  // The output appears on the next animation frame, after "Ready".
  await page.locator('#panel-output pre', { hasText: 'hello js undefined undefined undefined' }).waitFor()

  // Infinite loop stops cleanly without freezing the app.
  await codeBox().fill('while (true) {}\n')
  await button('Run').click()
  await expect.poll(() => button('Stop').isEnabled(), { timeout: 5_000 }).toBe(true)
  await button('Stop').click()
  await waitForReady()
  await page.locator('#panel-output pre', { hasText: '[Stopped]' }).waitFor()

  // Clean solution passes all tests and gets no criticism from Coach.
  await codeBox().fill(
    'function describeValue(value) {\n  if (value === null || value === undefined) {\n    return "missing";\n  }\n  if (value === "") {\n    return "empty";\n  }\n  if (value === 0) {\n    return "zero";\n  }\n  return "ok";\n}\n'
  )
  await button('Check').click()
  await waitForReady()
  expect(await page.getByRole('tabpanel', { name: 'Tests' }).textContent()).toContain('Tests: 6 / 6 passed')
  expect(await coachPane.textContent()).toContain('All tests passed. The coach has nothing to add.')

  // Switch to Prove (Exam mode): aids and Coach stay hidden until Submit.
  await phaseButton('Prove').click()
  await page.getByRole('heading', { name: 'Count truthy items' }).waitFor()
  expect(await page.getByText('No running code and no autocompletion before submitting.').isVisible()).toBe(true)
  expect(await page.getByText('Running code and tests are unlocked only after submitting.').isVisible()).toBe(true)
  expect(await page.getByRole('complementary', { name: 'Coach' }).count()).toBe(0)

  await codeBox().fill(
    'function countTruthy(values) {\n  let count = 0;\n  for (const value of values) {\n    if (value) {\n      count += 1;\n    }\n  }\n  return count;\n}\n'
  )
  await button('Submit').click()
  await waitForReady()
  expect(await page.getByText('Submitted · Passed').isVisible()).toBe(true)
  expect(await page.getByRole('tab', { name: /^Tests/ }).isVisible()).toBe(true)
  expect(await page.getByRole('tab', { name: 'Steps' }).isVisible()).toBe(true)
  expect(await page.getByRole('complementary', { name: 'Coach' }).isVisible()).toBe(true)

  await button('Path').click()
  await page.getByRole('heading', { name: 'Learn Syntax' }).waitFor()
  expect(await basicsCard.locator('.topic-status').textContent()).toBe('Mastered')
})

test('opens Keep Learning topic map with two pillars, then solves a puzzle', async () => {
  await navCrumb('JavaScript').click()
  await page.getByRole('heading', { name: 'JavaScript' }).waitFor()

  await row(page, 'Keep Learning').getByRole('button').click()
  await page.getByRole('heading', { name: 'Keep Learning' }).waitFor()

  expect(await page.getByRole('heading', { name: 'Built-in APIs & collections' }).isVisible()).toBe(true)
  expect(await page.getByRole('heading', { name: 'Data & defensive JavaScript' }).isVisible()).toBe(true)
  expect(await page.getByRole('region', { name: 'Up next' }).isVisible()).toBe(true)

  expect(await page.getByRole('heading', { name: 'Array methods & pipelines' }).isVisible()).toBe(true)
  expect(await page.getByRole('heading', { name: 'Errors, validation & JSON' }).isVisible()).toBe(true)

  const arrayCard = page.locator('[data-topic-id="javascript/kl-arrays-iterables"]')
  await openStep(arrayCard, 'write')
  await page.getByRole('heading', { name: 'Filter and sort active handles' }).waitFor()

  await navCrumb('JavaScript').click()
  await page.getByRole('heading', { name: 'JavaScript' }).waitFor()
  await row(page, 'Puzzles').getByRole('button').click()
  await page.getByRole('heading', { name: 'Puzzles', exact: true }).waitFor()
  const easy = page.locator('.puzzle-boxes > section').first()
  await easy.getByText('0 of 88 solved').waitFor()
  expect(await easy.locator('.course-row').count()).toBe(8)

  // The filter stays while going through the puzzles of one kind.
  const kinds = page.getByRole('group', { name: 'Kind of puzzle' })
  await kinds.getByRole('button', { name: 'Simulation', exact: true }).click()
  await page.getByRole('heading', { name: 'Balanced brackets validator' }).waitFor({ state: 'detached' })
  await row(page, 'Fix elevator stop tracker').getByRole('button').click()
  await page.getByRole('heading', { name: 'Fix elevator stop tracker' }).waitFor()
  expect(await page.getByText('Easy · Simulation').isVisible()).toBe(true)
  expect(await page.getByRole('group', { name: 'Workspace mode' }).count()).toBe(0)
  await button('Go to code').click()
  await codeBox().fill(readFileSync('content/javascript/pz-logic-state/05-fix-lru-order/solution.js', 'utf8'))
  await button('Check').click()
  await waitForReady()
  await button('Sample solution').waitFor()
  await button('Next puzzle').click()
  // Any other open one of the same kind.
  await page.getByRole('heading', { name: 'Fix elevator stop tracker' }).waitFor({ state: 'detached' })
  await page.getByText(/^(Easy|Medium|Hard) · Simulation$/).waitFor()
  expect(await page.locator('h1.task-title').textContent()).not.toBe('Fix elevator stop tracker')

  await button('Back').click()
  expect(await kinds.getByRole('button', { name: 'Simulation', exact: true }).getAttribute('aria-pressed')).toBe('true')
  await page.getByText('1 of 206 solved').waitFor()
})

test('supports JS Flashcards Exam defaults, forbiddenMethods constraints, side-by-side solutions, and SRS', async () => {
  await navCrumb('JavaScript').click()
  await page.getByRole('heading', { name: 'JavaScript' }).waitFor()
  await button('Flashcards').click()
  await page.getByRole('heading', { name: 'Flashcards' }).waitFor()
  expect(await page.getByText('24 short implementation drills · 24 due for review').isVisible()).toBe(true)

  const modeGroup = page.getByRole('group', { name: 'Card mode' })
  expect(await modeGroup.getByRole('button', { name: 'Exam', exact: true }).getAttribute('aria-pressed')).toBe('true')

  await page.getByRole('button', { name: /Reverse an array manually/ }).click()
  await page.getByRole('heading', { name: 'Reverse an array manually' }).waitFor()
  expect(await page.getByText('Running code and tests are unlocked only after submitting.').isVisible()).toBe(true)

  await codeBox().fill('function reverseArray(items) {\n  return [...items].reverse();\n}\n')
  await button('Check').click()
  await waitForReady()
  expect(await page.locator('.card-review-banner').textContent()).toContain('Again')
  expect(await page.locator('.card-review-banner').textContent()).toContain('Comes back in 10 min')
  expect(await page.getByRole('complementary', { name: 'Coach' }).textContent()).toContain('reverse')
  await button('Sample solution').click()
  expect(await page.getByRole('region', { name: 'Sample solution' }).textContent()).toContain('items.length - 1')
  await button('Your code').click()

  await button('Try again').click()
  await codeBox().fill(
    'function reverseArray(items) {\n  const out = [];\n  for (let i = items.length - 1; i >= 0; i -= 1) {\n    out.push(items[i]);\n  }\n  return out;\n}\n'
  )
  await button('Check').click()
  await waitForReady()
  expect(await page.locator('.card-review-banner').textContent()).toContain('Solid')
  expect(await page.locator('.card-review-banner').textContent()).toContain('Comes back in 2 days')
})

test('placement check for JavaScript asks language-specific question and routes to JS Learn Syntax on early stop', async () => {
  await navCrumb('JavaScript').click()
  await page.getByRole('heading', { name: 'JavaScript' }).waitFor()
  await button('Start placement check').click()
  await page.getByRole('heading', { name: 'Placement check' }).waitFor()

  await button('Yes').click()
  expect(await page.getByRole('heading', { name: 'Do you already know JavaScript?' }).isVisible()).toBe(true)
  await button('Not yet').click()
  await button('Start check').click()

  // Task 1 (predict)
  await page.getByRole('heading', { name: 'Strict ===, ??, and + coercion' }).waitFor()
  await page.getByLabel('Your prediction').fill('wrong')
  await button('Check answer').click()
  await page.getByText('Not quite').waitFor()
  await button('Next task').click()

  // Task 2 (write, starter fails)
  await page.getByRole('heading', { name: 'Boolean check: isAdult' }).waitFor()
  await button('Check answer').click()
  await page.getByText('Not quite').waitFor()
  await button('Next task').click()

  // Task 3 (predict, 3rd mistake triggers early stop)
  await page.getByRole('heading', { name: 'for...of vs. switch' }).waitFor()
  await page.getByLabel('Your prediction').fill('wrong')
  await button('Check answer').click()
  await button('See recommendation').click()

  await page.getByRole('heading', { name: 'Recommended starting point' }).waitFor()
  expect(await page.getByText('Stopped early after 3 mistakes').isVisible()).toBe(true)
  expect(await page.getByLabel('Learning path').inputValue()).toBe('javascript::learn-syntax')
  await button('Apply & start').click()
  await page.getByRole('heading', { name: 'Learn Syntax' }).waitFor()
})

test('etappe 6 flows run completely offline with zero external requests or page errors', () => {
  expect(requests.filter((url) => !url.startsWith('app://') && !url.startsWith('file:'))).toEqual([])
  expect(problems).toEqual([])
})
