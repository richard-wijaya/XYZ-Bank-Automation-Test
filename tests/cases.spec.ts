import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { DashboardPage } from '../src/pages/DashboardPage';
import { TransactionsPage } from '../src/pages/TransactionsPage';

test.describe('XYZ Bank', () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;
  let transactionsPage: TransactionsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    transactionsPage = new TransactionsPage(page);

    await loginPage.loginAsCustomer('Harry Potter');
  });

  // === POSITIVE TESTS ===

  test('should successfully deposit amount', async () => {
    const depositAmount = 100;

    await dashboardPage.navigateToDeposit();
    const currentBalance = Number(await dashboardPage.getBalance());
    const expectedBalance = currentBalance + depositAmount;

    await dashboardPage.deposit(depositAmount.toString());
    
    // Assertions
    await dashboardPage.verifyBalance(expectedBalance);
    await dashboardPage.navigateToTransactions();
    await transactionsPage.verifyDepositTransaction(depositAmount.toString());
  });

  test('should successfully withdraw amount', async () => {
    const depositAmount = 100;
    const withdrawalAmount = 50;

    // Setup 
    await dashboardPage.navigateToDeposit();
    await dashboardPage.deposit(depositAmount.toString());
    await dashboardPage.verifyBalance(depositAmount);

    // Core Test Logic
    await dashboardPage.navigateToWithdrawal();
    const currentBalance = Number(await dashboardPage.getBalance());
    const expectedBalance = currentBalance - withdrawalAmount;

    await dashboardPage.withdrawal(withdrawalAmount.toString());

    // Assertions
    await dashboardPage.verifyBalance(expectedBalance);
    await dashboardPage.navigateToTransactions();
    await transactionsPage.verifyWithdrawalTransaction(withdrawalAmount.toString());
  });

  // === NEGATIVE TESTS ===

  test('should show error when submitting empty fields', async () => {
    await dashboardPage.navigateToDeposit();
    await dashboardPage.verifyEmptyDepositValidation();

    await dashboardPage.navigateToWithdrawal();
    await dashboardPage.verifyEmptyWithdrawalValidation();
  });

  test('should reject non-numeric characters', async () => {
    const invalidInput = 'xyz';

    await dashboardPage.navigateToDeposit();
    await dashboardPage.verifyInvalidDepositValidation(invalidInput);

    await dashboardPage.navigateToWithdrawal();
    await dashboardPage.verifyInvalidWithdrawalValidation(invalidInput);
  });

  test('should reject special characters', async () => {
    const invalidInput = '!@#$%';

    await dashboardPage.navigateToDeposit();
    await dashboardPage.verifyInvalidDepositValidation(invalidInput);

    await dashboardPage.navigateToWithdrawal();
    await dashboardPage.verifyInvalidWithdrawalValidation(invalidInput);
  });
});