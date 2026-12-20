import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { type ElectronApplication, type Page } from 'playwright-core'
import { afterAll, afterEach, beforeAll, expect, test } from 'vitest'
import { goToExercise, openArea, openStep, row, skipIntro, startElectron } from './start-electron'

const userDataDir = mkdtempSync(join(tmpdir(), 'studylus-workspace-e2e-'))
const requests: string[] = []
const problems: string[] = []

let app: ElectronApplication
let page: Page

const button = (name: string) => page.getByRole('button', { name, exact: true })
const codeBox = () => page.getByRole('textbox', { name: 'Code' })
const waitForStatus = (text: string) => page.getByRole('status').filter({ hasText: text }).waitFor()

beforeAll(async () => {
  app = await startElectron(userDataDir)
  app.context().on('request', (request) => requests.push(request.url()))
  page = await app.firstWindow()
  page.on('pageerror', (error) => problems.push(String(error)))
  await skipIntro(page)
  await page.getByRole('button', { name: /Complete Beginner/ }).click()
  await openStep(row(page, 'Lists'), 'write')
})

afterEach(async () => {
  const stopBtn = button('Stop')
  if ((await stopBtn.count()) > 0 && (await stopBtn.isEnabled())) {
    await stopBtn.click()
  }
})

afterAll(async () => {
  await app?.close()
  rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
})

test('a new exercise opens large, and its text can be switched between large and small', async () => {
  const paneWidth = async () => (await page.locator('.task-pane').boundingBox())!.width
  const windowWidth = await page.evaluate(() => window.innerWidth)
  expect(await paneWidth()).toBe(windowWidth - 24)
  expect(await button('Check').count()).toBe(0)
  if (process.env.TASK_LARGE_SHOT) await page.screenshot({ path: process.env.TASK_LARGE_SHOT })

  await button('Go to code').click()
  expect(await paneWidth()).toBe(340)
  expect(await codeBox().evaluate((element) => element === document.activeElement)).toBe(true)
  if (process.env.TASK_SMALL_SHOT) await page.screenshot({ path: process.env.TASK_SMALL_SHOT })

  await button('Show exercise large').click()
  expect(await paneWidth()).toBe(windowWidth - 24)
  await button('Show exercise small').click()
  expect(await paneWidth()).toBe(340)

  // Moving on to another new exercise keeps the size.
  await button('Next exercise').click()
  await page.getByRole('heading', { name: 'Double every number' }).waitFor()
  expect(await paneWidth()).toBe(340)
  await button('Show exercise large').click()
  await button('Previous exercise').click()
  await page.getByRole('heading', { name: 'Sum of a list' }).waitFor()
  expect(await paneWidth()).toBe(windowWidth - 24)
  // Previous is disabled on the first exercise, so the focus moves to Next instead of dropping to the page.
  expect(await button('Next exercise').evaluate((element) => element === document.activeElement)).toBe(true)
  await button('Go to code').click()
})

test('learn mode distinguishes Run from Check, shows results on passing tests, enables auto-closing brackets, and stops loops', async () => {
  expect(await page.evaluate(() => document.documentElement.dataset.mode)).toBe('learn')

  // Running starter code produces no stdout and explains why without touching <pre>
  await button('Run').click()
  await waitForStatus('Ready')
  expect(await page.locator('pre').textContent()).toBe('')
  const outputPanel = page.getByRole('tabpanel', { name: 'Output' })
  expect(await outputPanel.textContent()).toContain('Program finished with no output')
  expect(await outputPanel.textContent()).toContain('print(sum_list([3, 7, -2]))')

  // Starter code fails tests and switches automatically to Tests tab
  await button('Check').click()
  await waitForStatus('Ready')
  const results = page.getByRole('tabpanel', { name: 'Tests' })
  await results.waitFor()
  const failText = await results.textContent()
  expect(failText).toContain('Tests: 0 / 5 passed')
  expect(failText).toContain('Your result: None')
  expect(failText).toContain('Expected: 8')

  // Auto-closing brackets enabled in learn mode
  await codeBox().fill('x = ')
  await codeBox().click()
  await page.keyboard.press('Control+End')
  await page.keyboard.type('(')
  expect(await codeBox().textContent()).toContain('x = ()')

  // Correct solution passes all tests and still shows Your result and Expected
  await codeBox().fill(
    'def sum_list(numbers):\n    total = 0\n    for number in numbers:\n        total += number\n    return total\n'
  )
  await button('Check').click()
  await waitForStatus('Ready')
  const passText = await results.textContent()
  expect(passText).toContain('Tests: 5 / 5 passed')
  expect(passText).toContain('Passed')
  expect(passText).toContain('Your result: 8')
  expect(passText).toContain('Expected: 8')

  expect(await codeBox().isVisible()).toBe(true)
  await button('View solution').click()
  expect(await page.locator('.sample-code').isVisible()).toBe(true)
  await button('Back to my code').click()
  expect(await codeBox().textContent()).toContain('total += number')
  // Infinite loop during Check can be stopped cleanly
  await codeBox().fill('def sum_list(numbers):\n    while True:\n        pass\n')
  await button('Check').click()
  await waitForStatus('Checking …')
  await button('Stop').click()
  await waitForStatus('Ready')
  expect(await results.textContent()).toContain('Test run was stopped.')

  await button('Reset').click()
  expect(await codeBox().textContent()).toContain('def sum_list(numbers):')
  expect(await codeBox().textContent()).not.toContain('while True')
  // A reset by mistake can be undone.
  await codeBox().click()
  await page.keyboard.press('Control+z')
  expect(await codeBox().textContent()).toContain('while True')
})

async function readLayoutRects() {
  return page.evaluate(() => {
    const rect = (el: Element | null) => {
      if (!el) return null
      const r = el.getBoundingClientRect()
      return { x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height) }
    }
    const modeGroup = document.querySelector('[aria-label="Workspace mode"]')
    return {
      taskPane: rect(document.querySelector('.task-pane')),
      taskTitle: rect(document.querySelector('.task-title')),
      editor: rect(document.querySelector('.editor')),
      codeContent: rect(document.querySelector('.cm-content')),
      primaryAction: rect(document.querySelector('.btn-primary-action')),
      modeGroup: rect(modeGroup)
    }
  })
}

test('exam mode keeps palette and layout positions, disables aids, hides Run until submit, locks code, and loads a new task on retry', async () => {
  const learnBackground = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)
  const learnRects = await readLayoutRects()

  await button('Exam').click()
  await page.waitForFunction(() => document.documentElement.dataset.mode === 'exam')

  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(learnBackground)
  const examRects = await readLayoutRects()
  expect(examRects.taskPane).toEqual(learnRects.taskPane)
  expect(examRects.taskTitle!.x).toBe(learnRects.taskTitle!.x)
  expect(examRects.taskTitle!.y).toBe(learnRects.taskTitle!.y)
  // Only the width differs: the coach column is missing until the exam is submitted.
  expect(examRects.editor).toEqual({ ...learnRects.editor!, width: examRects.editor!.width })
  expect(await page.getByRole('complementary', { name: 'Coach' }).count()).toBe(0)
  expect(examRects.codeContent!.x).toBe(learnRects.codeContent!.x)
  expect(examRects.primaryAction).toEqual(learnRects.primaryAction)
  expect(examRects.modeGroup).toEqual(learnRects.modeGroup)

  expect(await page.locator('h1').textContent()).toBe('Product of a list')
  expect(await button('Run').count()).toBe(0)
  expect(await page.getByText('Running code and tests are unlocked only after submitting.').isVisible()).toBe(true)

  // Auto-closing brackets disabled in exam mode
  await codeBox().fill('y = ')
  await codeBox().click()
  await page.keyboard.press('Control+End')
  await page.keyboard.type('(')
  const afterParen = await codeBox().textContent()
  expect(afterParen).toContain('y = (')
  expect(afterParen).not.toContain('y = ()')

  // Solve and submit exam exercise
  await codeBox().fill(
    'def product(numbers):\n    result = 1\n    for number in numbers:\n        result *= number\n    return result\n'
  )
  await button('Submit').click()
  await waitForStatus('Ready')

  const results = page.getByRole('tabpanel', { name: 'Tests' })
  await results.waitFor()
  expect(await codeBox().isVisible()).toBe(true)
  await button('View solution').click()
  await page.locator('.sample-code').waitFor()
  await button('Your code').click()
  await page.locator('.editor').evaluate(el => Promise.all(el.getAnimations().map(anim => anim.finished)))
  const submittedRects = await readLayoutRects()
  expect(submittedRects.editor).toEqual(learnRects.editor)
  expect(submittedRects.taskPane).toEqual(learnRects.taskPane)
  const examPassText = await results.textContent()
  expect(examPassText).toContain('Tests: 5 / 5 passed')
  expect(examPassText).toContain('Your result: 24')
  expect(examPassText).toContain('Expected: 24')
  expect(await page.getByText('Code locked').isVisible()).toBe(true)
  expect(await codeBox().getAttribute('contenteditable')).toBe('false')

  // Running code is unlocked after submission
  await button('Run').click()
  await waitForStatus('Ready')

  // New attempt loads a different exam exercise and unlocks editor again
  await button('New attempt').click()
  expect(await page.locator('h1').textContent()).toBe('Count positive numbers')
  expect(await codeBox().getAttribute('contenteditable')).toBe('true')
  expect(await button('Run').count()).toBe(0)
})

/** The saved progress, read from the app's own database. */
const savedProgress = () =>
  page.evaluate(async () => {
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      const req = indexedDB.open('studylus', 1)
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    })
    const progress = await new Promise<{
      items: Record<string, { slips?: number }>
      exams: Record<string, { submitted: boolean; passed: boolean }>
    }>((resolve, reject) => {
      const req = db.transaction('state', 'readonly').objectStore('state').get('learning-progress')
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    })
    db.close()
    return progress
  })

test('an exam that is stopped before its result is locked as failed and counts one slip', async () => {
  expect(await page.locator('h1').textContent()).toBe('Count positive numbers')
  await codeBox().fill('while True:\n    pass\n')
  await button('Submit').click()
  await waitForStatus('Checking …')
  await button('Stop').click()
  await waitForStatus('Ready')
  await page.getByText('Code locked').waitFor()
  await expect
    .poll(async () => {
      const { items, exams } = await savedProgress()
      return Object.entries(exams)
        .filter(([, exam]) => exam.submitted && !exam.passed)
        .map(([id]) => items[id]?.slips)
    })
    .toEqual([1])

  // Leave the exam open again for the next tests.
  await button('New attempt').click()
  expect(await codeBox().getAttribute('contenteditable')).toBe('true')
})

const coach = () => page.getByRole('complementary', { name: 'Coach' })
const gutterMarks = () => page.locator('.cm-coach-gutter .coach-mark').allTextContents()

async function check(code: string) {
  await codeBox().fill(code)
  await button('Check').click()
  await waitForStatus('Ready')
}

test('coach marks the line, gives hints one by one, and shows the failed test step by step', async () => {
  await button('Learn').click()
  await check('import os\n\n\ndef sum_list(numbers):\n    total = numbers[0]\n    for number in numbers[1:]:\n        total += number\n    return total\n')
  expect(await gutterMarks()).toEqual(['?!', '?'])
  expect(await coach().textContent()).toContain('This line asks for an item of an empty list.')
  expect(await coach().textContent()).not.toContain('Which test fails')

  const card = coach().getByRole('article').filter({ hasText: 'Mistake' })
  await card.getByRole('button', { name: 'Show hint 1 of 3' }).click()
  expect(await card.textContent()).toContain('Which test fails')
  expect(await card.textContent()).not.toContain('Begin with a value')

  // Another exercise and back: the opened hint stays open and is not offered, and paid for, a second time.
  await button('Next exercise').click()
  await page.getByRole('heading', { name: 'Double every number' }).waitFor()
  await button('Previous exercise').click()
  await page.getByRole('heading', { name: 'Sum of a list' }).waitFor()
  expect(await card.textContent()).toContain('Which test fails')
  expect(await card.getByRole('button', { name: 'Show hint 1 of 3' }).count()).toBe(0)
  await card.getByRole('button', { name: 'Show hint 2 of 3' }).waitFor()

  await card.getByRole('button', { name: 'Show steps' }).click()
  const steps = page.getByRole('tabpanel', { name: 'Steps' })
  await steps.getByText('Step 1 of 1', { exact: true }).waitFor()
  expect(await steps.textContent()).toContain('IndexError: list index out of range')
  expect(await page.locator('.cm-step-line').textContent()).toContain('numbers[0]')

  // Marks belong to the checked code only.
  await codeBox().press('Control+End')
  await page.keyboard.type('# x')
  await page.getByText('You have changed the code since this check.').waitFor()
  expect(await gutterMarks()).toEqual([])
  expect(await page.locator('.cm-step-line').count()).toBe(0)
})

test('coach praises correct code and the slider moves line and picture together', async () => {
  await check('def sum_list(numbers):\n    total = 0\n    for number in numbers:\n        total += number\n    return total\n')
  expect(await gutterMarks()).toEqual(['!'])
  await page.getByRole('tab', { name: 'Steps' }).click()
  const steps = page.getByRole('tabpanel', { name: 'Steps' })
  await steps.getByLabel('What to show').selectOption('sum_list([3, 7, -2])')
  await steps.getByRole('button', { name: 'Show steps' }).click()
  await steps.getByText('Step 1 of 10', { exact: true }).waitFor()
  expect(await page.locator('.cm-step-line').textContent()).toContain('total = 0')
  await steps.getByRole('slider').focus()
  await page.keyboard.press('ArrowRight')
  await steps.getByRole('button', { name: 'Next' }).click()
  await steps.getByRole('button', { name: 'Next' }).click()
  expect(await steps.textContent()).toContain('Line 3 runs next.')
  expect(await page.locator('.cm-step-line').textContent()).toContain('for number in numbers')
  expect(await page.locator('.diagram-arrows > path').count()).toBe(1)

  // Two-digit line numbers do not move the code.
  const codeLeft = async () => (await readLayoutRects()).codeContent!.x
  const before = await codeLeft()
  await steps.getByRole('slider').press('End')
  expect(await steps.textContent()).toContain('sum_list returns 8.')
  await codeBox().fill('\n'.repeat(12))
  expect(await codeLeft()).toBe(before)
})

test('coach finds the endless loop after the time limit', async () => {
  await check('def sum_list(numbers):\n    total = 0\n    index = 0\n    while index < len(numbers):\n        total += numbers[index]\n    return total\n')
  expect(await gutterMarks()).toEqual(['??'])
  expect(await coach().textContent()).toContain('This loop was still running when the time limit was reached.')
})

test('coach admits when it does not know the cause', async () => {
  await check('def sum_list(numbers):\n    return 8\n')
  expect(await coach().textContent()).toContain('The coach has no rule that explains the cause.')
  expect(await coach().textContent()).toContain('sum_list([5])')
  expect(await gutterMarks()).toEqual([])
})

test('syntax errors are underlined while typing in learn mode only', async () => {
  await codeBox().fill('def sum_list(numbers)\n    return 0\n')
  await page.locator('.cm-lintRange-error').first().waitFor()
  await button('Exam').click()
  await codeBox().fill('def product(numbers)\n    return 0\n')
  await page.waitForTimeout(1500)
  expect(await page.locator('.cm-lintRange-error').count()).toBe(0)
  await button('Learn').click()
})

const ordersExercise = 'content/python/kl-text-json-paths/04b-orders-module'

test('an exercise with several files shows file tabs, keeps read-only files closed and edits across tabs', async () => {
  const title: string = JSON.parse(readFileSync(`${ordersExercise}/exercise.json`, 'utf-8')).i18n.en.title
  // Single-file exercises have no tab bar at all.
  expect(await page.getByRole('tablist', { name: 'Files' }).count()).toBe(0)

  await page.getByRole('navigation', { name: 'Current view' }).getByRole('button', { name: 'Studylus', exact: true }).click()
  await openArea(page, 'Python')
  await row(page, 'Keep Learning').getByRole('button').click()
  await openStep(page.locator('[data-topic-id="python/kl-text-json-paths"]'), 'write')
  await goToExercise(page, title)
  await button('Go to code').click()
  const tabs = page.getByRole('tablist', { name: 'Files' })
  await tabs.waitFor()
  expect(await tabs.getByRole('tab').allTextContents()).toEqual(['main.py', 'orders.py', 'orders.jsonread only'])
  expect(await tabs.getByRole('tab', { selected: true }).textContent()).toBe('main.py')

  // The read-only file cannot be edited. The text says so, not only the look.
  await tabs.getByRole('tab', { name: /orders\.json/ }).click()
  expect(await codeBox().getAttribute('contenteditable')).toBe('false')
  const json = await codeBox().textContent()
  await codeBox().click()
  await page.keyboard.type('x')
  expect(await codeBox().textContent()).toBe(json)

  // "Go to code" also reaches locked code.
  await button('Show exercise large').click()
  await button('Go to code').click()
  expect(await codeBox().evaluate((element) => element === document.activeElement)).toBe(true)

  // An edit in an editable file survives tab switches, undo history included.
  await tabs.getByRole('tab', { name: 'orders.py' }).click()
  expect(await codeBox().getAttribute('contenteditable')).toBe('true')
  await codeBox().click()
  await page.keyboard.press('Control+End')
  await page.keyboard.type('\n# edited in orders')
  await tabs.getByRole('tab', { name: 'main.py' }).click()
  expect(await codeBox().textContent()).not.toContain('# edited in orders')
  await tabs.getByRole('tab', { name: 'orders.py' }).click()
  expect(await codeBox().textContent()).toContain('# edited in orders')

  // Arrow keys move between the tabs.
  await tabs.getByRole('tab', { selected: true }).focus()
  await page.keyboard.press('ArrowLeft')
  expect(await tabs.getByRole('tab', { selected: true }).textContent()).toBe('main.py')
  await page.keyboard.press('End')
  expect(await tabs.getByRole('tab', { selected: true }).textContent()).toContain('orders.json')
  await tabs.getByRole('tab', { name: 'orders.py' }).click()

  // Another exercise and back: the edit is still there. The other exercise has one file and no tab bar.
  await button('Previous exercise').click()
  await page.locator('h1', { hasNotText: title }).waitFor()
  expect(await page.getByRole('tablist', { name: 'Files' }).count()).toBe(0)
  await goToExercise(page, title)
  await tabs.waitFor()
  await tabs.getByRole('tab', { name: 'orders.py' }).click()
  expect(await codeBox().textContent()).toContain('# edited in orders')

  if (process.env.WORKSPACE_SHOT) await page.screenshot({ path: process.env.WORKSPACE_SHOT })
})

test('workspace loads everything locally without external requests or page errors', () => {
  expect(requests.filter((url) => !url.startsWith('app://') && !url.startsWith('file:'))).toEqual([])
  expect(problems).toEqual([])
})
