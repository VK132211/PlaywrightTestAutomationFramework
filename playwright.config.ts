import { defineConfig, devices } from '@playwright/test';
import { defineBddProject } from 'playwright-bdd';
import dotenv from 'dotenv';
import environments from './config/environments.json';

dotenv.config();

type EnvironmentName = keyof typeof environments.environments;
const environmentName = (process.env.TEST_ENV ?? 'QA').toUpperCase() as EnvironmentName;
const environment = environments.environments[environmentName];

if (!environment) {
  throw new Error(
    `Unknown TEST_ENV "${environmentName}". Choose ${Object.keys(environments.environments).join(', ')}.`,
  );
}
process.env.API_URL ??= environment.apiUrl;

const bddProject = defineBddProject({
  name: 'bdd-chromium',
  features: 'tests/features/**/*.feature',
  steps: 'tests/features/**/*.ts',
  outputDir: '.features-gen',
});

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? environment.maxNumberOfAttempts : 0,
  workers: process.env.CI ? 1 : undefined,
  timeout: 30_000,
  expect: { timeout: 10_000 },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],
  outputDir: 'test-results',
  use: {
    baseURL: process.env.BASE_URL ?? environment.url,
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    viewport: { width: 1280, height: 720 },
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { ...bddProject, testMatch: '**/*.spec.js', use: { ...devices['Desktop Chrome'] } },
  ],
});
