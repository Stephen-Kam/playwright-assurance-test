
// support/hooks.js
const { Before, After, Status } = require('@cucumber/cucumber');

Before(async function (scenario) {
  await this.launch();
});

After(async function (scenario) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    await this.attach(screenshot, 'image/png');
  }
  await this.close();
});
