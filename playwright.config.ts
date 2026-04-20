/**
 * Playwright Configuration
 * ========================
 * Production-grade config with multi-browser support, parallel execution,
 * Allure reporting, and environment-based settings.
 */

import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Load environment-specific config
const ENV = process.env.ENV || 'dev';
const envFile = ENV === 'dev' ? '.env' : `.env.${ENV}`;
dotenv.config({ path: path.resolve(__dirname, envFile) });

const BASE_URL = process.env.BASE_URL || 'https://www.automationexercise.com';
const DEFAULT_TIMEOUT = parseInt(process.env.DEFAULT_TIMEOUT || '30000');
const NAVIGATION_TIMEOUT = parseInt(process.env.NAVIGATION_TIMEOUT || '60000');
const WORKERS = parseInt(process.env.WORKERS || '4');
const RETRIES = parseInt(process.env.RETRIES || '1');
const HEADLESS = process.env.HEADLESS !== 'false';

export default defineConfig({
  // Test directory
  testDir: './tests',

  // Test file matching
  testMatch: '**/*.spec.ts',

  // Maximum time a test can run (5 minutes)
  timeout: 120_000,

  // Assertion timeout
  expect: {
    timeout: 10_000,
  },

  // Run tests in parallel
  fullyParallel: true,

  // Fail the build on CI if test.only is left in the source code
  forbidOnly: !!process.env.CI,

  // Retry on CI and based on env config
  retries: process.env.CI ? 2 : RETRIES,

  // Number of parallel workers
  workers: process.env.CI ? 2 : WORKERS,

  // Reporter configuration — Allure + HTML + List
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['allure-playwright', {
      outputFolder: 'allure-results',
      suiteTitle: true,
      detail: true,
      environmentInfo: {
        Environment: ENV,
        BaseURL: BASE_URL,
        NodeVersion: process.version,
        OS: process.platform,
      },
    }],
  ],

  // Global setup and teardown
  globalSetup: './src/hooks/global-setup.ts',
  globalTeardown: './src/hooks/global-teardown.ts',

  // Shared settings for all projects
  use: {
    // Base URL for all navigation actions
    baseURL: BASE_URL,

    // Timeouts
    actionTimeout: DEFAULT_TIMEOUT,
    navigationTimeout: NAVIGATION_TIMEOUT,

    // Collect trace on first retry
    trace: 'on-first-retry',

    // Screenshot on failure
    screenshot: 'only-on-failure',

    // Video on first retry
    video: 'on-first-retry',

    // Browser context options
    viewport: { width: 1920, height: 1080 },
    ignoreHTTPSErrors: true,
    locale: 'en-US',
    timezoneId: 'Asia/Kolkata',

    // Headless mode
    headless: HEADLESS,

    // Extra HTTP headers
    extraHTTPHeaders: {
      'Accept-Language': 'en-US,en;q=0.9',
    },
  },

  // Browser projects for cross-browser testing
  projects: [
    // --- UI Test Projects ---
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chromium',
      },
      testMatch: 'tests/ui/**/*.spec.ts',
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
      testMatch: 'tests/ui/**/*.spec.ts',
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
      testMatch: 'tests/ui/**/*.spec.ts',
    },

    // --- API Test Project (no browser needed) ---
    {
      name: 'api',
      use: {
        baseURL: process.env.API_BASE_URL || 'https://www.automationexercise.com/api',
      },
      testMatch: 'tests/api/**/*.spec.ts',
    },
  ],

  // Output directory for test artifacts
  outputDir: 'test-results',
});
