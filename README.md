# Automation Exercise - Playwright Test Automation

Automated tests for [Automation Exercise](https://automationexercise.com) using Playwright with TypeScript and Page Object Model.

## Requirements

- Node.js (v18 or higher)
- npm (v9 or higher)

## Installation

```bash
# Clone repository
git clone https://github.com/alex130986/thesis_test_task.git
cd thesis_test_task

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

## Running Tests

```bash
# Run all tests
npm test

# Run specific test
npx playwright test tests/product_search.spec.ts
npx playwright test tests/products_add_to_cart.spec.ts
npx playwright test tests/contact_form_submission.spec.ts

# Run in headed mode (with browser visible)
npm run test:headed

# Run only in Chromium
npx playwright test --project=chromium

# Run with debug mode
npm run test:debug
```

## Test Cases

### Test 1 - Product Search

- Navigate to Products page
- Search for "Dress"
- Verify search results are displayed
- Assert that all visible product names contain the word "Dress" (case-insensitive)

### Test 2 - Add to Cart

- Browse to product listing
- Add two products to cart
- Navigate to Cart
- Assert that cart contains two items

### Test 3 - Contact Form Submission

- Navigate to Contact Us page
- Fill in all fields (name, email, subject, message)
- Submit the form
- Assert that success message is displayed

## Project Structure

```text
├── pages/
│   ├── BasePage/           # Base class with shared functionality
│   ├── HomePage/           # Home page objects and navigation
│   ├── ProductsPage/       # Product listing and search
│   ├── CartPage/           # Shopping cart verification
│   └── ContactFormPage/    # Contact form handling
├── tests/
│   ├── SetUp/              # Test configuration
│   │   └── block-ads.ts    # Ad blocking setup
│   ├── test.setup.ts       # Custom test with ad blocking
│   ├── product_search.spec.ts
│   ├── products_add_to_cart.spec.ts
│   └── contact_form_submission.spec.ts
├── playwright.config.ts    # Playwright configuration
├── package.json
└── README.md
```

## Architecture Decisions

### Page Object Model

Each page is represented by a dedicated class that encapsulates locators and methods. This improves maintainability and test readability.

### BasePage

Abstract class providing common functionality:

- Navigation handling with configurable timeouts
- Wait helpers for page stability

### Ad Blocking

Google Vignette ads randomly appear on the target website. Implemented network-level ad blocking using `page.route()` to prevent test interruptions.

### Dialog Handling

Contact form triggers a browser confirmation dialog. Used Playwright's dialog event handler to automatically accept it.

## Known Issues

### Test 1 - Product Search

The search for "Dress" returns some products that do not contain "Dress" in their name (e.g., "sleeves top and short - blue & pink"). This appears to be a bug in the search functionality of the test website.

## AI Usage

AI was used to help create the Google ad blocker, handle the Chrome browser confirmation popup, as well as provide general advice on TypeScript syntax.

## Configuration

Tests run in headed mode locally and headless in CI (controlled by the `CI` environment variable). Only Chromium is enabled by default.

Key configuration options:

- timeout: 60000
- headless: `false` locally, `true` in CI
- project: chromium

## Troubleshooting

### Tests fail with timeout

Increase timeout in `playwright.config.ts` or add `--timeout=90000` to test command.

### Google Vignette ad appears

Ad blocking is configured in `tests/test.setup.ts`. Verify that imports use `from './test.setup'` not `from '@playwright/test'`.

### Contact form dialog not handled

Ensure dialog handler is placed BEFORE the click action (as implemented in ContactFormPage).
