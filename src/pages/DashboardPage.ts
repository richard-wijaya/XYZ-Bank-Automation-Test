import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * DashboardPage - Handle dashboard interactions after login
 * Methods for deposit, withdrawal, and navigation
 */
export class DashboardPage extends BasePage {
  // Selectors
  private readonly depositTab = '[ng-click="deposit()"]';
  private readonly depositButton = 'button[type="submit"]:text-is("Deposit")';
  private readonly depositSuccessMessage = 'span:text-is("Deposit Successful")';
  
  private readonly withdrawalTab = '[ng-click="withdrawl()"]';
  private readonly withdrawalButton = 'button[type="submit"]:text-is("Withdraw")';
  private readonly withdrawSuccessMessage = 'span:text-is("Transaction successful")';

  private readonly amountInput = 'input[ng-model="amount"]';
  private readonly transactionsTab = '[ng-click="transactions()"]';
  private readonly accountInfoContainer = 'div[ng-hide="noAccount"]';

  constructor(page: Page) {
    super(page);
  }

  async navigateToDeposit() {
    await this.page.locator(this.depositTab).click();
    await expect(this.page.locator(this.amountInput)).toBeVisible();
  }

  async navigateToWithdrawal() {
    await this.page.locator(this.withdrawalTab).click();
    await expect(this.page.locator(this.amountInput)).toBeVisible();
  }
  
  async navigateToTransactions() {
    await this.page.waitForTimeout(1000);
    await this.page.locator(this.transactionsTab).click();
    await expect(this.page.locator('table')).toBeVisible();
  }

  async enterAmountField(amount: string) {
    await this.page.waitForTimeout(1000);
    const input = this.page.locator(this.amountInput);
    await expect(input).toBeVisible({});
    await input.fill(amount);
  }

  async deposit(amount: string) {
    await this.enterAmountField(amount);
    await this.page.locator(this.depositButton).click();
    await expect(this.page.locator(this.depositSuccessMessage)).toBeVisible();
    await this.takeScreenshot('after-deposit');
  }

  async withdrawal(amount: string) {
    await this.enterAmountField(amount);
    await this.page.locator(this.withdrawalButton).click();
    await expect(this.page.locator(this.withdrawSuccessMessage)).toBeVisible();
    await this.takeScreenshot('after-withdrawal');
  }

  async getBalance(): Promise<string> {
    const balanceElement = this.page.locator(this.accountInfoContainer).locator('strong').nth(1);
    const balanceValue = await balanceElement.textContent();
    return balanceValue?.trim() || '0'; 
  }

  async verifyBalance(expectedBalance: number) {
    const balanceElement = this.page.locator(this.accountInfoContainer).locator('strong').nth(1);
    await expect(balanceElement).toHaveText(expectedBalance.toString());
  }

  private async verifyHtml5Validation(submitButtonLocator: string, screenshotName: string) {
    await this.page.locator(submitButtonLocator).click();
    
    const isValueMissing = await this.page.locator(this.amountInput).evaluate((element: HTMLInputElement) => {
        return element.validity.valueMissing;
    });
    
    expect(isValueMissing).toBeTruthy();
    await this.takeScreenshot(screenshotName);
  }

  async verifyEmptyDepositValidation() {
    await this.verifyHtml5Validation(this.depositButton, 'deposit-empty-validation');
  }

  async verifyEmptyWithdrawalValidation() {
    await this.verifyHtml5Validation(this.withdrawalButton, 'withdrawal-empty-validation');
  }

  private async verifyInvalidInput(inputValue: string, screenshotName: string) {
    const inputLocator = this.page.locator(this.amountInput);
    await inputLocator.focus();
    await inputLocator.pressSequentially(inputValue);

    const actualValue = await inputLocator.inputValue();
    expect(actualValue).toBe('');
    await this.takeScreenshot(screenshotName);
  }

  async verifyInvalidDepositValidation(inputValue: string) {
    await this.verifyInvalidInput(inputValue, 'deposit-invalid-validation');
  }

  async verifyInvalidWithdrawalValidation(inputValue: string) {
    await this.verifyInvalidInput(inputValue, 'withdrawal-invalid-validation');
  }
}