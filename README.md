# XYZ Bank - Automated Testing Suite with Playwright

A comprehensive test automation suite for the XYZ Banking Application using Playwright and TypeScript, this framework demonstrates modern automation principles including dynamic waits, strict data typing, and robust Page Object Model (POM) architecture.

## 📋 Project Overview

This project automates testing of the banking application with a focus on:
- **Deposit functionality**
- **Withdrawal functionality**
- **Negative test cases**
- **Automatic screenshot capture** on test failures
- **Page Object Model** pattern for clean, maintainable code
- **Parallel test execution** for faster results

**Application Under Test (AUT):**  
https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login

---

## 🏗️ Project Structure

```
Uberall Automation Test/
├── src/
│   └── pages/
│       ├── BasePage.ts              # Base class with screenshot & wait utilities
│       ├── LoginPage.ts             # Customer login flow
│       ├── DashboardPage.ts         # Deposit/Withdrawal operations & validation
│       └── TransactionsPage.ts      # Transaction history & verification
├── tests/
│   └── cases.spec.ts                # All test cases (deposit, withdrawal, negative)
├── screenshots/                     # Auto-generated screenshots (success & errors)
├── playwright-report/               # HTML test report (generated after run)
├── package.json                     # Project dependencies & scripts
├── playwright.config.ts             # Playwright configuration
├── tsconfig.json                    # TypeScript configuration
├── .prettierrc                      # Code formatting rules
├── .gitignore                       # Git ignore patterns
└── README.md                        # This file
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. Install dependencies and Playwright browsers
```
npm install
npx playwright install
```

2. Execute the full suite (Headless)
```
npx playwright test
```

3. View the execution report and artifacts
```
npx playwright show-report
```

---

## 🎯 Test Coverage

### Functional Coverage
- ✅ Customer login flow
- ✅ Deposit transactions with balance verification
- ✅ Withdrawal transactions with balance verification
- ✅ Transaction history validation
- ✅ Balance accuracy checks

### Test Suite Coverage
- ✅ **E2E Deposit Flow:** Validates ledger math and transaction record creation.
- ✅ **E2E Withdrawal Flow:** Handles prerequisite deposit setup, validates ledger deduction, and verifies debit records.
- ✅ **Negative Input Validation:** Ensures the UI strictly blocks empty submissions, alphabetic strings, and special characters.

### Quality Attributes
- ✅ Page Object Model pattern
- ✅ DRY principles (reusable methods)
- ✅ Clear, descriptive test names
- ✅ Meaningful assertions (not just UI checks)
- ✅ Automatic error screenshots
- ✅ Parallel execution support
- ✅ Cross-browser compatibility