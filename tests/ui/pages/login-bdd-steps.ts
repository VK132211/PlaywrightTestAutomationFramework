import { expect, type Page } from '@playwright/test';
import { Fixture, Given, Then } from 'playwright-bdd/decorators';

@Fixture('loginBddSteps')
export class LoginBddSteps {
  constructor(private readonly page: Page) {}

  @Given('the login page is open')
  async openLoginPage(): Promise<void> {
    await this.page.goto('/');
    await this.page.locator('.login').click();
  }

  @Then('the account name should be {string}')
  async expectAccountName(name: string): Promise<void> {
    await expect(this.page.locator("a[title='View my customer account'] span")).toHaveText(name);
  }
}
