export const PYODIDE_CACHE_DIR: string

export interface ResolvedWheel {
  name: string
  version: string
  file_name: string
  sha256: string
}

export function normalizePkgName(name: string): string
export function collectRequiredPackages(rootDir: string): string[]
export function resolvePyodideWheels(rootDir: string, packageNames: readonly string[]): ResolvedWheel[]
