
// features/step-definitions/world.js
const { setWorldConstructor, setDefaultTimeout, World } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');

class CustomWorld {
  constructor() {
    this.browser = null;
    this.context = null;
    this.page = null;
    this.attach = null; // Cucumber will inject this in hooks
    this.parameters = {};
  }

  async launch() {
    if (!this.browser) {
      this.browser = await chromium.launch({ headless: true });
    }
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
  }

  async close() {
    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    // Keep browser for speed across scenarios? Set to null to close each time:
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }
}

setWorldConstructor(CustomWorld);
setDefaultTimeout(30 * 1000);
``
