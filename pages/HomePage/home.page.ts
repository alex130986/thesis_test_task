import {
    Page
} from "@playwright/test"; 
import {BasePage} from "../BasePage/base.page";
import {ProductsPage} from "../ProductsPage/products.page";
import {ContactFormPage} from "../ContactFormPage/contact.form.page";

export class HomePage extends BasePage {
    private readonly url = 'https://automationexercise.com/';
    
    private readonly productsLink= this.page.locator("//*[@href='/products']");
    private readonly cartLink = this.page.locator("//a[text()=' Cart']");
    private readonly signUpLoginLink= this.page.locator("//a[text()=' Signup / Login']");
    private readonly contactLink = this.page.locator("//a[text()=' Contact us']");

    constructor(page: Page) {
        super(page);
    }

    async goto(): Promise<void> {   
        await this.navigate(this.url);
        const cookieButton = this.page.locator("//p[text()='Consent']");
        
        if(await cookieButton.isVisible())
            await cookieButton.click();
        
        await this.waitForLoadState();
    }
    
    async gotoProductsPage(): Promise<ProductsPage> {
        await this.productsLink.click();
        await this.page.waitForURL('**/products');
        return new ProductsPage(this.page);
    }

    async gotoContactPage(): Promise<ContactFormPage> {
        await this.contactLink.click();
        return new ContactFormPage(this.page);
    }
}