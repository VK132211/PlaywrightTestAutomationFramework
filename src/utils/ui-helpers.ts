import { expect, type Locator, type Page } from '@playwright/test';

export async function clickOn(locator: Locator): Promise<void> {
  await locator.click();
}
export async function enterText(locator: Locator, value: string): Promise<void> {
  await locator.fill(value);
}
export async function getText(locator: Locator): Promise<string> {
  return (await locator.innerText()).trim();
}
export async function assertElementExists(locator: Locator): Promise<void> {
  await expect(locator).toHaveCount(1);
}
export async function assertContainsText(locator: Locator, text: string): Promise<void> {
  await expect(locator).toContainText(text);
}
export async function assertCurrentUrlContains(page: Page, value: string): Promise<void> {
  await expect(page).toHaveURL(new RegExp(value));
}
export async function assertChildrenCount(locator: Locator, count: number): Promise<void> {
  await expect(locator.locator(':scope > *')).toHaveCount(count);
}
export async function assertVisibleAndEnabled(locator: Locator): Promise<void> {
  await expect(locator).toBeVisible();
  await expect(locator).toBeEnabled();
}
export async function assertCheckboxState(locator: Locator, checked: boolean): Promise<void> {
  if (checked) await expect(locator).toBeChecked();
  else await expect(locator).not.toBeChecked();
}
