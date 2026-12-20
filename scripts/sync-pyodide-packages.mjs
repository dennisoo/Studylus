import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  collectRequiredPackages,
  PYODIDE_CACHE_DIR,
  resolvePyodideWheels
} from './pyodide-packages.mjs'

function sha256Hex(buffer) {
  return createHash('sha256').update(buffer).digest('hex')
}

async function main() {
  const rootDir = process.cwd()
  const pyodidePkgPath = join(rootDir, 'node_modules', 'pyodide', 'package.json')
  if (!existsSync(pyodidePkgPath)) {
    throw new Error('node_modules/pyodide/package.json not found. Run npm install first.')
  }

  const { version } = JSON.parse(readFileSync(pyodidePkgPath, 'utf8'))
  const required = collectRequiredPackages(rootDir)
  const wheels = resolvePyodideWheels(rootDir, required)
  const cacheDir = join(rootDir, PYODIDE_CACHE_DIR)
  mkdirSync(cacheDir, { recursive: true })

  if (wheels.length === 0) {
    console.log('No Pyodide packages declared in content topics.')
    return
  }

  const baseUrl = `https://cdn.jsdelivr.net/pyodide/v${version}/full/`
  let downloaded = 0
  let cached = 0

  for (const wheel of wheels) {
    const dest = join(cacheDir, wheel.file_name)
    const expectedHash = wheel.sha256.toLowerCase()

    if (existsSync(dest)) {
      const actualHash = sha256Hex(readFileSync(dest))
      if (actualHash === expectedHash) {
        cached += 1
        continue
      }
      console.warn(`SHA-256 mismatch for cached ${wheel.file_name}, re-downloading...`)
    }

    const url = `${baseUrl}${wheel.file_name}`
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Failed to download ${url}: HTTP ${response.status} ${response.statusText}`)
    }
    const bytes = Buffer.from(await response.arrayBuffer())
    const actualHash = sha256Hex(bytes)
    if (actualHash !== expectedHash) {
      throw new Error(
        `SHA-256 verification failed for ${wheel.file_name}: expected ${expectedHash}, got ${actualHash}`
      )
    }

    const tmpDest = `${dest}.tmp-${process.pid}`
    try {
      writeFileSync(tmpDest, bytes)
      renameSync(tmpDest, dest)
    } catch (error) {
      rmSync(tmpDest, { force: true })
      throw error
    }
    downloaded += 1
    console.log(`Synced ${wheel.file_name} (${(bytes.length / 1024 / 1024).toFixed(2)} MB)`)
  }

  console.log(
    `Pyodide packages ready in ${PYODIDE_CACHE_DIR}: ${wheels.length} total (${cached} cached, ${downloaded} downloaded).`
  )
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
