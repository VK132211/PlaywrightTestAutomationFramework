import type { Page } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import type { AccountFixture } from '../../../../src/types/login-data';
import accountsJson from '../../../fixtures/loginDataWithAccountType.json';
import { test } from '../../fixtures';

const accounts = accountsJson as AccountFixture;
const { When } = createBdd(test);

/** Shared login action used directly and by higher-level account steps. */
const enterCredentials = When(
  'I enter the login credentials {string} and {string}',
  async ({ page }, email: string, password: string) => {
    await page.locator('#email').fill(email);
    await page.locator('#passwd').fill(password);
    await page.locator('#SubmitLogin').click();
  },
);

When('I sign in as account {string}', async ({ page }, accountName: string) => {
  const account = accounts[accountName as keyof AccountFixture];
  if (!account) {
    throw new Error(`Unknown login account "${accountName}".`);
  }

  await enterCredentials({ page } as { page: Page }, account.email, account.password);
});
