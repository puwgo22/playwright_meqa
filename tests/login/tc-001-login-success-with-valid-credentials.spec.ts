// @meqa-managed
// @meqa-case: TC-001
// @meqa-module: Login
import { test, expect } from '@playwright/test';
import { loginPage } from '../../pages/LoginPage.page';

test('Login Success with Valid Credentials', async ({ page }) => {
  const loginPageInstance = new loginPage(page);
  await loginPageInstance.goto();
  await loginPageInstance.login(process.env.SUPERADMIN_EMAIL!, process.env.SUPERADMIN_PASSWORD!);
  await expect(page).toHaveURL(/carpool/);
  await expect(loginPageInstance.dashboardHeading).toBeVisible();
});
