import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * LoginPage - Handle login page interactions
 * Selectors and methods for customer login flow
 */
export class LoginPage extends BasePage {
  // Selectors
  private customerLoginButton = '[ng-click="customer()"]';
  private nameDropdown = '#userSelect';
  private loginButton = 'button:text-is("Login")';

  constructor(page: Page) {
    super(page);
  }

  async navigateToLoginPage() {
    await this.page.goto('#/login', { waitUntil: 'networkidle' });
  }

  async clickCustomerLogin() {
    await this.page.locator(this.customerLoginButton).click();
    await this.page.locator(this.nameDropdown).isVisible({ timeout: 5000 });
  }

  async selectCustomer(customerName: string) {
    await this.page.locator(this.nameDropdown).selectOption({ label: customerName });
    await this.page.waitForTimeout(500);
  }

  async clickLogin() {
    await this.page.locator(this.loginButton).click();
    await this.page.locator('[ng-click="byebye()"]').isVisible({ timeout: 5000 });
  }

  async loginAsCustomer(customerName: string) {
    await this.navigateToLoginPage();
    await this.clickCustomerLogin();
    await this.selectCustomer(customerName);
    await this.clickLogin();
    await this.takeScreenshot('after-login');
  }
}
