
// features/step-definitions/example.steps.js
const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');


Given('A user logs into the website as a regular user', async function () {
    await this.page.goto('https://www.saucedemo.com');
    // Java methods to convert
    //    basePage.driver.findElement(By.id("user-name")).sendKeys("standard_user");
    // basePage.driver.findElement(By.id("password")).sendKeys("secret_sauce");
    // basePage.driver.findElement(By.id("login-button")).click();
});

When('They add the {string} to their cart', async function (item) {
//TODO
/*
Java methods to convert
    String nameToUse = productName.replace(" ", "-");
    basePage
        .driver
        .findElement(By.id(String.format("add-to-cart-sauce-labs-%s", nameToUse)))
        .click();
*/
});

When('They add the {string} to their cart', async function (item) {
//TODO
});

Then('Their cart shows {string} items added', async function (quanity) {
//TODO
/*
Java methods to convert
    String expected =
        basePage.driver.findElement(By.cssSelector("span.shopping_cart_badge")).getText();
    assertEquals(expected, numberOfItems);
 */
});



