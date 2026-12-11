// @meqa-managed
// @meqa-case: TC-007
// @meqa-module: Login
import { test, expect } from '@playwright/test';
import { loginPage } from '../../pages/LoginPage.page';

test('Login Failed with Missing Password', async ({ page }) => {
  const loginPageInstance = new loginPage(page);
  await loginPageInstance.goto();
  await loginPageInstance.login('','');
  // Step 3: toBeVisible()
  await expect(loginPageInstance.messageErrorLogin).toBeVisible();
});
