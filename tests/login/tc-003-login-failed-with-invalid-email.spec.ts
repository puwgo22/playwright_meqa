// @meqa-managed
// @meqa-case: TC-003
// @meqa-module: Login
import { test, expect } from '@playwright/test';
import { loginPage } from '../../pages/LoginPage.page';

test('Login Failed with Invalid Email', async ({ page }) => {
  const loginPageInstance = new loginPage(page);
  await loginPageInstance.goto();
  await loginPageInstance.login(process.env.INVALID_EMAIL!, process.env.SUPERADMIN_PASSWORD!);
  // Step 3: toBeVisible()
  await expect(loginPageInstance.messageErrorLogin).toBeVisible();
});
