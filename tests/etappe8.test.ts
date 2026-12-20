import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { type ElectronApplication, type Page } from 'playwright-core'
import { afterAll, beforeAll, expect, test } from 'vitest'
import { openArea, openTopic, row, skipIntro, startElectron } from './start-electron'

const userDataDir = mkdtempSync(join(tmpdir(), 'studylus-etappe8-e2e-'))
const requests: string[] = []
const problems: string[] = []

let app: ElectronApplication
let page: Page

const button = (name: string) => page.getByRole('button', { name, exact: true })
const codeBox = () => page.getByRole('textbox', { name: 'Code' })
const waitForReady = () => page.getByRole('status').filter({ hasText: 'Ready' }).waitFor({ timeout: 90_000 })
const open = async (name: RegExp) => {
  await openTopic(page.locator('[data-topic-id="advanced/ml-regression"]'))
  await page.getByRole('button', { name }).click()
}

const plotCode = (title: string) => `import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression

model = LinearRegression().fit([[1], [2]], [3, 5])
fig, ax = plt.subplots()
ax.plot([1, 2], model.predict([[1], [2]]))
ax.set_title("${title}")
plt.show()
print("slope", round(model.coef_[0], 1))
`
const plotIsDrawn = () =>
  page.locator('.plot').first().evaluate((element) => {
    const canvas = element as HTMLCanvasElement
    const { data } = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height)
    return new Set(data).size > 2
  })

beforeAll(async () => {
  app = await startElectron(userDataDir)
  app.context().on('request', (request) => requests.push(request.url()))
  page = await app.firstWindow()
  page.setDefaultTimeout(10_000)
  page.on('pageerror', (error) => problems.push(String(error)))
  await skipIntro(page)
})

afterAll(async () => {
  await app?.close()
  rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
})

test('opens Advanced from the home page and shows the steps of a trained model', async () => {
  await openArea(page, 'Advanced')
  await page.getByRole('heading', { name: 'Advanced', exact: true }).waitFor()
  await row(page, 'Machine Learning').getByRole('button').click()
  await open(/Your first model/)
  await button('Explore step by step').click()
  // "Ready" shows before the recording starts, so wait for the slider of the recorded steps.
  await page.getByRole('slider').waitFor({ timeout: 90_000 })
  await waitForReady()
  await page.getByRole('slider').press('End')
  expect(await page.locator('.diagram').textContent()).toContain('coef_')
}, 120_000)

test('draws a Matplotlib plot in the lesson and clears it on the next run', async () => {
  await codeBox().fill(plotCode('Lesson'))
  await button('Run').click()
  await page.locator('.plot').waitFor({ timeout: 90_000 })
  await waitForReady()
  await expect.poll(plotIsDrawn).toBe(true)
  await codeBox().fill('print("no plot")')
  await button('Run').click()
  await page.getByText('no plot', { exact: true }).last().waitFor({ timeout: 90_000 })
  await waitForReady()
  expect(await page.locator('.plot').count()).toBe(0)
}, 120_000)

test('explains a wrong input shape, draws a plot and accepts the solution', async () => {
  await page.getByRole('navigation', { name: 'Current view' }).getByRole('button', { name: 'Machine Learning', exact: true }).click()
  await open(/Fix the input shape/)
  await button('Go to code').click()
  await button('Check').click()
  await page.getByRole('complementary', { name: 'Coach' }).getByText('one long row').waitFor({ timeout: 90_000 })
  await waitForReady()
  await codeBox().fill(plotCode('Exercise'))
  await button('Run').click()
  await page.locator('.plot').waitFor({ timeout: 90_000 })
  await waitForReady()
  await expect.poll(plotIsDrawn).toBe(true)
  await codeBox().fill(readFileSync('content/advanced/ml-regression/05-fix-input-shape/solution.py', 'utf8'))
  await button('Check').click()
  await page.getByText(/^Tests: (\d+) \/ \1 passed$/).first().waitFor({ timeout: 90_000 })
}, 180_000)

test('Maths has its own section, and Machine Learning recommends its topics first', async () => {
  await page.getByRole('button', { name: 'Studylus', exact: true }).click()
  await openArea(page, 'Maths')
  await page.getByRole('heading', { name: 'Maths', exact: true }).waitFor()
  await row(page, 'Introduction').getByRole('button').click()
  await page.locator('[data-topic-id="maths/vectors"]').waitFor()

  await page.getByRole('button', { name: 'Studylus', exact: true }).click()
  await openArea(page, 'Advanced')
  await row(page, 'Machine Learning').getByRole('button').click()
  await page.locator('[data-topic-id="advanced/ml-regression"]').getByRole('button').click()
  await page.locator('.prereq-note').getByRole('button', { name: 'Functions and straight lines', exact: true }).click()
  await page.locator('[data-topic-page="maths/functions-lines"]').waitFor()
  expect(await page.locator('.breadcrumb').textContent()).toContain('Maths')
}, 60_000)

test('needs no network and raises no page errors', () => {
  expect(requests.filter((url) => !url.startsWith('app://') && !url.startsWith('file:'))).toEqual([])
  expect(problems).toEqual([])
})
