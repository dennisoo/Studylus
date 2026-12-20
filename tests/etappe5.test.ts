import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { type ElectronApplication, type Page } from 'playwright-core'
import { afterAll, beforeAll, expect, test } from 'vitest'
import { openArea, openLibrary, openStep, openTopic, row, skipIntro, startElectron } from './start-electron'

const userDataDir = mkdtempSync(join(tmpdir(), 'studylus-etappe5-e2e-'))
const requests: string[] = []
const problems: string[] = []

let app: ElectronApplication
let page: Page

const button = (name: string) => page.getByRole('button', { name, exact: true })
const navCrumb = (name: string) =>
  page.getByRole('navigation', { name: 'Current view' }).getByRole('button', { name, exact: true })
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

/** The app always starts on the home screen, also with saved progress. */
async function reloadToKeepLearning() {
  await page.reload()
  await button('Continue').waitFor()
  await openLibrary(page)
  await page.locator('[data-area-card="python"]').getByRole('button', { name: /Keep Learning/ }).click()
  await page.getByRole('heading', { name: 'Keep Learning' }).waitFor()
}

test('opens Keep Learning topic map with its groups, one click per topic, and clickable breadcrumbs', async () => {
  await openLibrary(page)
  const stage = (id: string) => page.locator(`[data-stage="${id}"]`)
  const pythonCard = page.locator('[data-area-card="python"]')
  // Python, JavaScript, Lean and Maths. What belongs to no language has its own boxes above them.
  expect(await page.locator('[data-area-card]').count()).toBe(4)
  expect(await stage('complete-beginner').getByRole('button', { name: 'Variables', exact: true }).isVisible()).toBe(true)
  expect(await stage('intermediate').getByRole('button', { name: 'Recursion', exact: true }).isVisible()).toBe(true)
  expect(await stage('advanced').getByRole('button', { name: /Machine Learning/ }).isVisible()).toBe(true)
  expect(await stage('advanced').textContent()).toContain('Planned')
  expect(await pythonCard.textContent()).toContain('Learn Syntax')
  expect(await pythonCard.textContent()).toContain('Keep Learning')
  expect(await pythonCard.textContent()).not.toContain('Complete Beginner')

  await stage('intermediate').getByRole('button', { name: 'Recursion', exact: true }).click()
  await page.locator('[data-topic-page="intermediate/recursion"]').waitFor()
  await navCrumb('Studylus').click()
  await page.getByRole('heading', { name: 'Studylus' }).waitFor()

  await openArea(page, 'Python')
  await page.getByRole('heading', { name: 'Python' }).waitFor()
  await row(page, 'Keep Learning').getByRole('button').click()
  await page.getByRole('heading', { name: 'Keep Learning' }).waitFor()

  expect(await page.evaluate(() => Math.round(document.querySelector('.toolbar')!.getBoundingClientRect().height))).toBe(52)
  expect(await page.getByRole('heading', { name: 'Standard library & idioms' }).isVisible()).toBe(true)
  expect(await page.getByRole('heading', { name: 'Everyday libraries' }).isVisible()).toBe(true)
  expect(await page.getByRole('region', { name: 'Up next' }).isVisible()).toBe(true)

  const rows = page.locator('.course-row')
  expect(await rows.count()).toBeGreaterThan(10)
  expect(await rows.getByRole('button').count()).toBe(await rows.count())
  expect(await page.evaluate(() => document.querySelector('.course')!.scrollWidth <= document.querySelector('.course')!.clientWidth)).toBe(true)
  expect(await page.getByRole('heading', { name: 'NumPy arrays & vectorization' }).isVisible()).toBe(true)
  expect(await page.getByRole('heading', { name: 'Collections & itertools' }).isVisible()).toBe(true)
})

test('completing exercises shows Up next suggestions and mastering schedules spaced review', async () => {
  const collectionsCard = page.locator('[data-topic-id="python/kl-collections"]')
  await openStep(collectionsCard, 'write')
  await page.getByRole('heading', { name: 'Top k frequent words' }).waitFor()

  await button('Go to code').click()
  await codeBox().fill(
    'from collections import Counter\n\n\ndef top_k_words(words, k):\n    if k <= 0:\n        return []\n    counts = Counter(words)\n    ranked = sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))\n    return [word for word, _ in ranked[:k]]\n'
  )
  await button('Check').click()
  await waitForReady()
  expect(await page.locator('.next-suggestion-card').textContent()).toContain('Up next')

  // Master Collections & itertools via Prove and verify review banner + Up next card.
  await page.getByRole('navigation', { name: 'Learning phases' }).getByRole('button', { name: 'Prove' }).click()
  await page.getByRole('heading', { name: 'Bounded recent items window' }).waitFor()
  await codeBox().fill(
    'from collections import deque\n\n\ndef recent_window(items, limit):\n    if limit <= 0:\n        return []\n    return list(deque(items, maxlen=limit))\n'
  )
  await button('Submit').click()
  await waitForReady()
  expect(await page.locator('.card-review-banner').textContent()).toContain('Solid')
  expect(await page.locator('.card-review-banner').textContent()).toContain('Comes back in 2 days')
  expect(await page.locator('.next-suggestion-card').textContent()).toContain('Up next')

  await button('Path').click()
  await page.getByRole('heading', { name: 'Keep Learning' }).waitFor()
  expect(await collectionsCard.locator('.topic-status').textContent()).toBe('Mastered')
})

test('loads NumPy offline in the worker for lesson step visualization and Write tests', async () => {
  const pandasCard = page.locator('[data-topic-id="python/kl-pandas"]')
  await openTopic(pandasCard)
  expect(await page.locator('.prereq-note').textContent()).toContain('Recommended first: NumPy arrays & vectorization')
  await navCrumb('Keep Learning').click()

  const numpyCard = page.locator('[data-topic-id="python/kl-numpy"]')
  await openStep(numpyCard, 'understand')
  await page.getByRole('heading', { name: 'Vectorized arrays, boolean masks, and slice views' }).waitFor()
  await button('Explore step by step').click()
  await page.locator('.diagram').waitFor({ timeout: 30_000 })
  await waitForReady()
  await page.getByRole('slider').press('End')
  expect(await page.locator('.diagram').textContent()).toContain('ndarray (4,)')

  await button('Path').click()
  await page.getByRole('heading', { name: 'Keep Learning' }).waitFor()
  await openStep(numpyCard, 'write')
  await page.getByRole('heading', { name: 'Convert Celsius to Fahrenheit' }).waitFor()

  await button('Go to code').click()
  await codeBox().fill(
    'import numpy as np\n\n\ndef to_fahrenheit(celsius):\n    arr = np.asarray(celsius, dtype=float)\n    return (arr * 9 / 5 + 32).tolist()\n'
  )
  await button('Check').click()
  await waitForReady()
  expect(await page.getByRole('tabpanel', { name: 'Tests' }).textContent()).toContain('Tests: 3 / 3 passed')
})

test('loads pandas offline in the worker and passes Write tests', async () => {
  await navCrumb('Keep Learning').click()
  await page.getByRole('heading', { name: 'Keep Learning' }).waitFor()
  const pandasCard = page.locator('[data-topic-id="python/kl-pandas"]')
  await openStep(pandasCard, 'write')
  await page.getByRole('heading', { name: 'Top scorers from DataFrame' }).waitFor()

  await button('Go to code').click()
  await codeBox().fill(
    'import pandas as pd\n\n\ndef top_scorers(rows, threshold):\n    if not rows:\n        return []\n    df = pd.DataFrame(rows)\n    filtered = df[df["score"] >= threshold]\n    ordered = filtered.sort_values(by=["score", "name"], ascending=[False, True])\n    return ordered["name"].tolist()\n'
  )
  await button('Check').click()
  await waitForReady()
  expect(await page.getByRole('tabpanel', { name: 'Tests' }).textContent()).toContain('Tests: 3 / 3 passed')
})

test('runs pytest in the worker, names the reason of a failed test, and checks the tests of the user', async () => {
  const solution = readFileSync('content/python/kl-pytest/04-test-leap-years/solution.py', 'utf8')
  const tests = page.getByRole('tabpanel', { name: 'Tests' })
  await navCrumb('Keep Learning').click()
  await openStep(page.locator('[data-topic-id="python/kl-pytest"]'), 'write')
  await page.getByRole('heading', { name: 'Test the shipping cost' }).waitFor()
  await button('Go to code').click()
  await codeBox().fill(
    'import pytest\n\n\ndef test_sum():\n    assert sum([2, 2]) == 5\n\n\nif __name__ == "__main__":\n    pytest.main(["-qq", __file__])\n'
  )
  await button('Run').click()
  await page.getByText('where 4 = sum([2, 2])').first().waitFor({ timeout: 30_000 })
  await waitForReady()

  await navCrumb('Keep Learning').click()
  const card = page.locator('[data-topic-id="python/kl-pytest"]')
  await openTopic(card)
  await page.getByRole('button', { name: /One test for all leap year rules/ }).click()
  await button('Go to code').click()
  await codeBox().fill(solution.replace(/@pytest[\s\S]*?\n\)\n/, ''))
  await button('Check').click()
  await waitForReady()
  expect(await tests.textContent()).toContain("fixture 'year' not found")
  await codeBox().fill(solution)
  await button('Check').click()
  await waitForReady()
  expect(await tests.textContent()).toContain('Tests: 7 / 7 passed')
})

test('loads Pydantic offline in the worker and explains a lost validator result', async () => {
  await navCrumb('Keep Learning').click()
  const card = page.locator('[data-topic-id="python/kl-pydantic"]')
  await openTopic(card)
  await page.getByRole('button', { name: /Fix the lost product code/ }).click()
  await button('Go to code').click()
  await button('Check').click()
  await page.getByRole('complementary', { name: 'Coach' }).getByText('then thrown away').waitFor({ timeout: 30_000 })
  await waitForReady()
  await codeBox().fill(readFileSync('content/python/kl-pydantic/05-fix-validator/solution.py', 'utf8'))
  await button('Check').click()
  await waitForReady()
  expect(await page.getByRole('tabpanel', { name: 'Tests' }).textContent()).toContain('Tests: 5 / 5 passed')
})

test('surfaces due topic reviews, rotates Prove exercise, and extends interval on passing review', async () => {
  // Backdate the Collections & itertools review in IndexedDB so it becomes due.
  await page.evaluate(async () => {
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      const req = indexedDB.open('studylus', 1)
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    })
    const current = await new Promise<Record<string, unknown>>((resolve, reject) => {
      const tx = db.transaction('state', 'readonly')
      const req = tx.objectStore('state').get('learning-progress')
      req.onsuccess = () => resolve(req.result as Record<string, unknown>)
      tx.onerror = () => reject(tx.error)
    })
    const reviews = current.reviews as Record<string, Record<string, unknown>>
    reviews['python/kl-collections'] = {
      ...reviews['python/kl-collections'],
      nextReviewAt: new Date(Date.now() - 86_400_000).toISOString()
    }
    current.activeArea = 'python'
    current.activePath = 'keep-learning'
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('state', 'readwrite')
      tx.objectStore('state').put(current, 'learning-progress')
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
    db.close()
  })

  await reloadToKeepLearning()

  const banner = page.getByRole('region', { name: 'Up next' })
  expect(await banner.textContent()).toContain('Due review')
  expect(await banner.textContent()).toContain('Collections & itertools')
  expect(await page.locator('[data-topic-id="python/kl-collections"] .topic-status').textContent()).toBe(
    'Review due'
  )

  await banner.getByRole('button', { name: 'Start review' }).click()
  // Rotated to the second Prove exercise (07-exam-merge-inventory).
  await page.getByRole('heading', { name: 'Merge inventory deltas' }).waitFor()
  expect(await page.locator('.exam-badge').textContent()).toBe('Topic review · No aids')

  await button('Go to code').click()
  await codeBox().fill(
    'from collections import Counter\n\n\ndef merge_inventory(batches):\n    totals = Counter()\n    for batch in batches:\n        totals.update(batch)\n    return {name: qty for name, qty in totals.items() if qty > 0}\n'
  )
  await button('Submit').click()
  await waitForReady()
  expect(await page.locator('.card-review-banner').textContent()).toContain('Solid')
  expect(await page.locator('.card-review-banner').textContent()).toContain('Comes back in 6 days')
  expect(await page.locator('.next-suggestion-card').textContent()).toContain('Up next')
})

test('surfaces Lesson updated indicator when completed version lags behind contentVersion and persists Mark as seen', async () => {
  await page.evaluate(async () => {
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      const req = indexedDB.open('studylus', 1)
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    })
    const current = await new Promise<Record<string, unknown>>((resolve, reject) => {
      const tx = db.transaction('state', 'readonly')
      const req = tx.objectStore('state').get('learning-progress')
      req.onsuccess = () => resolve(req.result as Record<string, unknown>)
      tx.onerror = () => reject(tx.error)
    })
    const items = (current.items as Record<string, Record<string, unknown>>) ?? {}
    items['python/kl-collections/01-understand'] = {
      completed: true,
      completedVersion: 0,
      attempts: 1
    }
    const seenVersions = { ...((current.seenVersions as Record<string, number>) ?? {}) }
    delete seenVersions['python/kl-collections/01-understand']
    current.items = items
    current.seenVersions = seenVersions
    current.activeArea = 'python'
    current.activePath = 'keep-learning'
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('state', 'readwrite')
      tx.objectStore('state').put(current, 'learning-progress')
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
    db.close()
  })

  await reloadToKeepLearning()

  const collectionsCard = page.locator('[data-topic-id="python/kl-collections"]')
  expect(await collectionsCard.textContent()).toContain('Updated')

  await openTopic(collectionsCard)
  await page.locator('.course-row', { hasText: 'Updated' }).getByRole('button').click()
  const banner = page.locator('.content-update-banner')
  await banner.waitFor()
  expect(await banner.textContent()).toContain('Lesson updated')

  await banner.getByRole('button', { name: 'Mark as seen', exact: true }).click()
  expect(await banner.count()).toBe(0)

  await button('Path').click()
  await page.getByRole('heading', { name: 'Keep Learning' }).waitFor()
  expect(await collectionsCard.textContent()).not.toContain('Updated')

  await reloadToKeepLearning()
  expect(await collectionsCard.textContent()).not.toContain('Updated')
})

test('etappe 5 flows run completely offline with zero external requests or page errors', () => {
  expect(requests.filter((url) => !url.startsWith('app://') && !url.startsWith('file:'))).toEqual([])
  expect(problems).toEqual([])
})
