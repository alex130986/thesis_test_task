import {Page} from "@playwright/test"; 

export abstract class BasePage {
    protected constructor(protected page: Page) {}
    
    protected async navigate(url: string) {
        await this.page.goto(url);
    }
    
    protected async waitForLoadState(){
        await this.page.waitForLoadState('networkidle');
    }
}