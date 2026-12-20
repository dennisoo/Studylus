import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { type ElectronApplication, type Page } from 'playwright-core'
import { afterAll, afterEach, beforeAll, expect, test } from 'vitest'
import { openStep, skipIntro, startElectron } from './start-electron'

const userDataDir = mkdtempSync(join(tmpdir(), 'studylus-python-e2e-'))
let app: ElectronApplication
let page: Page
const requests: string[] = []
const problems: string[] = []

beforeAll(async () => {
  app = await startElectron(userDataDir)
  app.context().on('request', (request) => requests.push(request.url()))
  page = await app.firstWindow()
  page.on('pageerror', (error) => problems.push(String(error)))
  await skipIntro(page)
  await page.getByRole('button', { name: /Complete Beginner/ }).click()
  await openStep(page.locator('[data-topic-id]').first(), 'write')
  await button('Go to code').click()
  await page.locator('.cm-editor').waitFor()
})

afterAll(async () => {
  await app?.close()
  rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
})

// A failed test must not leave its program running for the next one.
afterEach(async () => {
  if (await button('Stop').isEnabled()) await button('Stop').click()
})

const button = (name: string) => page.getByRole('button', { name, exact: true })
const output = () => page.locator('pre').textContent()
const waitForOutput = (text: string) => page.locator('pre', { hasText: text }).waitFor()
const waitForStatus = (text: string) => page.getByRole('status').filter({ hasText: text }).waitFor()

async function start(code: string) {
  await page.getByRole('textbox', { name: 'Code' }).fill(code)
  await button('Run').click()
}

async function run(code: string) {
  await start(code)
  await waitForStatus('Ready')
  // The output is rendered with the next frame.
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve))))
  return output()
}

async function answer(line: string) {
  await page.getByRole('textbox', { name: 'Input' }).fill(line)
  await page.keyboard.press('Enter')
}

async function stop() {
  await button('Stop').click()
  await waitForOutput('[Stopped]')
}

test('shows printed text, also without a final newline', async () => {
  expect(await run('print("Grüße 🐍")\nprint("Ende", end="")')).toBe('Grüße 🐍\nEnde')
})

test('runs code as the main module and keeps nothing from the previous run', async () => {
  await run('import math\nmath.pi = 3\nleftover = 1')
  expect(await run('import math\nprint(__name__, math.pi > 3, "leftover" in globals())')).toBe(
    '__main__ True False\n'
  )
})

test('shows runtime errors with the lines of the user only', async () => {
  expect(await run('def divide(a):\n    return a / 0\n\nprint("vorher")\ndivide(1)')).toBe(
    `vorher
Traceback (most recent call last):
  File "main.py", line 5, in <module>
    divide(1)
    ~~~~~~^^^
  File "main.py", line 2, in divide
    return a / 0
           ~~^~~
ZeroDivisionError: division by zero
`
  )
})

test('shows syntax errors', async () => {
  const text = await run('if True\n    pass')
  expect(text).toContain('File "main.py", line 1')
  expect(text).toContain("SyntaxError: expected ':'")
  expect(text).not.toContain('Traceback')
})

test('survives endless recursion', async () => {
  expect(await run('def f():\n    f()\nf()')).toContain('RecursionError')
  expect(await run('print("ok")')).toBe('ok\n')
})

test('handles sys.exit() like Python does', async () => {
  expect(await run('import sys\nsys.exit()')).toBe('')
  expect(await run('import sys\nsys.exit("Schluss")')).toBe('Schluss\n')
})

test('runs asyncio programs', async () => {
  const code = 'import asyncio\nasync def main():\n    await asyncio.sleep(0.01)\n    print("fertig")\nasyncio.run(main())'
  expect(await run(code)).toBe('fertig\n')
})

test('input() returns the typed lines', async () => {
  await start('a = input("Name? ")\nb = input()\nprint([a, b])')
  await waitForOutput('Name? ')
  await answer('Jürgen 🐍')
  await waitForOutput('Jürgen')
  await answer('')
  await waitForStatus('Ready')
  await waitForOutput("['Jürgen 🐍', '']")
  expect(await output()).toBe("Name? Jürgen 🐍\n\n['Jürgen 🐍', '']\n")
})

test('an endless loop can be stopped while the app stays usable', async () => {
  await start('print("a")\nprint("b")\nwhile True:\n    pass')
  await waitForOutput('b')
  await page.getByRole('textbox', { name: 'Code' }).fill('print("back again")')
  await stop()
  await button('Run').click()
  await waitForOutput('back again')
  await waitForStatus('Ready')
})

test('code that catches every exception can be stopped', async () => {
  await start('print("los")\nwhile True:\n    try:\n        while True:\n            pass\n    except BaseException:\n        pass')
  await waitForOutput('los')
  await stop()
  expect(await run('print("ok")')).toBe('ok\n')
})

test('endless printing can be stopped and the output stays limited', async () => {
  await start('i = 0\nwhile True:\n    i += 1\n    print(i, "x" * 50)')
  await page.waitForFunction(() => document.querySelector('pre')!.textContent!.length === 50_000)
  // Longest time the page needed for one frame, measured for two seconds.
  const slowestFrame = await page.evaluate(
    () =>
      new Promise<number>((resolve) => {
        const begin = performance.now()
        let last = begin
        let slowest = 0
        requestAnimationFrame(function frame() {
          const now = performance.now()
          slowest = Math.max(slowest, now - last)
          last = now
          if (now - begin < 2000) requestAnimationFrame(frame)
          else resolve(slowest)
        })
      })
  )
  console.log('slowest frame in ms:', slowestFrame)
  expect(slowestFrame).toBeLessThan(500)
  await stop()
  expect(await run('print("ok")')).toBe('ok\n')
})

test('a program waiting for input() can be stopped', async () => {
  await start('input("Wait ")')
  await waitForStatus('Waiting for input')
  await stop()
  expect(await page.getByRole('textbox', { name: 'Input' }).count()).toBe(0)
  expect(await run('print("ok")')).toBe('ok\n')
})

test('a program can be stopped before Python has loaded', async () => {
  await run('pass')
  await start('print("nie")')
  await stop()
  expect(await run('print("ok")')).toBe('ok\n')
})

test('Python cannot reach the internet, files or Electron', async () => {
  const code = `import js
for url in ("https://example.com/", "file:///C:/Windows/win.ini", "app://studylus/..%5cmain%5cindex.js"):
    request = js.XMLHttpRequest.new()
    try:
        request.open("GET", url, False)
        request.send()
        print(request.status)
    except Exception:
        print("gesperrt")
print(hasattr(js, "process"), hasattr(js, "require"))`
  expect(await run(code)).toMatch(/^gesperrt\ngesperrt\n(gesperrt|4\d\d|5\d\d)\nFalse False\n$/)
})

test('external pages and new windows are blocked', async () => {
  const url = page.url()
  await page.evaluate(() => {
    window.open('https://example.com/')
    location.href = 'https://example.com/'
  })
  await page.waitForTimeout(500)
  expect(page.url()).toBe(url)
  expect(app.windows()).toHaveLength(1)
})

test('the app loads nothing from outside and reports no errors', () => {
  expect(requests.filter((url) => !url.startsWith('app://') && !url.includes('example.com') && !url.startsWith('file:'))).toEqual([])
  expect(problems).toEqual([])
})
