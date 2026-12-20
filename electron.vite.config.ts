import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { defineConfig } from 'electron-vite'
import type { Plugin } from 'vite'
import {
  collectRequiredPackages,
  PYODIDE_CACHE_DIR,
  resolvePyodideWheels
} from './scripts/pyodide-packages.mjs'

const PYODIDE_FILES = ['pyodide.asm.mjs', 'pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json']

// Pyodide loads these files by name at runtime, so the bundler cannot find them itself.
const bundlePyodide: Plugin = {
  name: 'bundle-pyodide',
  configureServer(server) {
    const cacheDir = resolve(process.cwd(), PYODIDE_CACHE_DIR)
    server.middlewares.use('/pyodide-packages', (req, res) => {
      const cleanPath = (req.url ?? '').split('?')[0] ?? ''
      const fileName = cleanPath.replace(/^\/+/, '')
      if (
        !fileName ||
        fileName.includes('/') ||
        fileName.includes('\\') ||
        fileName.includes('..') ||
        !fileName.endsWith('.whl')
      ) {
        res.statusCode = 400
        res.end('Invalid package file name')
        return
      }
      const wheelPath = join(cacheDir, fileName)
      if (!existsSync(wheelPath)) {
        res.statusCode = 404
        res.end(`Pyodide package wheel not cached: ${fileName}. Run npm run sync-packages.`)
        return
      }
      res.setHeader('Content-Type', 'application/octet-stream')
      res.setHeader('Cross-Origin-Resource-Policy', 'same-origin')
      res.end(readFileSync(wheelPath))
    })
  },
  generateBundle() {
    const rootDir = process.cwd()
    for (const file of PYODIDE_FILES) {
      this.emitFile({
        type: 'asset',
        fileName: `pyodide/${file}`,
        source: readFileSync(`node_modules/pyodide/${file}`)
      })
    }
    const required = collectRequiredPackages(rootDir)
    const wheels = resolvePyodideWheels(rootDir, required)
    const cacheDir = join(rootDir, PYODIDE_CACHE_DIR)
    for (const wheel of wheels) {
      const wheelPath = join(cacheDir, wheel.file_name)
      if (!existsSync(wheelPath)) {
        throw new Error(
          `Missing cached Pyodide wheel ${wheelPath}. Run "npm run sync-packages" before building.`
        )
      }
      this.emitFile({
        type: 'asset',
        fileName: `pyodide/${wheel.file_name}`,
        source: readFileSync(wheelPath)
      })
    }
  }
}

export default defineConfig({
  main: {},
  preload: {
    build: {
      // Sandboxed preload scripts in Electron require CommonJS instead of ESM.
      rolldownOptions: {
        output: {
          format: 'cjs',
          entryFileNames: '[name].cjs'
        }
      }
    }
  },
  renderer: {
    build: {
      // Keep local font subsets as files so strict CSP (default-src 'self') never hits data: URLs.
      assetsInlineLimit: 0,
      // Licenses of all bundled npm packages, shipped by scripts/collect-licenses.mjs.
      license: true
    },
    plugins: [bundlePyodide],
    optimizeDeps: { exclude: ['pyodide', '@astral-sh/ruff-wasm-web', '@jitl/quickjs-wasmfile-release-sync'] },
    worker: { format: 'es' },
    server: {
      // SharedArrayBuffer needs these; the built app sets them in src/main/index.ts.
      headers: {
        'Cross-Origin-Opener-Policy': 'same-origin',
        'Cross-Origin-Embedder-Policy': 'require-corp'
      }
    }
  }
})
