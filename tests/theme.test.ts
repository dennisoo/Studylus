import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { type ElectronApplication, type Page } from 'playwright-core'
import { afterAll, beforeAll, expect, test } from 'vitest'
import { openStep, skipIntro, startElectron } from './start-electron'

const userDataDir = mkdtempSync(join(tmpdir(), 'studylus-theme-e2e-'))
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
  await openStep(page.locator('[data-topic-id]').first(), 'write')
  await page.locator('.cm-editor').waitFor({ state: 'attached' })
}

const themeButton = (name: 'System' | 'Light' | 'Dark') =>
  page.getByRole('group', { name: 'Color theme' }).getByRole('button', { name, exact: true })
const button = (name: string) => page.getByRole('button', { name, exact: true })
/** The theme is chosen in the settings window, above whatever is open. */
const choose = async (name: 'Light' | 'Dark') => {
  await button('Settings').click()
  await themeButton(name).click()
  expect(await themeButton(name).getAttribute('aria-pressed')).toBe('true')
  await button('Close').click()
}

beforeAll(async () => {
  await launchApp()
  await page.getByRole('button', { name: 'Go to code', exact: true }).click()
})

afterAll(async () => {
  await app?.close()
  rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
})

test('defaults to System preference', async () => {
  await button('Settings').click()
  expect(await themeButton('System').getAttribute('aria-pressed')).toBe('true')
  await button('Close').click()
})

test('switches between Light and Dark live without resetting editor content', async () => {
  const editorTextbox = page.getByRole('textbox', { name: 'Code' })
  const customCode = 'x = 42\nprint(x != 0)\n'
  await editorTextbox.fill(customCode)

  await choose('Light')
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'light')
  const lightEditorClass = await page.locator('.cm-editor').getAttribute('class')

  await choose('Dark')
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark')

  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(42, 45, 46)')
  expect(await page.evaluate(() => getComputedStyle(document.querySelector('.cm-editor')!).backgroundColor)).toBe(
    'rgb(23, 25, 26)'
  )

  const darkEditorClass = await page.locator('.cm-editor').getAttribute('class')
  expect(darkEditorClass).not.toBe(lightEditorClass)
  const darkActiveLineBg = await page.evaluate(
    () => getComputedStyle(document.querySelector('.cm-activeLine')!).backgroundColor
  )
  expect(darkActiveLineBg).toMatch(/^rgba\([^,]+,[^,]+,[^,]+,\s*0\.\d+\)$/)

  await choose('Light')
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'light')
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(230, 233, 233)')
  const lightActiveLineBg = await page.evaluate(
    () => getComputedStyle(document.querySelector('.cm-activeLine')!).backgroundColor
  )
  expect(lightActiveLineBg).toMatch(/^rgba\([^,]+,[^,]+,[^,]+,\s*0\.\d+\)$/)
  expect(await editorTextbox.textContent()).toContain('x = 42')
  expect(await editorTextbox.textContent()).toContain('print(x != 0)')
})

test('loads bundled JetBrains Mono locally and disables ligatures in the editor', async () => {
  const fontInfo = await page.evaluate(async () => {
    await document.fonts.ready
    const faces = Array.from(document.fonts)
      .filter((font) => font.family.includes('JetBrains Mono'))
      .map((font) => font.status)
    const ligatures = getComputedStyle(document.querySelector('.cm-editor')!).fontVariantLigatures
    return { faces, ligatures }
  })

  expect(fontInfo.faces).toContain('loaded')
  expect(fontInfo.ligatures).toBe('none')
})

test('persists chosen theme across an app restart', async () => {
  await choose('Dark')
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark')

  await app.close()
  await launchApp()

  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark')
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(42, 45, 46)')
})

test('loads everything locally without external requests or page errors', () => {
  expect(requests.filter((url) => !url.startsWith('app://') && !url.startsWith('file:'))).toEqual([])
  expect(problems).toEqual([])
})
