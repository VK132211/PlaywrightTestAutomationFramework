# Playwright Test Automation Framework

TypeScript framework migrated from `CypressTestAutomationFramework`. It includes UI and API suites, page objects, shared UI and HTTP helpers, fixture driven test data, JSON schema and baseline response validation, multi environment configuration, and HTML/Allure reporting.

## Setup

```sh
npm install
npx playwright install
```

Copy `.env.example` to `.env` when you need local overrides. Set `TEST_ENV` to `QA` (default), `DEV`, or `UAT`. `BASE_URL` and `API_URL` can override the selected profile without editing the checked in configuration.

## Run

```sh
npm test                 # run the suite
npm run test:ui           # open Playwright UI mode
npm run test:headed       # run with a visible browser
npm run test:api          # API checks only
npm run test:ui:specs     # browser UI checks only
npm run bddgen            # generate Playwright tests from .feature files
npm run test:bdd          # generate and run BDD scenarios in Chromium
npm run report:html       # open the HTML report
npm run report:allure     # generate and open the Allure report
npm run report:serve      # serve the Allure results
npm run lint              # lint TypeScript sources
npm run format            # format sources
```

Playwright records traces on first retry, screenshots on failure, and retains videos for failing tests. On CI, retries follow the selected environment profile and workers are limited to one.

## Layout

```text
config/                         Environment profiles
src/api/                        API endpoint constants
src/types/                      Shared domain types
src/utils/                      HTTP, JSON validation, and UI helpers
tests/api/specs/                API tests
tests/ui/pages/                 Page objects
tests/ui/specs/                 UI tests
tests/features/                 Gherkin features and BDD step definitions
tests/fixtures/                 Test data and expected API payload/schema
playwright.config.ts            Runner, browser projects, environment, reporters
```

The Cypress Gherkin scenarios are represented as named, data driven Playwright tests. Fixtures preserve the original login accounts and comments response baseline/schema. UI and API tests run in the configured Chromium, Firefox, and WebKit projects.

## Playwright-BDD

BDD scenarios live under `tests/features`. The `bdd-chromium` project runs generated BDD tests alongside the existing Playwright suites without changing their browser projects. Run `npm run test:bdd` to generate and execute those scenarios, or run `npm run bddgen` before using Playwright commands directly.

The login example demonstrates the requested Playwright-BDD features:

- `@ui` and `@login` folders add path tags and scope their step definitions to login features.
- `@smoke` and `@slow` demonstrate regular tags and the built-in `@slow` behavior. Playwright-BDD also supports `@only`, `@skip`, `@fixme`, and `@fail` for scenario control.
- `LoginBddSteps` defines steps on a fixture-backed page object with TypeScript decorators.
- `enterCredentials` is a reusable step function called by the higher-level account step.

See [Playwright-BDD documentation](https://vitalets.github.io/playwright-bdd/) for [path tags](https://vitalets.github.io/playwright-bdd/#/writing-features/tags-from-path), [special tags](https://vitalets.github.io/playwright-bdd/#/writing-features/special-tags), [decorators](https://vitalets.github.io/playwright-bdd/#/writing-steps/decorators), [scoped steps](https://vitalets.github.io/playwright-bdd/#/writing-steps/scoped), and [reusable step functions](https://vitalets.github.io/playwright-bdd/#/writing-steps/reusing-step-fn).
