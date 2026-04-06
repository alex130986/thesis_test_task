// tests/setup/block-ads.ts
import { Page } from '@playwright/test';

export async function setupAdBlock(page: Page): Promise<void> {
    await page.route('**/*', async (route) => {
        const url = route.request().url();
        const blockedDomains = [
            'google_vignette',
            'googlesyndication.com',
            'doubleclick.net',
            'googleadservices.com',
            'pagead2.googlesyndication.com',
            'adservice.google.com',
        ];

        if (blockedDomains.some(domain => url.includes(domain))) {
            console.log(`Blocked: ${url}`);
            await route.abort();
        } else {
            await route.continue();
        }
    });
}