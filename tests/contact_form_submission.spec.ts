import { test, expect } from './test.setup';
import {HomePage} from '../pages/HomePage/home.page';

test('Test 3 - Contact form submission', async ({page}): Promise<void> => {
    const homePage = new HomePage(page);
    await homePage.goto();
    const contactFormPage = await homePage.gotoContactPage();
    
    // Filling contact form and submit
    const isSuccess = await contactFormPage.fillAndSubmitContactForm();

    // Assert that success message is displayed
    expect(isSuccess).toBe(true);
});