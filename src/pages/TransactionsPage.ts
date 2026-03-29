import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * TransactionsPage - Handle transaction history interactions
 * Methods for viewing and verifying transactions
 */
export class TransactionsPage extends BasePage {
  // Selectors
  private backButton = '[ng-click="back()"]';

  constructor(page: Page) {
    super(page);
  }

  async verifyTransactionExists(amount: string, type: string) {
    const expectedTransactionRow = this.page.locator('tbody tr')
        .filter({ hasText: amount })
        .filter({ hasText: type })
        .first(); 
    await expect(expectedTransactionRow).toBeVisible({ timeout: 10000 });
    await this.takeScreenshot('transactions-view');
  }
  
  async verifyDepositTransaction(amount: string) {
    await this.verifyTransactionExists(amount, 'Credit');
  }

  async verifyWithdrawalTransaction(amount: string) {
    await this.verifyTransactionExists(amount, 'Debit');
  }

  async navigateBackToDashboard() {
    await this.page.locator(this.backButton).click();
    await this.page.locator(this.backButton).isHidden({ timeout: 5000 });
  }
}
