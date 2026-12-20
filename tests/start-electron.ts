import { _electron, type ElectronApplication, type Locator, type Page } from 'playwright-core'

/**
 * Starts the built app with its own profile and a proxy that does not exist: the app has to work without internet.
 * `executablePath` is intentionally omitted so Playwright uses the installed Electron binary with its preload
 * (`loader.js`), which applies Playwright's Chromium switches and holds `app.whenReady()` until CDP auto-attach is set.
 */
export function startElectron(userDataDir: string, env: Record<string, string> = {}): Promise<ElectronApplication> {
  return _electron.launch({
    args: ['.', '--proxy-server=127.0.0.1:9', `--user-data-dir=${userDataDir}`],
    env: { ...process.env, ...env } as Record<string, string>
  })
}

/** Clicks "Next exercise" until the exercise with this title is open. */
export async function goToExercise(page: Page, title: string): Promise<void> {
  const heading = page.locator('h1.task-title')
  for (let current = await heading.textContent(); current !== title; current = await heading.textContent()) {
    await page.getByRole('button', { name: 'Next exercise', exact: true }).click()
    await page.locator('h1.task-title', { hasNotText: current! }).waitFor()
  }
}

/** A new profile opens the introduction. Most tests begin behind it, on the home screen. */
export async function skipIntro(page: Page): Promise<void> {
  await page.locator('h1').first().waitFor()
  const skip = page.getByRole('button', { name: 'Skip setup', exact: true })
  if (await skip.isVisible()) await skip.click()
  await page.getByRole('heading', { name: 'Studylus' }).waitFor()
}

export async function openLibrary(page: Page): Promise<void> {
  // The tile on the home screen, the breadcrumb everywhere else.
  await page.getByRole('button', { name: /^Library/ }).click()
  await page.getByRole('heading', { name: 'Library', exact: true }).waitFor()
}

/** Opens the page of a language, of Maths or of Advanced, from any page with the header. */
export async function openArea(page: Page, name: string): Promise<void> {
  await openLibrary(page)
  await page.getByRole('region', { name: 'Library' }).getByRole('button', { name, exact: true }).click()
}

/** A line in a list of topics, paths or steps. The whole line opens it. */
export const row = (page: Page, title: string): Locator =>
  page.locator('.course-row', { has: page.getByRole('heading', { name: title, exact: true }) })

export async function openTopic(topic: Locator): Promise<void> {
  await topic.getByRole('button').click()
  await topic.page().locator('[data-topic-page]').waitFor()
}

/** From a path: opens the topic, then its first open step of this phase. */
export async function openStep(topic: Locator, phase: 'understand' | 'predict' | 'write' | 'prove'): Promise<void> {
  await openTopic(topic)
  const steps = topic.page().locator(`[data-phase="${phase}"] .course-row`)
  const open = steps.filter({ hasNot: topic.page().locator('.is-done') })
  await ((await open.count()) > 0 ? open : steps).first().getByRole('button').click()
}
