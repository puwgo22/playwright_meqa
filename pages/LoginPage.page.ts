import { Locator, Page } from '@playwright/test';

export class loginPage {
  readonly page: Page;
  readonly dashboardHeading: Locator;
  readonly emailLogin: Locator;
  readonly passwordLogin: Locator;
  readonly submitButton: Locator;
  readonly messageErrorLogin: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dashboardHeading = page.getByRole('heading', { name: 'Dashboard', level: 1 });
    this.emailLogin = page.getByPlaceholder('Enter your username or email')
    this.passwordLogin = page.getByPlaceholder('Enter your password');
    this.submitButton = page.getByRole('button', { name: 'Sign In' });
    this.messageErrorLogin = page.getByText('Invalid username or password.', { exact: true });
  }

  async goto(): Promise<void> {
    await this.page.goto('{{BASE_URL}}');
  }

  async login(username: string, pass: string): Promise<void> {
    await this.emailLogin.fill(username);
    await this.passwordLogin.fill(pass);
    await this.submitButton.click();
  }
}
