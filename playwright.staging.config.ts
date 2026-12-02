/**
 * Playwright configuration for staging E2E tests with live Netlify Blobs storage.
 * Tests all 9 quickstart scenarios against production deployment.
 *
 * Usage: npx playwright test --config playwright.staging.config.ts
 */

import { defineConfig, devices } from '@playwright/test';

const STAGING_URL = process.env.STAGING_URL || 'http://localhost:8888';

export default defineConfig({
  testDir: './tests/e2e',
  testMatch: '**/*-blobs-staging.spec.ts',

  fullyParallel: false, // Run tests sequentially to avoid session conflicts

  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1, // Single worker to maintain session consistency

  reporter: [
    ['html', { outputFolder: 'test-results/staging' }],
    ['json', { outputFile: 'test-results/staging/results.json' }],
    ['junit', { outputFile: 'test-results/staging/junit.xml' }],
    ['list'],
  ],

  use: {
    baseURL: STAGING_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  webServer: undefined, // Assuming staging server already running

  globalSetup: './tests/e2e/global-setup.ts',
  globalTeardown: './tests/e2e/global-teardown.ts',

  timeout: 60 * 1000, // 60 seconds per test
  expect: {
    timeout: 10 * 1000,
  },
});
