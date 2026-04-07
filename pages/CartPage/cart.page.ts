import {Page} from "@playwright/test";
import {BasePage} from "../BasePage/base.page";

export class CartPage extends BasePage {
    private readonly allQuantityButtons = this.page.locator("//button[@class='disabled']");

    constructor(page: Page) {
        super(page);
    }

    async getTotalQuantity(): Promise<number> {
        const quantities = await this.allQuantityButtons.allTextContents();
        let total = 0;
        for (const q of quantities) {
            total += parseInt(q.trim(), 10);
        }
        return total;
    }
}