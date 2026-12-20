import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { type ElectronApplication, type Page } from 'playwright-core'
import { afterAll, beforeAll, expect, test } from 'vitest'
import { openLibrary, row, skipIntro, startElectron } from './start-electron'

const userDataDir = mkdtempSync(join(tmpdir(), 'studylus-mock-exam-e2e-'))
const problems: string[] = []

let app: ElectronApplication
let page: Page

const button = (name: string) => page.getByRole('button', { name, exact: true })
const codeBox = () => page.getByRole('textbox', { name: 'Code' })

beforeAll(async () => {
  app = await startElectron(userDataDir)
  page = await app.firstWindow()
  page.setDefaultTimeout(10_000)
  page.on('pageerror', (error) => problems.push(String(error)))
  await skipIntro(page)
})

afterAll(async () => {
  await app?.close()
  rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
})

test('a mock exam keeps the code of each task, grades all at once and earns XP', async () => {
  // Every language course has one in its Library tile, Maths has none.
  await openLibrary(page)
  expect(await page.locator('[data-area-card="maths"]').getByText('Mock exam').count()).toBe(0)
  await page.locator('[data-area-card="javascript"]').getByRole('button', { name: /^Mock exam/ }).click()
  await button('No timer').click()
  await button('Start exam').click()
  await button('Go to code').click()

  const tabs = page.getByRole('tablist', { name: 'Exam tasks' }).getByRole('tab')
  expect(await tabs.count()).toBe(5)
  // Exam mode: nothing runs before handing in.
  expect(await button('Run').count()).toBe(0)

  await codeBox().click()
  await page.keyboard.press('Control+End')
  await page.keyboard.type('\n// mine')
  await tabs.nth(1).click()
  expect(await codeBox().textContent()).not.toContain('// mine')
  await tabs.nth(0).click()
  expect(await codeBox().textContent()).toContain('// mine')

  // Leaving the page keeps the running exam.
  await button('Back').click()
  await row(page, 'Mock exam').getByText('An exam is running. Continue it').waitFor()
  await row(page, 'Mock exam').getByRole('button').click()
  expect(await codeBox().textContent()).toContain('// mine')

  await button('Hand in exam').click()
  await page.getByRole('dialog').getByRole('button', { name: 'Hand in exam', exact: true }).click()
  await button('New mock exam').waitFor({ timeout: 60_000 })
  expect(await page.locator('.action-bar .status-text').textContent()).toMatch(/^\d+ \/ 100 points$/)
  expect(await page.locator('.file-tab .tab-count').count()).toBe(5)
  expect(await codeBox().getAttribute('contenteditable')).toBe('false')
  await button('Sample solution').click()
  await page.getByRole('region', { name: 'Sample solution' }).waitFor()
  expect(await codeBox().isVisible()).toBe(false)
  await button('Your code').click()
  expect(await codeBox().textContent()).toContain('// mine')

  await button('New mock exam').click()
  await page.getByRole('heading', { name: 'Your last exams', exact: true }).waitFor()
  await button('Back').click()
  await row(page, 'Mock exam').getByText(/^Last result: \d+ of 100 points$/).waitFor()
  expect(problems).toEqual([])
}, 120_000)
