import { readFileSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { type ElectronApplication, type Page } from 'playwright-core'
import { afterAll, beforeAll, expect, test } from 'vitest'
import { openArea, openStep, row, skipIntro, startElectron } from './start-electron'

const userDataDir = mkdtempSync(join(tmpdir(), 'studylus-lean-e2e-'))
const emptyElanHome = mkdtempSync(join(tmpdir(), 'studylus-no-elan-'))
const setupDataDir = mkdtempSync(join(tmpdir(), 'studylus-lean-setup-'))
const exerciseDir = join('content', 'lean', 'fp-getting-started', '03-sign-label')
const solution = readFileSync(join(exerciseDir, 'solution.lean'), 'utf8')

let app: ElectronApplication
let page: Page

const button = (name: string) => page.getByRole('button', { name, exact: true })
const codeBox = () => page.getByRole('textbox', { name: 'Code' })
const coach = () => page.getByRole('complementary', { name: 'Coach' })
const waitForReady = () => page.getByRole('status').filter({ hasText: 'Ready' }).waitFor({ timeout: 30_000 })

beforeAll(async () => {
  app = await startElectron(userDataDir)
  page = await app.firstWindow()
  await skipIntro(page)
}, 60_000)

afterAll(async () => {
  await app?.close()
  for (const dir of [userDataDir, emptyElanHome, setupDataDir]) rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
})

test('opens the first Lean exercise; starter runs and fails the tests, the solution passes', async () => {
  await openArea(page, 'Lean')
  await page.getByRole('heading', { name: 'Lean' }).waitFor()
  await row(page, 'Functional Programming').getByRole('button').click()
  await page.getByRole('heading', { name: 'Functional Programming' }).waitFor()
  await openStep(page.locator('[data-topic-id="lean/fp-getting-started"]'), 'write')
  await page.getByRole('heading', { name: 'Label the sign of a number' }).waitFor()

  await button('Go to code').click()
  await button('Run').click()
  await waitForReady()
  await button('Check').click()
  await waitForReady()
  expect(await page.getByRole('tabpanel', { name: 'Tests' }).textContent()).toMatch(/Tests: 0 \/ \d+ passed/)

  await codeBox().fill(solution)
  await button('Check').click()
  await waitForReady()
  const passed = page.getByRole('tabpanel', { name: 'Tests' }).getByText(/Tests: (\d+) \/ \1 passed/)
  await passed.waitFor()
  await coach().getByText('All tests passed. The coach has nothing to add.').waitFor()
  expect(await codeBox().isVisible()).toBe(true)
  expect(await page.locator('.sample-code').count()).toBe(0)
  await button('View solution').click()
  await page.locator('.sample-code').waitFor()
  await coach().getByRole('button', { name: 'View your code' }).click()
  expect(await codeBox().isVisible()).toBe(true)
})

test('shows a Lean error with its line number', async () => {
  await codeBox().fill('def x : Nat := 1\n#eval x + "a"\n')
  await button('Run').click()
  await waitForReady()
  await page.locator('#panel-output pre', { hasText: '[line 2] Error' }).waitFor()
})

test('Stop ends code that runs long and the app stays usable', async () => {
  await codeBox().fill('partial def loop (n : Nat) : Nat := loop (n + 1)\n#eval loop 0\n')
  await button('Run').click()
  await expect.poll(() => button('Stop').isEnabled(), { timeout: 10_000 }).toBe(true)
  await button('Stop').click()
  await waitForReady()
  await page.locator('#panel-output pre', { hasText: '[Stopped]' }).waitFor()

  await codeBox().fill('#eval 1 + 1\n')
  await button('Run').click()
  await page.locator('#panel-output pre', { hasText: '2' }).waitFor()
})

test('a Lean flashcard is checked and rated, and the puzzles open', async () => {
  await openArea(page, 'Lean')
  await row(page, 'Flashcards').getByRole('button').click()
  await page.getByText('30 short implementation drills · 30 due for review').waitFor()
  await page.getByRole('button', { name: /Join fragments with dashes/ }).click()
  await page.getByRole('heading', { name: 'Join fragments with dashes' }).waitFor()
  await codeBox().fill(readFileSync(join('content', 'lean', 'cards', '18-join-dashes', 'solution.lean'), 'utf8'))
  await button('Check').click()
  await waitForReady()
  await page.locator('.card-review-banner', { hasText: 'Solid' }).waitFor()

  await openArea(page, 'Lean')
  await row(page, 'Puzzles').getByRole('button').click()
  await page.getByRole('group', { name: 'Kind of puzzle' }).getByRole('button', { name: 'Simulation' }).click()
  await row(page, 'Guide a corridor robot').getByRole('button').click()
  await page.getByRole('heading', { name: 'Guide a corridor robot' }).waitFor()
})

test('without Lean installed the course offers the setup dialog', async () => {
  const other = await startElectron(setupDataDir, { ELAN_HOME: emptyElanHome })
  try {
    const window = await other.firstWindow()
    await skipIntro(window)
    await openArea(window, 'Lean')
    const dialog = window.getByRole('dialog', { name: 'Set up Lean 4.27.0' })
    await dialog.waitFor({ timeout: 30_000 })
    expect(await dialog.getByRole('button', { name: 'Install Lean 4.27.0', exact: true }).isEnabled()).toBe(true)
    expect(await dialog.getByRole('button', { name: 'Later', exact: true }).isVisible()).toBe(true)
    // "Check again" only appears after an install attempt, which this test must not start.
    await dialog.getByRole('button', { name: 'Later', exact: true }).click()
    await dialog.waitFor({ state: 'hidden' })
  } finally {
    await other.close()
  }
}, 90_000)
