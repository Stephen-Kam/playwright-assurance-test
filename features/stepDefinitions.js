
// features/step-definitions/example.steps.js
const { Given, When, Then, Before, After, Status, world, setDefaultTimeout } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { chromium } = require('@playwright/test');

let browser;
let context;
let page;

setDefaultTimeout(10 * 1000);

Before(async () => {
  browser = await chromium.launch({ headless: false });
  context = await browser.newContext();
  page = await context.newPage();
});

After(async function (scenario) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    const screenshot = await page.screenshot({ fullPage: true });
    if (screenshot) await world.attach(screenshot, 'image/png');
  }
  await page.close();
  await context.close();
  await browser.close();
});


Given('A user logs into the website as a regular user', async function () {
  await page.goto('https://www.saucedemo.com');

  await page.locator("#user-name").fill("standard_user");
  await page.locator("#password").fill("secret_sauce");
  await page.locator("#login-button").click();
});

When('They add the {string} to their cart', async function (item) {
  let nameToUse = item.replace(" ", "-");
  await page.locator("#add-to-cart-sauce-labs-" + nameToUse).click();
});

Then('Their cart shows {string} items added', async function (quanity) {
  await expect(page.locator("span.shopping_cart_badge")).toHaveText(quanity);
});



