// @meqa-managed
// @meqa-case: TC-002
// @meqa-module: Login
import { test, expect } from '@playwright/test';
import { loginPage } from '../../pages/LoginPage.page.ts';

test('Login Failed with Invalid Credentials', async ({ page }) => {
  const loginPageInstance = new loginPage(page);
  await loginPageInstance.goto();
  await loginPageInstance.login(process.env.INVALID_EMAIL!, process.env.INVALID_PASSWORD!);
  await expect(loginPageInstance.messageErrorLogin).toBeVisible();
});
