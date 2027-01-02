import { defineConfig, devices } from '@playwright/test'

// Browser smoke tests (issue #73): they load the production build in Chromium and check
// what a visitor sees. Build first: `pnpm build && pnpm test:e2e`.
// The vitest tests in tests/ read source files; these are the ones that render pages.
const PORT = 3100

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  // Each homepage runs a WebGL gradient and loads large photos: more than two browsers
  // at once time out on a laptop. Two is also what CI's runners use.
  workers: 2,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    // The production server, so the tests see the same output Vercel serves. No
    // NUXT_OPENROUTER_API_KEY: the tests never call the chat (e2e/fixtures.ts blocks it).
    command: 'node .output/server/index.mjs',
    url: `http://127.0.0.1:${PORT}`,
    env: { PORT: String(PORT), HOST: '127.0.0.1', NUXT_OPENROUTER_API_KEY: '' },
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
})
