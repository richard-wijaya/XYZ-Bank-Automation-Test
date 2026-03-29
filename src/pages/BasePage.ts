import { Page } from '@playwright/test';
import path from 'path';
import fs from 'fs';

/**
 * BasePage - Base class for all page objects
 * Provides common functionality like screenshots and waits
 */
export class BasePage {
  protected page: Page;
  protected screenshotDir = path.join(__dirname, '../../screenshots');

  constructor(page: Page) {
    this.page = page;
    this.ensureScreenshotDir();
  }

  private ensureScreenshotDir() {
    if (!fs.existsSync(this.screenshotDir)) {
      fs.mkdirSync(this.screenshotDir, { recursive: true });
    }
  }

  async takeScreenshot(name: string) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `${name}_${timestamp}.png`;
    const filepath = path.join(this.screenshotDir, filename);
    await this.page.screenshot({ path: filepath });
    console.log(`Screenshot saved: ${filepath}`);
  }

  async waitForElement(selector: string, timeout = 5000) {
    await this.page.waitForSelector(selector, { timeout });
  }
}
