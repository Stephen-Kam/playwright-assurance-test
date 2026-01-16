
// features/step-definitions/example.steps.js
const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');


Given('A user logs into the website as a regular user', async function () {
    await this.page.goto('https://www.saucedemo.com');
});

When('They add the {string} to their cart', async function (item) {
//TODO
});

When('They add the {string} to their cart', async function (item) {
//TODO
});

Then('Their cart shows {string} items added', async function (quanity) {
//TODO
});



