import {Page} from "@playwright/test";
import {BasePage} from "../BasePage/base.page";

export class ContactFormPage extends BasePage {
    private readonly contactFormNameField = this.page.locator("//input[@data-qa='name']");
    private readonly contactFormEmailField = this.page.locator("//input[@data-qa='email']");
    private readonly contactFormSubjectField = this.page.locator("//input[@data-qa='subject']");
    private readonly contactFormMessageField = this.page.locator("//textarea[@data-qa='message']");
    private readonly contactFormSubmitButton = this.page.locator("//input[@data-qa='submit-button']");
    private readonly contactFormSuccessMessage = this.page.locator("//*[@class='status alert alert-success']");
    
    constructor(page: Page) {
        super(page);
    }
    
    async fillAndSubmitContactForm(): Promise<boolean> {
        await this.contactFormNameField.fill('John');
        await this.contactFormEmailField.fill('test@test.com');
        await this.contactFormSubjectField.fill('Test');
        await this.contactFormMessageField.fill('Test message');

        // Handling chrome dialog message
        this.page.once('dialog', async (dialog) => {
            console.log(`Dialog message: ${dialog.message()}`);
            await dialog.accept();
        });

        await this.page.waitForTimeout(500);
        await this.contactFormSubmitButton.click();
        
        try {
            await this.contactFormSuccessMessage.waitFor({state: 'visible', timeout: 30000});
            return true;
        }
        catch (error) {
            console.log('Success message not appeared');
            return false;
        }
    } 
}