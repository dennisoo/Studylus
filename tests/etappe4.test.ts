import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { type ElectronApplication, type Page } from 'playwright-core'
import { afterAll, beforeAll, expect, test } from 'vitest'
import { openArea, openStep, openTopic, row, skipIntro, startElectron } from './start-electron'

const userDataDir = mkdtempSync(join(tmpdir(), 'studylus-etappe4-e2e-'))
const requests: string[] = []
const problems: string[] = []

let app: ElectronApplication
let page: Page

const button = (name: string) => page.getByRole('button', { name, exact: true })
const navCrumb = (name: string) =>
  page.getByRole('navigation', { name: 'Current view' }).getByRole('button', { name, exact: true })
const codeBox = () => page.getByRole('textbox', { name: 'Code' })
const waitForReady = () => page.getByRole('status').filter({ hasText: 'Ready' }).waitFor()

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

test('clickable breadcrumb navigation keeps the toolbar height across views', async () => {
  await openArea(page, 'Python')
  await page.getByRole('heading', { name: 'Python' }).waitFor()
  expect(await page.evaluate(() => Math.round(document.querySelector('.toolbar')!.getBoundingClientRect().height))).toBe(52)

  await row(page, 'Learn Syntax').getByRole('button').click()
  await page.getByRole('heading', { name: 'Learn Syntax' }).waitFor()

  // Open topic 2 (Control flow & iteration), verify inline code inside bold text, and click topic breadcrumb.
  const controlFlowCard = row(page, 'Control flow & iteration')
  await openStep(controlFlowCard, 'understand')
  await page.getByRole('heading', { name: 'Python loops, zip, and enumerate' }).waitFor()
  const lessonText = await page.locator('.lesson-read-card').textContent()
  expect(lessonText).not.toContain('`break`')
  // Code in the text has the same colors as in the editor.
  const [keywordColor, editorColor] = await page
    .locator('.lesson-read-card .task-code span', { hasText: /^for$/ })
    .first()
    .evaluate((element) => {
      const color = getComputedStyle(element).color
      const probe = element.parentElement!.appendChild(document.createElement('i'))
      probe.style.color = 'var(--syn-keyword)'
      const expected = getComputedStyle(probe).color
      probe.remove()
      return [color, expected]
    })
  expect(keywordColor).toBe(editorColor)
  expect(await page.locator('.lesson-read-card strong code', { hasText: 'break' }).count()).toBe(1)

  // The topic has its own page, reached from the breadcrumb and from its title in the path.
  await navCrumb('Control flow & iteration').click()
  const topicPage = page.locator('[data-topic-page="python/syntax-control-flow"]')
  await topicPage.getByRole('button', { name: 'Python loops, zip, and enumerate' }).waitFor()
  await navCrumb('Learn Syntax').click()
  await controlFlowCard.getByRole('button', { name: 'Control flow & iteration', exact: true }).click()
  await topicPage.waitFor()

  await navCrumb('Python').click()
  await page.getByRole('heading', { name: 'Python' }).waitFor()

  await navCrumb('Studylus').click()
  await page.getByRole('heading', { name: 'Studylus' }).waitFor()
})

test('placement check routes complete beginners vs switchers to different paths and supports early stop', async () => {
  await openArea(page, 'Python')
  await button('Start placement check').click()
  await page.getByRole('heading', { name: 'Placement check' }).waitFor()
  await button('No').click()
  await page.getByRole('heading', { name: 'Recommended starting point' }).waitFor()
  expect(await page.getByLabel('Learning path').inputValue()).toBe('python::complete-beginner')
  await button('Apply & start').click()
  await page.getByRole('heading', { name: 'Complete Beginner' }).waitFor()

  // Switcher path: Yes -> Not yet -> 3 wrong answers stop early and recommend Learn Syntax.
  await navCrumb('Studylus').click()
  await openArea(page, 'Python')
  await page.getByRole('heading', { name: 'Python' }).waitFor()
  await button('Retake placement check').click()
  await button('Yes').click()
  await button('Not yet').click()
  await button('Start check').click()

  // Task 1 (predict)
  await page.getByRole('heading', { name: 'True vs. floor division' }).waitFor()
  await page.getByLabel('Your prediction').fill('wrong')
  await button('Check answer').click()
  await page.getByText('Not quite').waitFor()
  await button('Next task').click()

  // Task 2 (write, starter fails)
  await page.getByRole('heading', { name: 'Boolean check: is_adult' }).waitFor()
  await button('Check answer').click()
  await page.getByText('Not quite').waitFor()
  await button('Next task').click()

  // Task 3 (predict, 3rd mistake triggers early stop)
  await page.getByRole('heading', { name: 'Range bounds and elif' }).waitFor()
  await page.getByLabel('Your prediction').fill('wrong')
  await button('Check answer').click()
  await button('See recommendation').click()

  await page.getByRole('heading', { name: 'Recommended starting point' }).waitFor()
  expect(await page.getByText('Stopped early after 3 mistakes').isVisible()).toBe(true)
  expect(await page.getByLabel('Learning path').inputValue()).toBe('python::learn-syntax')
  await page.getByLabel('Starting topic').selectOption('syntax-control-flow')
  await button('Apply & start').click()
  await page.getByRole('heading', { name: 'Learn Syntax' }).waitFor()
})

test('learn syntax links to full Complete Beginner explanations and masters topics immediately on Prove', async () => {
  const basicsCard = row(page, 'Syntax & basics')
  await openTopic(basicsCard)
  await page.getByRole('button', { name: /Python syntax at a glance/ }).click()
  await page.getByRole('heading', { name: 'Python syntax at a glance' }).waitFor()

  await button('Feeling stuck? Take a look at the full explanation').click()
  await page.getByRole('heading', { name: 'Names and values' }).waitFor()
  await button('Back to Python syntax at a glance').click()
  await page.getByRole('heading', { name: 'Python syntax at a glance' }).waitFor()

  await button('Path').click()
  await page.getByRole('heading', { name: 'Learn Syntax' }).waitFor()
  await openStep(basicsCard, 'prove')
  await page.getByRole('heading', { name: 'Count truthy items' }).waitFor()

  await button('Go to code').click()
  await codeBox().fill('def count_truthy(values):\n    return sum(1 for v in values if v)\n')
  await button('Submit').click()
  await waitForReady()
  await button('Path').click()
  await page.getByRole('heading', { name: 'Learn Syntax' }).waitFor()
  expect(await basicsCard.locator('.topic-status').textContent()).toBe('Mastered')
})

test('flashcards support Exam defaults, forbidden shortcuts, side-by-side solutions, SRS, and Learn mode setting', async () => {
  await navCrumb('Python').click()
  await button('Flashcards').click()
  await page.getByRole('heading', { name: 'Flashcards' }).waitFor()
  expect(await page.getByText('40 short implementation drills · 40 due for review').isVisible()).toBe(true)

  const modeGroup = page.getByRole('group', { name: 'Card mode' })
  expect(await modeGroup.getByRole('button', { name: 'Exam', exact: true }).getAttribute('aria-pressed')).toBe('true')

  // Open a card with forbidden shortcuts and fail with [::-1] first.
  await page.getByRole('button', { name: /Reverse a list manually/ }).click()
  await page.getByRole('heading', { name: 'Reverse a list manually' }).waitFor()
  expect(await page.getByText('Running code and tests are unlocked only after submitting.').isVisible()).toBe(true)
  // Type and example of the input belong to the task, so Exam shows them too.
  expect(await page.getByLabel('Input', { exact: true }).textContent()).toBe('Inputitems: list[Any] e.g. [1, 2, 3]')

  await codeBox().fill('def reverse_list(items):\n    return items[::-1]\n')
  await button('Check').click()
  await waitForReady()
  expect(await page.locator('.card-review-banner').textContent()).toContain('Again')
  expect(await page.locator('.card-review-banner').textContent()).toContain('Comes back in 10 min')
  expect(await page.getByRole('complementary', { name: 'Coach' }).textContent()).toContain('This line uses [::-1]')
  await button('Sample solution').click()
  expect(await page.getByRole('region', { name: 'Sample solution' }).textContent()).toContain('range(len(items) - 1, -1, -1)')
  await button('Your code').click()

  // Retry and solve cleanly -> Solid (2 days in Exam mode).
  await button('Try again').click()
  await codeBox().fill(
    'def reverse_list(items):\n    result = []\n    for i in range(len(items) - 1, -1, -1):\n        result.append(items[i])\n    return result\n'
  )
  await button('Check').click()
  await waitForReady()
  expect(await page.locator('.card-review-banner').textContent()).toContain('Solid')
  expect(await page.locator('.card-review-banner').textContent()).toContain('Comes back in 2 days')

  // Switch card mode setting to Learn -> Run available before Check and shorter interval after passing.
  await navCrumb('Flashcards').click()
  await modeGroup.getByRole('button', { name: 'Learn', exact: true }).click()
  await page.getByRole('button', { name: /Classify temperature/ }).click()
  await page.getByRole('heading', { name: 'Classify temperature' }).waitFor()
  expect(await button('Run').isVisible()).toBe(true)

  await codeBox().fill(
    'def classify_temp(c):\n    if c <= 0:\n        return "freezing"\n    if c < 25:\n        return "mild"\n    return "hot"\n'
  )
  await button('Check').click()
  await waitForReady()
  expect(await page.locator('.card-review-banner').textContent()).toContain('Solid')
  expect(await page.locator('.card-review-banner').textContent()).toContain('Comes back in 1 day')
  expect(await page.locator('.card-review-banner').textContent()).toContain('Learn mode aids')
})

test('intermediate recursion shows live call stack, links to general concept, and ignores whitespace selection matches', async () => {
  await navCrumb('Studylus').click()
  await openArea(page, 'Intermediate')
  await page.getByRole('heading', { name: 'Intermediate' }).waitFor()

  await openTopic(row(page, 'Recursion'))
  await page.getByRole('button', { name: /What is recursion\?/ }).click()
  await page.getByRole('heading', { name: 'What is recursion? (General concept)' }).waitFor()
  await button('Explore step by step').click()
  await page.locator('.diagram').waitFor()
  await waitForReady()

  // Step forward until the call stack reaches depth 4 (module + 3 factorial frames).
  for (let i = 0; i < 12; i += 1) {
    if (
      (await page.locator('.stack-heading').count()) > 0 &&
      (await page.locator('.stack-heading').textContent())?.includes('Depth 4')
    ) {
      break
    }
    await button('Next step').click()
  }
  expect(await page.locator('.stack-heading').textContent()).toBe('Call stack · Depth 4')
  expect(await page.locator('[data-variables] .trace-box').count()).toBe(4)

  // Selecting whitespace does not trigger .cm-selectionMatch, whereas selecting "factorial" does.
  await codeBox().click()
  await page.keyboard.press('Control+Home')
  for (let i = 0; i < 3; i += 1) await page.keyboard.press('ArrowRight')
  await page.keyboard.press('Shift+ArrowRight')
  await page.waitForTimeout(100)
  expect(await page.locator('.cm-selectionMatch').count()).toBe(0)

  await page.keyboard.press('ArrowRight')
  for (let i = 0; i < 9; i += 1) await page.keyboard.press('Shift+ArrowRight')
  await page.locator('.cm-selectionMatch').first().waitFor()

  // Language-specific lesson links cleanly to the concept lesson and returns.
  await button('Path').click()
  await openTopic(row(page, 'Recursion'))
  await page.getByRole('button', { name: /Recursion in Python/ }).click()
  await page.getByRole('heading', { name: 'Recursion in Python' }).waitFor()
  await button('Open general concept lesson').click()
  await page.getByRole('heading', { name: 'What is recursion? (General concept)' }).waitFor()
  await button('Back to Recursion in Python').click()
  await page.getByRole('heading', { name: 'Recursion in Python' }).waitFor()
})

test('etappe 4 flows make no external requests or page errors', () => {
  expect(requests.filter((url) => !url.startsWith('app://') && !url.startsWith('file:'))).toEqual([])
  expect(problems).toEqual([])
})
