import { test, expect } from './test.setup';
import {HomePage} from '../pages/HomePage/home.page';

test('Test 2 - Adding 2 products to cart', async ({page}): Promise<void> => {
    const homePage = new HomePage(page);
    await homePage.goto();
    const productsPage = await homePage.gotoProductsPage();
    

    // Adding products to the cart
    const cartPage = await productsPage.addProductsAndGoToCart();
    
    // Check the quantity of added items
   const cartTotalQuantity = await cartPage.getTotalQuantity();
   expect(cartTotalQuantity).toBe(2);
});