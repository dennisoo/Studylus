import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { type ElectronApplication, type Page } from 'playwright-core'
import { afterAll, beforeAll, expect, test } from 'vitest'
import { goToExercise, openTopic, row, skipIntro, startElectron } from './start-electron'

const userDataDir = mkdtempSync(join(tmpdir(), 'studylus-path-e2e-'))
const requests: string[] = []
const problems: string[] = []

let app: ElectronApplication
let page: Page

async function launchApp(): Promise<void> {
  app = await startElectron(userDataDir)
  app.context().on('request', (request) => requests.push(request.url()))
  page = await app.firstWindow()
  page.on('pageerror', (error) => problems.push(String(error)))
  await skipIntro(page)
  await page.getByRole('button', { name: /Complete Beginner/ }).click()
  await page.getByRole('heading', { name: 'Complete Beginner' }).waitFor()
}

const button = (name: string) => page.getByRole('button', { name, exact: true })
const codeBox = () => page.getByRole('textbox', { name: 'Code' })
const waitForReady = () => page.getByRole('status').filter({ hasText: 'Ready' }).waitFor()

beforeAll(async () => {
  await launchApp()
})

afterAll(async () => {
  await app?.close()
  rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
})

test('launches into Complete Beginner path with all 5 topics unmastered', async () => {
  expect(await page.getByText('0 of 5 topics mastered').isVisible()).toBe(true)
  const titles = await page.locator('[data-topic-id] .topic-title').allTextContents()
  expect(titles).toEqual(['Variables', 'Conditions', 'Loops', 'Functions', 'Lists'])
  expect(await page.locator('.topic-status').allTextContents()).not.toContain('Mastered')
})

test('walks through Understand lessons with reading stage, live diagram, and editable demo code', async () => {
  await button('Start learning').click()
  await page.getByRole('heading', { name: 'Names and values' }).waitFor()
  expect(await page.locator('.cm-editor').count()).toBe(0)
  expect(await page.getByText('Python reads your code from top to bottom').isVisible()).toBe(true)

  await button('Explore step by step').click()
  await page.locator('.diagram').waitFor()
  await waitForReady()

  // Steps auto-record, so Next step is primary and Show steps is hidden until code changes.
  expect(await button('Show steps').count()).toBe(0)
  expect(await button('Next step').isVisible()).toBe(true)
  expect(await button('Skip to next lesson').isVisible()).toBe(true)
  expect(await page.locator('.steps-note').textContent()).toContain('will bind price to 4')

  await button('Next step').click()
  expect(await page.locator('.cm-step-line').textContent()).toContain('count = 3')
  expect(await page.locator('.diagram').textContent()).toContain('4')

  // Flipping back to explanation and returning keeps interactive mode responsive.
  await button('Read explanation').click()
  await button('Explore step by step').waitFor()
  expect(await page.locator('.cm-editor').count()).toBe(0)
  await button('Explore step by step').click()
  await page.locator('.diagram').waitFor()
  await waitForReady()

  // Editing the demo code reveals Show steps, and re-recording updates the diagram and note.
  await codeBox().fill('price = 4\ncount = 5\ntotal = price * count\nprint(total)\n')
  await button('Show steps').click()
  await waitForReady()
  await page.getByRole('slider').press('End')
  expect(await page.locator('.steps-note').textContent()).toContain('Edited code')
  expect(await page.locator('.diagram').textContent()).toContain('20')

  await button('Reset').click()
  await waitForReady()
  expect(await codeBox().textContent()).toContain('count = 3')

  // Reaching the final step elevates Mark understood & continue in the top bar.
  await page.getByRole('slider').press('End')
  expect(await button('Skip to next lesson').count()).toBe(0)
  await button('Mark understood & continue').click()

  // Lesson 2 introduces int, str, and input() before Predict and Write exercises use them.
  await page.getByRole('heading', { name: 'Text, numbers, and input' }).waitFor()
  expect(await page.getByRole('heading', { name: 'Numbers (int) vs. text (str)' }).isVisible()).toBe(true)
  await button('Explore step by step').click()
  await page.locator('.diagram').waitFor()
  await waitForReady()
  expect(await button('Skip to Predict').isVisible()).toBe(true)
  await page.getByRole('slider').press('End')
  expect(await button('Skip to Predict').count()).toBe(0)
  await button('Mark understood & continue').click()

  await page.getByRole('heading', { name: 'Reassigning a name' }).waitFor()
})

test('predict phase locks output until checked, handles wrong guess, and advances on right guess', async () => {
  expect(
    await page.getByText('Submit your prediction first to see the actual output and step-by-step trace.').isVisible()
  ).toBe(true)

  const prediction = page.getByLabel('Your prediction')
  await prediction.fill('10\n12')
  await button('Check prediction').click()
  await page.getByText('Not quite').waitFor()
  await page.locator('.diagram').waitFor()
  await waitForReady()
  expect(await button('Show steps').count()).toBe(0)

  await button('Try again').click()
  await prediction.fill('10\n6')
  await button('Check prediction').click()
  await page.getByText('Correct').waitFor()
  await button('Continue').click()

  await page.getByRole('heading', { name: 'Text vs. numbers' }).waitFor()
  await page.getByLabel('Your prediction').fill('34\n7')
  await button('Check prediction').click()
  await page.getByText('Correct').waitFor()
  await button('Continue').click()

  await page.getByRole('heading', { name: 'Personal greeting' }).waitFor()
})

test('program Write and Fix exercises check output, show coach feedback, and reveal sample solution only after passing', async () => {
  // Empty run on a program exercise does not give a function hint.
  await button('Go to code').click()
  await codeBox().fill('x = 1\n')
  await button('Run').click()
  await waitForReady()
  const outputPanel = page.getByRole('tabpanel', { name: 'Output' })
  expect(await outputPanel.textContent()).toContain('Use print(...) to show text on the screen.')
  expect(await outputPanel.textContent()).not.toContain('Defining a function')

  await codeBox().fill('name = input()\nprint(f"Hello, {name}!")\n')
  await button('Check').click()
  await waitForReady()
  expect(await page.getByRole('tabpanel', { name: 'Tests' }).textContent()).toContain('Tests: 3 / 3 passed')

  // Open the fix task in Variables.
  await goToExercise(page, 'Fix the total line')
  await page.getByRole('heading', { name: 'Fix the total line' }).waitFor()
  expect(await page.locator('.fix-badge').textContent()).toBe('Fix the bug')
  expect(await button('Sample solution').count()).toBe(0)

  await button('Check').click()
  await waitForReady()
  expect(await page.getByRole('complementary', { name: 'Coach' }).textContent()).toContain(
    'This line joins text and a number with +.'
  )

  await codeBox().fill('price = int(input())\ncount = int(input())\ntotal = price * count\nprint("Total: " + str(total))\n')
  await button('Check').click()
  await waitForReady()
  expect(await page.getByRole('tabpanel', { name: 'Tests' }).textContent()).toContain('Tests: 3 / 3 passed')

  await button('Sample solution').click()
  expect(await page.getByRole('region', { name: 'Sample solution' }).textContent()).toContain('print("Total: " + str(total))')
  expect(await codeBox().count()).toBe(0)
  await button('Your code').click()
  await codeBox().waitFor()
})

test('passing a Prove exam masters the topic and IndexedDB persists progress across app restart', async () => {
  await page.getByRole('navigation', { name: 'Learning phases' }).getByRole('button', { name: 'Prove' }).click()
  await page.getByRole('heading', { name: 'Rectangle perimeter' }).waitFor()
  expect(await page.locator('.exam-badge').textContent()).toBe('Exam mode · No aids')

  await codeBox().fill('width = int(input())\nheight = int(input())\nprint(2 * (width + height))\n')
  await button('Submit').click()
  await waitForReady()
  expect(await page.locator('.exam-badge').textContent()).toBe('Submitted · Passed')

  await button('Path').click()
  await page.getByRole('heading', { name: 'Complete Beginner' }).waitFor()
  expect(await page.getByText('1 of 5 topics mastered').isVisible()).toBe(true)
  expect(await row(page, 'Variables').locator('.topic-status').textContent()).toBe(
    'Mastered'
  )

  // Allow queued IndexedDB transaction to flush, then restart Electron with the same userDataDir.
  await page.waitForTimeout(250)
  await app.close()
  await launchApp()

  await page.getByText('1 of 5 topics mastered').waitFor({ timeout: 5000 })
  expect(await page.getByText('1 of 5 topics mastered').isVisible()).toBe(true)
  expect(await row(page, 'Variables').locator('.topic-status').textContent()).toBe(
    'Mastered'
  )
  expect(await button('Continue').isVisible()).toBe(true)
})

test('marking a topic understood skips it cleanly, persists across restart, and stays distinct from mastered', async () => {
  // Functions, because the restart below opens a new page.
  const conditions = () => row(page, 'Conditions')
  const prove = () => page.locator('[data-phase="prove"]')
  await openTopic(conditions())
  await button('Mark as understood').click({ timeout: 5000 })
  await button('Mark as open').waitFor()
  expect(await page.locator('.course-side').textContent()).toContain('Understood')
  expect(await prove().textContent()).toContain('Skipped')

  await button('Complete Beginner').click()
  expect(await conditions().locator('.topic-status').textContent({ timeout: 5000 })).toBe('Understood')
  expect(await page.getByText('1 mastered, 1 marked understood (of 5 topics)').isVisible()).toBe(true)

  // Persists across Electron restart and Continue skips straight to Loops.
  await page.waitForTimeout(250)
  await app.close()
  await launchApp()

  await page.getByText('1 mastered, 1 marked understood (of 5 topics)').waitFor({ timeout: 5000 })
  expect(await conditions().locator('.topic-status').textContent({ timeout: 5000 })).toBe('Understood')

  await button('Continue').click({ timeout: 5000 })
  await page.getByRole('heading', { name: 'Repeating with a counter' }).waitFor({ timeout: 5000 })

  // Reopening restores the topic to open.
  await button('Path').click({ timeout: 5000 })
  await page.getByRole('heading', { name: 'Complete Beginner' }).waitFor({ timeout: 5000 })
  await openTopic(conditions())
  await button('Mark as open').click({ timeout: 5000 })
  await button('Mark as understood').waitFor()
  expect(await page.locator('.course-side').textContent()).not.toContain('Understood')
  expect(await prove().textContent()).toContain('Open')
})

test('path journey makes no external requests or page errors', () => {
  expect(requests.filter((url) => !url.startsWith('app://') && !url.startsWith('file:'))).toEqual([])
  expect(problems).toEqual([])
})
