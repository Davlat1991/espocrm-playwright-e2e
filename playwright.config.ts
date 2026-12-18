import { defineConfig, devices } from '@playwright/test';
import { env } from './src/core/env';

const isCI = !!process.env.CI;

/**
 * Playwright Test configuration. Agreements: project instruction B5.
 * See https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  // A forgotten test.only must never silently skip the rest of the suite in CI
  forbidOnly: isCI,
  // Retries only in CI: locally a flaky test must fail loudly and get fixed
  retries: isCI ? 2 : 0,
  // Locally Playwright picks half of the CPU cores; in CI use the whole runner
  workers: isCI ? '100%' : undefined,
  reporter: isCI
    ? [['list'], ['html', { open: 'never' }], ['github']]
    : [['list'], ['html', { open: 'never' }]],

  // All timeouts live here, never as numbers in tests (instruction A5)
  timeout: 30_000,
  expect: { timeout: 5_000 },

  use: {
    baseURL: env.baseUrl,
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
