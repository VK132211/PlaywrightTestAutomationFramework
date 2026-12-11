import { test as base } from 'playwright-bdd';
import { LoginBddSteps } from '../ui/pages/login-bdd-steps';

export const test = base.extend<{ loginBddSteps: LoginBddSteps }>({
  loginBddSteps: async ({ page }, use) => {
    await use(new LoginBddSteps(page));
  },
});
