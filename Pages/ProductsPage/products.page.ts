import {Page} from "@playwright/test";
import {BasePage} from "../BasePage/base.page";
import {CartPage} from "../CartPage/cart.page";

export class ProductsPage extends BasePage {

    private readonly searchInput= this.page.locator("input#search_product");
    private readonly searchButton= this.page.locator("button#submit_search");
    private readonly productNames= this.page.locator(".productinfo p");
    private readonly firstProduct= this.page.locator("//a[@data-product-id='1']").first();
    private readonly secondProduct= this.page.locator("//a[@data-product-id='2']").first();
    private readonly continueShoppingButton= this.page.locator("//button[@data-dismiss='modal']");
    private readonly continueShoppingModalCartButton= this.page.getByText("View Cart");
    
    constructor(page: Page) {
        super(page);
    }
    
    async searchProduct(productName:string): Promise<void> {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
        await this.page.waitForURL('**/products?search=*');
        await this.productNames.first().waitFor({state: 'visible'});
    }
    
    async getVisibleProductNames(): Promise<string[]>{
     return await this.productNames.allTextContents(); 
    }
    
    async addProductsAndGoToCart(): Promise<CartPage> {
        await this.firstProduct.click();
        await this.continueShoppingButton.click();
        await this.secondProduct.click();
        await this.continueShoppingModalCartButton.click();
        return new CartPage(this.page);
    }
}
