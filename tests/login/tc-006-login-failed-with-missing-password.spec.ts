// @meqa-managed
// @meqa-case: TC-006
// @meqa-module: Login
import { test, expect } from '@playwright/test';
import { loginPage } from '../../pages/LoginPage.page';

test('Login Failed with Missing Password', async ({ page }) => {
  const loginPageInstance = new loginPage(page);
  await loginPageInstance.goto();
  await loginPageInstance.login(process.env.SUPERADMIN_EMAIL!, '');
  // Step 3: toBeVisible()
  await expect(loginPageInstance.messageErrorLogin).toBeVisible();
});
