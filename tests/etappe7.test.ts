import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { type ElectronApplication, type Page } from 'playwright-core'
import { afterAll, beforeAll, expect, test } from 'vitest'
import { goToExercise, openArea, openStep, openTopic, row, skipIntro, startElectron } from './start-electron'

const userDataDir = mkdtempSync(join(tmpdir(), 'studylus-etappe7-e2e-'))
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
  page.setDefaultTimeout(10_000)
  page.on('pageerror', (error) => problems.push(String(error)))
  await skipIntro(page)
})

afterAll(async () => {
  await app?.close()
  rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
})

const heading = (name: string) => page.getByRole('heading', { name, exact: true })
/** Opens the page of a topic, which lists its steps. */
const expandTopic = async (id: string) => {
  await openTopic(page.locator(`[data-topic-id="${id}"]`))
  return page.locator('.course-main')
}
const conceptTitle = 'What is a hash map? (General concept)'

test('opens Intermediate in the language of the course and switches the language', async () => {
  await openArea(page, 'JavaScript')
  await button('Intermediate').click()
  await heading('Intermediate').waitFor()
  const languages = page.getByRole('group', { name: 'Language', exact: true })
  const pressed = (name: string) => languages.getByRole('button', { name, exact: true }).getAttribute('aria-pressed')
  expect(await pressed('JavaScript')).toBe('true')
  expect(await page.locator('.course-side h1 + p').textContent()).toContain('JavaScript ES2023')
  expect(await page.locator('[data-topic-id="intermediate/recursion"]').count()).toBe(0)

  await languages.getByRole('button', { name: 'Python', exact: true }).click()
  await page.locator('[data-topic-id="intermediate/recursion"]').waitFor()
  expect(await pressed('Python')).toBe('true')
  expect(await page.locator('.course-side h1 + p').textContent()).toContain('Python 3.14')

  await languages.getByRole('button', { name: 'JavaScript', exact: true }).click()
  await page.locator('[data-topic-id="intermediate/hashmaps-javascript"]').waitFor()
})

test('the shared concept lesson stays in the JavaScript path and returns to the JavaScript lesson', async () => {
  await expandTopic('intermediate/hashmaps-javascript')
  await page.getByRole('button', { name: /Hash maps in JavaScript/ }).click()
  await heading('Hash maps in JavaScript').waitFor()
  await button('Open general concept lesson').click()
  await heading(conceptTitle).waitFor()
  await button('Explore step by step').click()
  await page.locator('.diagram').waitFor()
  await waitForReady()
  await button('Back to Hash maps in JavaScript').click()
  await heading('Hash maps in JavaScript').waitFor()

  await navCrumb('Intermediate').click()
  await page.locator('[data-topic-id="intermediate/hashmaps-javascript"]').waitFor()

  // Finishing the shared lesson goes on in JavaScript, and "Continue" returns to the JavaScript path.
  const openConcept = async () => {
    await expandTopic('intermediate/hashmaps-javascript')
    await page.getByRole('button', { name: /What is a hash map\?/ }).click()
    await heading(conceptTitle).waitFor()
  }
  await openConcept()
  await button('Explore step by step').click()
  await page.locator('.diagram').waitFor()
  await waitForReady()
  await page.getByRole('button', { name: /^(Next|Skip).*lesson/i }).click()
  await heading('Hash maps in JavaScript').waitFor()
  await navCrumb('Intermediate').click()
  await openConcept()
  await navCrumb('Studylus').click()
  // The concept lesson is done, so it goes on with the next one.
  await button('Continue').click()
  await heading('Hash maps in JavaScript').waitFor()
  await navCrumb('Intermediate').click()
  await page.locator('[data-topic-id="intermediate/hashmaps-javascript"]').waitFor()
})

test('recursion in JavaScript explains a missing base case and accepts the fix', async () => {
  const topic = await expandTopic('intermediate/recursion-javascript')
  await topic.getByRole('button', { name: /Fix the missing base case/ }).click()
  await heading('Fix the missing base case').waitFor()
  const coach = page.getByRole('complementary', { name: 'Coach' })
  await button('Go to code').click()
  await button('Check').click()
  await coach.getByText('kept calling itself until the call stack overflowed').waitFor()
  await waitForReady()
  // Callbacks use more of the worker's call stack per level than plain calls.
  for (const code of ['const f = (n) => n + f(n + 1);\nf(1);', 'const f = (a) => a.map((x) => f([x]));\nf([1]);', 'function* g() { yield* g(); }\ng().next();']) {
    await codeBox().fill(code)
    await button('Run').click()
    await page.getByRole('tabpanel', { name: 'Output' }).getByText('stack overflow').waitFor()
    await waitForReady()
  }
  await codeBox().fill('function sumTo(n) {\n  return n <= 0 ? 0 : n + sumTo(n - 1);\n}\n')
  await button('Check').click()
  await waitForReady()
  expect(await page.getByRole('tabpanel', { name: 'Tests' }).textContent()).toContain('Tests: 4 / 4 passed')
  await navCrumb('Intermediate').click()
  await topic.waitFor()
})

test('solves the bucket lookup in JavaScript', async () => {
  const topic = await expandTopic('intermediate/hashmaps-javascript')
  await topic.getByRole('button', { name: /Look in one bucket/ }).click()
  await heading('Look in one bucket').waitFor()
  await button('Go to code').click()
  await codeBox().fill(
    'function findValue(buckets, key) {\n  return new Map(buckets[key.length % buckets.length]).get(key);\n}\n'
  )
  await button('Check').click()
  await waitForReady()
  expect(await page.getByRole('tabpanel', { name: 'Tests' }).textContent()).toContain('Tests: 6 / 6 passed')
})

test('stacks and queues: the shared concept runs, and the bracket check is solved in JavaScript', async () => {
  await navCrumb('Intermediate').click()
  const topic = await expandTopic('intermediate/stacks-queues-javascript')
  await topic.getByRole('button', { name: /What are stacks and queues\?/ }).click()
  await heading('What are stacks and queues? (General concept)').waitFor()
  await button('Explore step by step').click()
  await page.locator('.diagram').waitFor()
  await waitForReady()
  await navCrumb('Intermediate').click()

  await expandTopic('intermediate/stacks-queues-javascript')
  await topic.getByRole('button', { name: /Fix the bracket check/ }).click()
  await heading('Fix the bracket check').waitFor()
  const coach = page.getByRole('complementary', { name: 'Coach' })
  await button('Go to code').click()
  await button('Check').click()
  await coach.getByText('opening brackets are still waiting on the stack').waitFor()
  await waitForReady()
  await codeBox().fill(
    'function isBalanced(text) {\n  let rest = text.replace(/[^()[\\]]/g, "");\n  while (rest.includes("()") || rest.includes("[]")) {\n    rest = rest.replace("()", "").replace("[]", "");\n  }\n  return rest === "";\n}\n'
  )
  await button('Check').click()
  await waitForReady()
  expect(await page.getByRole('tabpanel', { name: 'Tests' }).textContent()).toContain('Tests: 7 / 7 passed')
})

test('Learn Syntax shows the same topic with the same progress and keeps its own path', async () => {
  await navCrumb('Studylus').click()
  await openArea(page, 'JavaScript')
  await row(page, 'Learn Syntax').getByRole('button')
    .click()
  const topic = page.locator('[data-topic-id="intermediate/hashmaps-javascript"]')
  await topic.waitFor()
  await openTopic(topic)
  expect(await page.locator('[data-phase="understand"]').textContent()).toContain('1/2')
  expect(await page.locator('[data-phase="write"]').textContent()).toContain('1/3')

  await page.getByRole('button', { name: /Hash maps in JavaScript/ }).click()
  await heading('Hash maps in JavaScript').waitFor()
  await button('Open general concept lesson').click()
  await heading(conceptTitle).waitFor()
  expect(await navCrumb('JavaScript').isVisible()).toBe(true)

  await navCrumb('Studylus').click()
  // The concept lesson is done, so it goes on with the next one.
  await button('Continue').click()
  await heading('Hash maps in JavaScript').waitFor()
  await navCrumb('Learn Syntax').click()
  await topic.waitFor()
})

test('Keep Learning lists trees as a data structure, and the search tree check is fixed in JavaScript', async () => {
  await navCrumb('JavaScript').click()
  await row(page, 'Keep Learning').getByRole('button')
    .click()
  await heading('Data structures & algorithms').waitFor()
  const card = page.locator('[data-topic-id="intermediate/trees-javascript"]')
  await openStep(card, 'understand')
  await heading('What is a tree? (General concept)').waitFor()
  expect(await navCrumb('Keep Learning').isVisible()).toBe(true)
  await button('Explore step by step').click()
  await page.locator('.diagram').waitFor()
  await waitForReady()
  await navCrumb('Keep Learning').click()

  await openStep(card, 'write')
  await goToExercise(page, 'Fix the search tree check')
  await heading('Fix the search tree check').waitFor()
  const coach = page.getByRole('complementary', { name: 'Coach' })
  await button('Go to code').click()
  await button('Check').click()
  await coach.getByText('only compares a node with its direct children').waitFor()
  await waitForReady()
  await codeBox().fill(
    'class Node {\n  constructor(value, left = null, right = null) {\n    Object.assign(this, { value, left, right });\n  }\n}\nfunction isSearchTree(root, low = -Infinity, high = Infinity) {\n  if (root === null) return true;\n  if (root.value <= low || root.value >= high) return false;\n  return isSearchTree(root.left, low, root.value) && isSearchTree(root.right, root.value, high);\n}\n'
  )
  await button('Check').click()
  await waitForReady()
  expect(await page.getByRole('tabpanel', { name: 'Tests' }).textContent()).toContain('Tests: 9 / 9 passed')
})

test('Sorting steps show the positions under the list, and the bubble sort is fixed in JavaScript', async () => {
  const card = page.locator('[data-topic-id="intermediate/sorting-searching-javascript"]')
  await navCrumb('Keep Learning').click()
  await openStep(card, 'understand')
  await heading('Searching, sorting, and Big-O (General concept)').waitFor()
  await page.locator('.lines-view').waitFor()
  await button('Explore step by step').click()
  await page.locator('.diagram').waitFor()
  await waitForReady()
  for (let i = 0; i < 7; i++) await page.getByRole('slider').press('ArrowRight')
  expect((await page.locator('.trace-position').allTextContents()).filter(Boolean)).toEqual(['low', 'middle', 'high'])

  await navCrumb('Keep Learning').click()
  await openStep(card, 'write')
  await goToExercise(page, 'Fix the bubble sort')
  await heading('Fix the bubble sort').waitFor()
  await button('Go to code').click()
  await button('Check').click()
  await page.getByRole('complementary', { name: 'Coach' }).getByText('goes through the numbers only once').waitFor()
})

test('Graphs: the steps draw the graph, and the own search runs on a graph built with the keyboard', async () => {
  await navCrumb('Studylus').click()
  await openArea(page, 'Python')
  await button('Intermediate').click()
  const openItem = async (name: RegExp) => (await expandTopic('intermediate/graphs')).getByRole('button', { name }).click()
  await openItem(/Graphs in Python/)
  await page.locator('.lesson-figure .graph-view').first().waitFor()
  await button('Explore step by step').click()
  // The slider appears once Python has recorded the steps, which can take longer than the default timeout.
  await page.getByRole('slider').press('End', { timeout: 30_000 })
  await page.locator('.trace-graph').waitFor()
  await waitForReady()
  await navCrumb('Intermediate').click()

  await openItem(/Breadth-first search/)
  await heading('Breadth-first search').waitFor()
  await button('Go to code').click()
  await codeBox().fill(readFileSync('content/intermediate/graphs/04-visit-order/solution.py', 'utf8'))
  await page.getByRole('tab', { name: 'Your graph' }).click()
  const builder = page.getByRole('tabpanel', { name: 'Your graph' })
  const press = async (node: string) => builder.getByRole('button', { name: `Node ${node}`, exact: true }).press('Enter')
  await builder.getByRole('button', { name: 'Add node' }).click()
  await press('e')
  await press('f')
  expect(await builder.locator('pre').textContent()).toContain('"f": ["e"],\n}\nprint(visit_order(graph, "a"))')
  // The same two nodes again remove the connection, and a one-way connection only has one side.
  await press('f')
  await press('e')
  expect(await builder.locator('pre').textContent()).toContain('"f": [],')
  await builder.getByRole('checkbox', { name: 'One-way connections' }).check()
  await press('b')
  await press('f')
  expect(await builder.locator('pre').textContent()).toContain('"b": ["d", "f"],')
  expect(await builder.locator('pre').textContent()).toContain('"f": [],')

  await builder.getByRole('button', { name: 'Show steps' }).click()
  await builder.locator('.trace-graph').waitFor({ timeout: 30_000 })
  await waitForReady()
  await builder.getByRole('slider').press('End')
  expect(await builder.locator('.trace-output').textContent()).toContain("['a', 'b', 'c', 'd', 'f', 'e']")
  await builder.getByRole('button', { name: 'Edit graph' }).click()
  await builder.getByRole('button', { name: 'Node f', exact: true }).waitFor()
  await builder.getByRole('button', { name: 'Clear', exact: true }).click()
  expect(await builder.locator('pre').textContent()).not.toMatch(/undefined|print/)
}, 60_000)

test('Dynamic programming: the steps fill a table from the own code', async () => {
  await navCrumb('Intermediate').click()
  const openItem = async (name: RegExp) => (await expandTopic('intermediate/dynamic-programming')).getByRole('button', { name }).click()
  await openItem(/Dynamic programming in Python/)
  await button('Explore step by step').click()
  // The slider appears once Python has recorded the steps, which can take longer than the default timeout.
  await page.getByRole('slider').press('End', { timeout: 30_000 })
  const table = page.locator('.trace-table')
  await table.waitFor()
  await waitForReady()
  const rows = () => table.locator('tbody tr').evaluateAll((all) => all.map((row) => [...row.querySelectorAll('td')].map((cell) => cell.textContent).join(' ')))
  expect(await rows()).toEqual(['1 1 1 1', '1 2 3 4', '1 3 6 10'])
  // The variables that hold the position are named at the edge.
  expect(await table.locator('thead .trace-position').allTextContents()).toContain('column')
  // Before a cell is filled, the values it is calculated from are outlined.
  while (!(await page.locator('.steps-caption').textContent())!.startsWith('Line 8 runs next.')) await page.getByRole('slider').press('ArrowLeft')
  expect(await page.locator('.steps-caption').textContent()).toContain('It reads the outlined values.')
  expect(await table.locator('.is-read').allTextContents()).toEqual(['6'])
  await navCrumb('Intermediate').click()

  await openItem(/Fix the path counter/)
  await heading('Fix the path counter').waitFor()
  await button('Go to code').click()
  await codeBox().fill(readFileSync('content/intermediate/dynamic-programming/05-fix-count-paths/solution.py', 'utf8'))
  await page.getByRole('tab', { name: 'Steps' }).click()
  await button('Show steps').click()
  // The slider appears once Python has recorded the steps, which can take longer than the default timeout.
  await page.getByRole('slider').press('End', { timeout: 30_000 })
  await waitForReady()
  // The grid and the table of the first test.
  await table.nth(1).waitFor()
  expect(await rows()).toEqual(['0 1 0', '0 0 0', '1 0 0', '1 1 1'])
}, 60_000)

test('etappe 7 flows make no external requests or page errors', () => {
  expect(requests.filter((url) => !url.startsWith('app://') && !url.startsWith('file:'))).toEqual([])
  expect(problems).toEqual([])
})
