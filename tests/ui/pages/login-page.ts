import { expect, type Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/');
    await this.page.locator('.login').click();
  }

  async login(email: string, password: string): Promise<void> {
    await this.page.locator('#email').fill(email);
    await this.page.locator('#passwd').fill(password);
    await this.page.locator('#SubmitLogin').click();
  }

  async expectAccountName(name: string): Promise<void> {
    await expect(this.page.locator("a[title='View my customer account'] span")).toHaveText(name);
  }
}
