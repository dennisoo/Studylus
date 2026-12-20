import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { type ElectronApplication, type Page } from 'playwright-core'
import { afterAll, afterEach, beforeAll, expect, test } from 'vitest'
import { createEmptyProgress, serializeProgress } from '../src/shared/progress'
import { goToExercise, openLibrary, startElectron } from './start-electron'

const userDataDir = mkdtempSync(join(tmpdir(), 'studylus-flow-e2e-'))
let app: ElectronApplication
let page: Page
const problems: string[] = []

async function launch() {
  app = await startElectron(userDataDir)
  page = await app.firstWindow()
  page.on('pageerror', (error) => problems.push(String(error)))
  page.on('console', (message) => message.type() === 'error' && problems.push(message.text()))
}

const button = (name: string | RegExp) => page.getByRole('button', { name, exact: true })
const heading = (name: string) => page.getByRole('heading', { name, exact: true })
const result = () => page.locator('.pass-panel')
const focused = () => page.evaluate(() => document.activeElement?.textContent?.trim())
const solution = (name: string) => readFileSync(`content/python/functions/${name}/solution.py`, 'utf8')

async function submit(buttonName: string, code: string) {
  await page.getByRole('textbox', { name: 'Code', exact: true }).fill(code)
  await button(buttonName).click()
}

beforeAll(launch, 60_000)
afterEach(() => expect(problems).toEqual([]))
afterAll(async () => {
  await app.close()
  rmSync(userDataDir, { recursive: true, force: true })
})

test('a new learner gets from the introduction straight into the first lesson', async () => {
  await heading('Where do you want to start?').waitFor()
  await button(/I am new to coding/).click()
  await button('Next').click()
  // Back is gone on the first page: the focus moves to the main button instead of dropping.
  await button('Back').click()
  await heading('Where do you want to start?').waitFor()
  expect(await focused()).toBe('Next')
  await button('Next').click()
  await button('Next').click()
  await button('Start the first lesson').click()
  await heading('Names and values').waitFor()
  await button('Studylus').click()
  await heading('Names and values').waitFor()
  expect(await button('Start').or(button('Continue')).count()).toBe(1)
})

test('a failed check costs one rank, and the rank appears only after passing', async () => {
  await openLibrary(page)
  await page.getByRole('region', { name: 'Library' }).getByRole('button', { name: 'Functions', exact: true }).click()
  await button('Clamp a number').click()
  await button('Go to code').click()
  await button('Check').click()
  await page.locator('.bottom-tab', { hasText: '0/5' }).waitFor()
  expect(await result().count()).toBe(0)
  // Check was disabled while the tests ran: the focus comes back to it.
  await page.waitForFunction(() => document.activeElement?.textContent?.trim() === 'Check')
  await submit('Check', solution('04-clamp'))
  await result().getByRole('img', { name: 'Rank A' }).waitFor()
  await page.waitForFunction(() => document.activeElement?.closest('.pass-panel') !== null)
  expect(await result().getByRole('button').evaluate((element) => element === document.activeElement)).toBe(true)
  expect(await result().textContent()).toContain('+60 XP')
  // The bar is there from the start and ends on the real XP: 60 for the A, no other exercise passed yet.
  await page.waitForFunction(() => document.querySelector('.rank-xp-foot small')?.textContent === '60 XP', null, { timeout: 5000 })
  expect(await result().locator('.rank-level').textContent()).toBe('Bit')
}, 60_000)

test('proving a topic completes it and leads on to the next one', async () => {
  await button('Functions').click()
  expect(await page.locator('.course-list').getByRole('img', { name: 'Rank A' }).count()).toBe(1)
  await button('Larger of two numbers').click()
  await goToExercise(page, 'Larger of two numbers')
  if (await button('Go to code').isVisible()) await button('Go to code').click()
  await submit('Submit', solution('07-exam-larger'))
  await result().getByRole('img', { name: 'Rank SS' }).waitFor()
  await result().getByRole('button').click()
  await heading('Functions complete').waitFor()
  await button('Continue with Variables').click()
  await heading('Names and values').waitFor()
}, 60_000)

test('name, picture, ranks and the home screen survive a restart', async () => {
  await button('Studylus').click()
  await button('Change picture').click()
  await button('Fox').click()
  await button('Red').click()
  await page.locator('.modal input[type="file"]').setInputFiles('resources/icon.png')
  await page.getByRole('button', { name: 'Your own picture', exact: true, pressed: true }).waitFor()
  await button('Close').click()
  const picture = () => page.locator('.profile-picture img[src^="data:image/webp"]')
  await picture().waitFor()
  const name = () => page.locator('.home-profile input:not([type="file"])')
  await name().fill('Kim')
  await name().press('Enter')
  await page.waitForTimeout(300)
  await app.close()
  await launch()
  await button('Continue').waitFor()
  await picture().waitFor()
  expect(await picture().evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(256)
  expect(await page.locator('.profile-picture .picture').evaluate((box) => getComputedStyle(box).backgroundColor)).toBe('rgb(184, 74, 82)')
  expect(await name().inputValue()).toBe('Kim')
  expect(await page.locator('.home-ranks').getByRole('img').count()).toBe(2)
}, 60_000)

test('an imported name replaces the shown one and is not overwritten by the next blur', async () => {
  const file = join(userDataDir, 'import.json')
  writeFileSync(file, serializeProgress({ ...createEmptyProgress(), profile: { name: 'Imported', introSeen: true } }))
  await app.evaluate(({ dialog }, path) => {
    dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [path] })
  }, file)
  const name = () => page.locator('.home-profile input:not([type="file"])')
  expect(await name().inputValue()).toBe('Kim')
  await button('Settings').click()
  await button('Import progress').click()
  await page.getByText('Progress imported.').waitFor()
  expect(await name().inputValue()).toBe('Imported')
  await button('Close').click()
  await name().focus()
  await name().blur()
  expect(await name().inputValue()).toBe('Imported')
}, 60_000)

test('every page between home and a step has a button one level up', async () => {
  const up = (to: string) => button(`Back to ${to}`).click()
  const inLibrary = (name: string) => page.getByRole('region', { name: 'Library' }).getByRole('button', { name, exact: true })
  await openLibrary(page)
  await inLibrary('Functions').click()
  await up('Complete Beginner')
  await up('Library')
  await inLibrary('Python').click()
  await up('Library')
  await up('Home')
  await page.locator('.home-tile strong', { hasText: 'Flashcards' }).click()
  await up('Python')
  await up('Library')
  await up('Home')
  await page.locator('.home-tile strong', { hasText: 'Puzzles' }).click()
  await up('Python')
  await button('Back to Library').waitFor()
}, 60_000)
