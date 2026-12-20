import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

export const PYODIDE_CACHE_DIR = '.pyodide-packages'

/** PEP 503 package-name normalization matching Pyodide's lockfile lookup. */
export function normalizePkgName(name) {
  return name.toLowerCase().replace(/[-_.]+/g, '-')
}

/** Scans all `content/<area>/<topic>/topic.json` files for declared `packages`. */
export function collectRequiredPackages(rootDir) {
  const contentDir = join(rootDir, 'content')
  if (!existsSync(contentDir)) return []

  const packages = new Set()
  for (const areaEntry of readdirSync(contentDir, { withFileTypes: true })) {
    if (!areaEntry.isDirectory()) continue
    const areaDir = join(contentDir, areaEntry.name)
    for (const topicEntry of readdirSync(areaDir, { withFileTypes: true })) {
      if (!topicEntry.isDirectory()) continue
      const topicJsonPath = join(areaDir, topicEntry.name, 'topic.json')
      if (!existsSync(topicJsonPath)) continue
      const meta = JSON.parse(readFileSync(topicJsonPath, 'utf8'))
      if (meta.language && meta.language !== 'python') continue
      if (!Array.isArray(meta.packages)) continue
      for (const pkg of meta.packages) {
        if (typeof pkg === 'string' && pkg.trim().length > 0) {
          packages.add(normalizePkgName(pkg.trim()))
        }
      }
    }
  }

  return [...packages].sort()
}

/** Expands transitive wheel dependencies using Pyodide's bundled `pyodide-lock.json`. */
export function resolvePyodideWheels(rootDir, packageNames) {
  if (packageNames.length === 0) return []

  const lockPath = join(rootDir, 'node_modules', 'pyodide', 'pyodide-lock.json')
  const lock = JSON.parse(readFileSync(lockPath, 'utf8'))

  const byNormalized = new Map()
  for (const [key, entry] of Object.entries(lock.packages)) {
    byNormalized.set(normalizePkgName(key), entry)
    if (entry.name) {
      byNormalized.set(normalizePkgName(entry.name), entry)
    }
  }

  const visited = new Set()
  const resolved = []

  const visit = (rawName) => {
    const normalized = normalizePkgName(rawName)
    if (visited.has(normalized)) return
    const entry = byNormalized.get(normalized)
    if (!entry) {
      throw new Error(`Unknown Pyodide package "${rawName}" in pyodide-lock.json`)
    }
    visited.add(normalized)
    for (const dep of entry.depends ?? []) {
      visit(dep)
    }
    resolved.push({
      name: entry.name,
      version: entry.version,
      file_name: entry.file_name,
      sha256: entry.sha256
    })
  }

  for (const pkg of packageNames) {
    visit(pkg)
  }

  return resolved
}
