import { defineConfig } from 'vitest/config'

export default defineConfig({
  // The tests start the real app, and Python takes a moment to load.
  // Four files at once: every app has its own profile.
  test: {
    include: ['tests/**/*.test.ts'],
    maxWorkers: 4,
    testTimeout: 30_000,
    hookTimeout: 30_000
  }
})
