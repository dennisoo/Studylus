// Writes out/THIRD_PARTY_LICENSES.txt for the installer: everything Studylus ships that others wrote.
// Run after `npm run build`, which emits the license list of the bundled npm packages.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { inflateRawSync } from 'node:zlib'
import { collectRequiredPackages, PYODIDE_CACHE_DIR, resolvePyodideWheels } from './pyodide-packages.mjs'

const root = process.cwd()
const npmLicenses = join(root, 'out/renderer/.vite/license.md')
if (!existsSync(npmLicenses)) throw new Error('Missing out/renderer/.vite/license.md. Run "npm run build" first.')

// Reads the license files a wheel keeps in its .dist-info folder. A wheel is a zip file.
function wheelLicenses(file) {
  const zip = readFileSync(file)
  const end = zip.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]))
  if (end < 0) throw new Error(`Not a zip file: ${file}`)
  const texts = []
  let entry = zip.readUInt32LE(end + 16)
  for (let i = zip.readUInt16LE(end + 10); i > 0; i--) {
    const method = zip.readUInt16LE(entry + 10)
    const size = zip.readUInt32LE(entry + 20)
    const nameLength = zip.readUInt16LE(entry + 28)
    const extraLength = zip.readUInt16LE(entry + 30)
    const commentLength = zip.readUInt16LE(entry + 32)
    const local = zip.readUInt32LE(entry + 42)
    const name = zip.toString('utf8', entry + 46, entry + 46 + nameLength)
    entry += 46 + nameLength + extraLength + commentLength
    // Also license files deeper in the package, such as the fonts of Matplotlib or code SciPy took from others.
    const inDistInfo = /^[^/]+\.dist-info\//.test(name)
    const fileName = name.split('/').pop()
    const isLicense = inDistInfo ? /(licen[cs]e|copying|notice|authors)/i.test(name) : /^(licen[cs]e|copying|notice)/i.test(fileName)
    if (name.endsWith('/') || name.endsWith('.py') || !isLicense) continue
    const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28)
    const data = zip.subarray(start, start + size)
    if (method !== 0 && method !== 8) throw new Error(`Unsupported compression in ${file}: ${name}`)
    texts.push(`--- ${name} ---\n${(method === 8 ? inflateRawSync(data) : data).toString('utf8').trim()}`)
  }
  return texts
}

// Vite lists only the main bundle. These packages run in the web workers; pyodide is listed on its own below.
const WORKER_PACKAGES = ['electron-updater', 'quickjs-emscripten-core', '@jitl/quickjs-wasmfile-release-sync', 'astring', 'acorn-walk']
const listed = readFileSync(npmLicenses, 'utf8')
function workerLicenses() {
  const seen = new Set()
  const texts = []
  const visit = (name) => {
    if (seen.has(name) || listed.includes(`## ${name} `)) return
    seen.add(name)
    const dir = join(root, 'node_modules', name)
    const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'))
    const licenseFile = ['LICENSE', 'LICENSE.md', 'LICENSE.txt'].map((file) => join(dir, file)).find(existsSync)
    // lazy-val ships only its compiled files and declares MIT in package.json.
    if (!licenseFile && name === 'lazy-val' && pkg.license === 'MIT') {
      const mit = readFileSync(join(root, 'node_modules/electron-updater/LICENSE'), 'utf8')
      texts.push(`## ${name} - ${pkg.version} (MIT)\n\n${mit.replace(/Copyright [^\n]+/, 'Copyright (c) ' + pkg.author)}`)
      return
    }
    if (!licenseFile) throw new Error(`No license file in ${dir}`)
    texts.push(`## ${name} - ${pkg.version} (${pkg.license})\n\n${readFileSync(licenseFile, 'utf8').trim()}`)
    for (const dependency of Object.keys(pkg.dependencies ?? {})) visit(dependency)
  }
  WORKER_PACKAGES.forEach(visit)
  return texts.join('\n\n')
}

const wheels = resolvePyodideWheels(root, collectRequiredPackages(root))
const sections = [
  'Studylus ships the following software by other authors. Their licenses follow.',
  `# Pyodide ${JSON.parse(readFileSync('node_modules/pyodide/package.json', 'utf8')).version}\n\n` +
    'Source code: https://github.com/pyodide/pyodide\n\n' + readFileSync('resources/licenses/pyodide.txt', 'utf8'),
  '# CPython (inside Pyodide)\n\n' + readFileSync('resources/licenses/cpython.txt', 'utf8'),
  ...wheels.map((wheel) => {
    const texts = wheelLicenses(join(root, PYODIDE_CACHE_DIR, wheel.file_name))
    if (texts.length === 0) throw new Error(`No license file found in ${wheel.file_name}`)
    return `# Python package ${wheel.file_name}\n\n${texts.join('\n\n')}`
  }),
  '# Plausible (Lean library, copied into the Lean project on first use)\n\n' + readFileSync('vendor/plausible/LICENSE', 'utf8'),
  '# npm packages bundled into the app\n\n' + listed,
  '# npm packages bundled into the web workers\n\n' + workerLicenses()
]
writeFileSync(join(root, 'out/THIRD_PARTY_LICENSES.txt'), sections.join('\n\n' + '='.repeat(78) + '\n\n'))
console.log(`Wrote out/THIRD_PARTY_LICENSES.txt with ${wheels.length} Python packages.`)
