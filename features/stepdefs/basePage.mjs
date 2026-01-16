export default class BasePage {
    page;

    constructor(page) {
        this.page = page;
    }

    async enterText(locator, text) {
        await this.page.locator(locator).fill(text);
    }
}