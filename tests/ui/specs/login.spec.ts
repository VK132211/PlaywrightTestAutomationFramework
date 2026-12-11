import { test } from '@playwright/test';
import type { AccountFixture, LoginData } from '../../../src/types/login-data';
import { LoginPage } from '../pages/login-page';
import directUsersJson from '../../fixtures/loginData.json';
import accountsJson from '../../fixtures/loginDataWithAccountType.json';

const directUsers = directUsersJson as LoginData[];
const accounts = accountsJson as AccountFixture;

test.describe('Login', () => {
  for (const [index, user] of directUsers.entries()) {
    test(`TS01_TC0${index + 1}: logs in with fixture credentials`, async ({ page }) => {
      const login = new LoginPage(page);
      await login.open();
      await login.login(user.emailAddress, user.password);
      await login.expectAccountName('Ffaga gdgdg');
    });
  }

  for (const accountType of ['validUser', 'adminUser'] as const) {
    test(`TS02_${accountType}: logs in as ${accountType}`, async ({ page }) => {
      const login = new LoginPage(page);
      await login.open();
      await login.login(accounts[accountType].email, accounts[accountType].password);
      await login.expectAccountName('Ffaga gdgdg');
    });
  }
});
