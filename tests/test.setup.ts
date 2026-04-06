// tests/test.setup.ts
import { test as base, expect as baseExpect } from '@playwright/test';
import { setupAdBlock } from './SetUp/block-ads';

// Creating a custom test with ad blocking
export const test = base.extend({
    page: async ({ page }, use) => {
        // Block ads before each test
        await setupAdBlock(page);
        await use(page);
    },
});

export const expect = baseExpect;