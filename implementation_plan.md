# Production-Grade Playwright Test Automation Framework

Build a complete, enterprise-level test automation framework for [automationexercise.com](https://www.automationexercise.com/) using Playwright + TypeScript, covering all 26 UI test cases and 14 API endpoints.

---

## Proposed Changes

### Phase 1: Project Initialization & Configuration

#### [NEW] package.json
- Playwright, TypeScript, Allure, Winston, dotenv, Faker.js dependencies
- Scripts: `test`, `test:smoke`, `test:regression`, `test:api`, `test:ui`, `allure:generate`, `allure:open`, `allure:report`

#### [NEW] tsconfig.json
- Strict TypeScript config with path aliases (`@pages`, `@utils`, `@fixtures`, etc.)

#### [NEW] playwright.config.ts
- Multi-project setup: Chromium, Firefox, WebKit
- Parallel execution with worker count
- Retry on failure (2 retries CI, 0 local)
- Screenshot on failure, video on first-retry
- Trace on first-retry
- Allure reporter integration
- Base URL from env
- Global setup/teardown references
- Grep-based tagging (`@smoke`, `@regression`)
- Shard support via CLI

#### [NEW] .env / .env.qa / .env.prod
- `BASE_URL`, `API_BASE_URL`, `DEFAULT_TIMEOUT`, `HEADLESS`, `WORKERS`
- User credentials for login tests

#### [NEW] .gitignore
- node_modules, test-results, allure-results, allure-report, .env, videos, screenshots

---

### Phase 2: Core Utilities (`src/utils/`)

#### [NEW] src/utils/logger.ts
- Winston logger with console + file transports
- Log levels: error, warn, info, debug
- Timestamped, colorized output
- Separate log files for errors vs combined

#### [NEW] src/utils/env-config.ts
- Load `.env` files using dotenv
- Typed config object with all environment variables
- Defaults for missing values

#### [NEW] src/utils/test-data-generator.ts
- Faker.js-based dynamic data generation
- Methods: `generateUser()`, `generateAddress()`, `generatePaymentInfo()`, `generateEmail()`, `generateProduct()`
- Returns typed objects (interfaces from `src/types/`)

#### [NEW] src/utils/api-helper.ts
- Wrapper around Playwright's `APIRequestContext`
- Methods: `get()`, `post()`, `put()`, `delete()`
- Auto-logging of request/response
- Response parsing helpers

#### [NEW] src/utils/allure-helper.ts
- Allure step decorator/wrapper
- Attach screenshots, videos, request/response data
- Step-level reporting utilities

---

### Phase 3: Type Definitions (`src/types/`)

#### [NEW] src/types/user.types.ts
```typescript
interface UserRegistration {
  name: string; email: string; password: string; title: 'Mr' | 'Mrs' | 'Miss';
  birthDay: string; birthMonth: string; birthYear: string;
  firstName: string; lastName: string; company: string;
  address1: string; address2: string; country: string;
  state: string; city: string; zipcode: string; mobileNumber: string;
}
interface LoginCredentials { email: string; password: string; }
interface UserDetail { id: number; name: string; email: string; /* ...etc */ }
```

#### [NEW] src/types/product.types.ts
```typescript
interface Product { id: number; name: string; price: string; brand: string; category: string; }
interface CartItem extends Product { quantity: number; total: string; }
```

#### [NEW] src/types/api.types.ts
```typescript
interface ApiResponse<T> { responseCode: number; message?: string; data?: T; }
interface ProductsListResponse { products: Product[]; }
interface BrandsListResponse { brands: Brand[]; }
```

---

### Phase 4: Page Objects (`src/pages/`)

Each page class encapsulates locators and action methods. All use `Page` from Playwright.

#### [NEW] src/pages/base.page.ts
- Abstract base class with common methods:
  - `navigate(path)`, `getTitle()`, `waitForPageLoad()`
  - `takeScreenshot()`, `scrollToBottom()`, `scrollToTop()`
  - `acceptAlert()`, `isVisible(locator)`
  - Header/footer common locators (nav links, logged-in user text)

#### [NEW] src/pages/home.page.ts
- Locators: slider, category sidebar, recommended items, subscription section, scroll-up arrow
- Methods: `verifyHomePage()`, `clickSignupLogin()`, `clickProducts()`, `clickCart()`, `clickContactUs()`, `clickTestCases()`, `verifyLoggedInAs(name)`, `clickDeleteAccount()`, `clickLogout()`, `subscribeWithEmail(email)`, `verifySubscriptionSuccess()`, `getRecommendedItems()`, `addRecommendedToCart()`, `clickScrollUpArrow()`, `verifyScrolledUp()`

#### [NEW] src/pages/login.page.ts
- Locators: login form (email, password, login button), signup form (name, email, signup button), error messages
- Methods: `login(email, password)`, `startSignup(name, email)`, `verifyLoginPageVisible()`, `verifyLoginError()`, `verifySignupError()`

#### [NEW] src/pages/signup.page.ts
- Locators: All registration form fields (title, name, email, password, DOB selects, checkboxes, address fields)
- Methods: `fillAccountInfo(userData)`, `fillAddressInfo(userData)`, `clickCreateAccount()`, `verifyAccountCreated()`, `clickContinue()`

#### [NEW] src/pages/products.page.ts
- Locators: product list, search input, search button, view product links, product cards, overlay add-to-cart
- Methods: `verifyAllProductsPage()`, `searchProduct(name)`, `verifySearchResults(name)`, `viewProduct(index)`, `hoverAndAddToCart(index)`, `clickContinueShopping()`, `clickViewCart()`, `getBrands()`, `clickBrand(name)`, `verifyBrandPage(name)`

#### [NEW] src/pages/product-detail.page.ts
- Locators: product name, category, price, availability, condition, brand, quantity input, add-to-cart, review form
- Methods: `verifyProductDetails()`, `setQuantity(qty)`, `addToCart()`, `writeReview(name, email, review)`, `verifyReviewSuccess()`

#### [NEW] src/pages/cart.page.ts
- Locators: cart table rows, product names, prices, quantities, totals, remove buttons, proceed-to-checkout, empty-cart message
- Methods: `verifyCartPage()`, `getCartItems()`, `verifyProductInCart(name, price, qty, total)`, `removeProduct(index)`, `verifyProductRemoved()`, `clickProceedToCheckout()`, `clickSignupLoginFromCheckout()`

#### [NEW] src/pages/checkout.page.ts
- Locators: delivery address, billing address, order review, comment textarea, place-order button
- Methods: `verifyAddressDetails(expected)`, `verifyBillingAddress(expected)`, `enterComment(text)`, `clickPlaceOrder()`

#### [NEW] src/pages/payment.page.ts
- Locators: card name, card number, CVC, expiry month/year, pay button, success message, download invoice
- Methods: `fillPaymentDetails(paymentInfo)`, `clickPayAndConfirm()`, `verifyOrderSuccess()`, `downloadInvoice()`, `clickContinue()`

#### [NEW] src/pages/contact-us.page.ts
- Locators: name, email, subject, message inputs, file upload, submit button, success message, home button
- Methods: `fillContactForm(data)`, `uploadFile(path)`, `submitForm()`, `verifySuccessMessage()`, `clickHome()`

#### [NEW] src/pages/category.page.ts
- Locators: category sidebar, subcategory links, category page title
- Methods: `clickCategory(name)`, `clickSubCategory(parent, child)`, `verifyCategoryPage(expected)`

---

### Phase 5: Custom Fixtures (`src/fixtures/`)

#### [NEW] src/fixtures/test-fixtures.ts
```typescript
import { test as base } from '@playwright/test';

// Extend Playwright's test with page objects as fixtures
type PageFixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
  signupPage: SignupPage;
  productsPage: ProductsPage;
  productDetailPage: ProductDetailPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  paymentPage: PaymentPage;
  contactUsPage: ContactUsPage;
  categoryPage: CategoryPage;
};

export const test = base.extend<PageFixtures>({ /* lazy-init each page */ });
export { expect } from '@playwright/test';
```

#### [NEW] src/fixtures/api-fixtures.ts
- Custom fixture providing pre-configured `APIRequestContext` via `apiHelper`
- Auto-cleanup of created accounts after tests

#### [NEW] src/fixtures/auth-fixtures.ts
- Fixture that provides a pre-authenticated page (registered + logged-in user)
- Uses `storageState` for session persistence across tests
- Cleanup: deletes test account after suite

---

### Phase 6: Hooks (`src/hooks/`)

#### [NEW] src/hooks/global-setup.ts
- Load environment config
- Verify target URL is reachable (health check)
- Create allure-results directory
- Log framework version info

#### [NEW] src/hooks/global-teardown.ts
- Clean up temp files
- Log test run completion summary

---

### Phase 7: Test Data (`src/test-data/`)

#### [NEW] src/test-data/users.json
```json
{
  "validUser": { "email": "...", "password": "...", "name": "..." },
  "invalidUser": { "email": "invalid@test.com", "password": "wrongpass" }
}
```

#### [NEW] src/test-data/products.json
- Product search terms, expected results

#### [NEW] src/test-data/payment.json
- Test card details (name, number, CVC, expiry)

#### [NEW] src/test-data/contact-form.json
- Contact us form data

---

### Phase 8: UI Tests (`tests/ui/`)

All tests use custom fixtures. Each test is tagged `@smoke` or `@regression`.

#### [NEW] tests/ui/auth/register-user.spec.ts
- **TC1**: Register User → verify account created → delete account
- **TC5**: Register with existing email → verify error
- Tags: `@smoke`, `@regression`

#### [NEW] tests/ui/auth/login-user.spec.ts
- **TC2**: Login with correct credentials → verify logged in → delete account
- **TC3**: Login with incorrect credentials → verify error
- **TC4**: Logout user → verify navigated to login page
- Tags: `@smoke`, `@regression`

#### [NEW] tests/ui/products/products-page.spec.ts
- **TC8**: Verify all products and product detail page
- **TC9**: Search product
- **TC19**: View & cart brand products
- Tags: `@regression`

#### [NEW] tests/ui/products/product-review.spec.ts
- **TC21**: Add review on product
- Tags: `@regression`

#### [NEW] tests/ui/cart/cart-operations.spec.ts
- **TC12**: Add products to cart, verify prices/qty/total
- **TC13**: Verify product quantity in cart
- **TC17**: Remove products from cart
- **TC22**: Add to cart from recommended items
- Tags: `@regression`

#### [NEW] tests/ui/cart/subscription.spec.ts
- **TC10**: Verify subscription on home page
- **TC11**: Verify subscription on cart page
- Tags: `@regression`

#### [NEW] tests/ui/checkout/place-order.spec.ts
- **TC14**: Place order — register while checkout
- **TC15**: Place order — register before checkout
- **TC16**: Place order — login before checkout
- **TC23**: Verify address details in checkout
- **TC24**: Download invoice after purchase
- Tags: `@smoke` (TC14), `@regression`

#### [NEW] tests/ui/navigation/category-navigation.spec.ts
- **TC18**: View category products
- Tags: `@regression`

#### [NEW] tests/ui/navigation/scroll.spec.ts
- **TC25**: Scroll up using arrow button
- **TC26**: Scroll up without arrow button
- Tags: `@regression`

#### [NEW] tests/ui/contact/contact-us.spec.ts
- **TC6**: Contact us form
- Tags: `@regression`

#### [NEW] tests/ui/navigation/test-cases-page.spec.ts
- **TC7**: Verify test cases page
- Tags: `@regression`

#### [NEW] tests/ui/cart/search-cart-login.spec.ts
- **TC20**: Search products and verify cart after login
- Tags: `@regression`

---

### Phase 9: API Tests (`tests/api/`)

#### [NEW] tests/api/products-api.spec.ts
- **API 1**: GET all products list → 200, validate products array
- **API 2**: POST to products list → 405, method not supported
- **API 5**: POST search product → 200, validate results
- **API 6**: POST search product without parameter → 400, bad request
- Tags: `@smoke`, `@regression`

#### [NEW] tests/api/brands-api.spec.ts
- **API 3**: GET all brands list → 200, validate brands array
- **API 4**: PUT to brands list → 405, method not supported
- Tags: `@regression`

#### [NEW] tests/api/auth-api.spec.ts
- **API 7**: POST verify login with valid details → 200
- **API 8**: POST verify login without email → 400
- **API 9**: DELETE verify login → 405
- **API 10**: POST verify login with invalid details → 404
- Tags: `@smoke`, `@regression`

#### [NEW] tests/api/user-account-api.spec.ts
- **API 11**: POST create account → 201
- **API 12**: DELETE account → 200
- **API 13**: PUT update account → 200
- **API 14**: GET user detail by email → 200
- Tags: `@smoke`, `@regression`

---

### Phase 10: CI/CD & Reporting

#### [NEW] .github/workflows/playwright-tests.yml
```yaml
name: Playwright Tests
on: [push, pull_request, workflow_dispatch]
jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        shard: [1/4, 2/4, 3/4, 4/4]   # Parallel shard execution
    steps:
      - Checkout
      - Setup Node 20
      - Install dependencies
      - Install Playwright browsers
      - Run tests with shard: ${{ matrix.shard }}
      - Upload allure-results artifact
  report:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - Download all allure-results artifacts
      - Merge results
      - Generate Allure report
      - Upload final report as artifact
      - Deploy to GitHub Pages (optional)
```

#### [NEW] README.md
- Project overview, architecture diagram
- Setup instructions
- All run commands:
  - `npm test` — Run all tests
  - `npm run test:smoke` — Smoke suite
  - `npm run test:regression` — Regression suite
  - `npm run test:ui` — UI tests only
  - `npm run test:api` — API tests only
  - `npx playwright test --shard=1/4` — Shard execution
  - `npm run allure:generate` — Generate report
  - `npm run allure:open` — Open report
- Folder structure explanation
- Contributing guidelines

---

## Folder Structure

```
d:\Ajay\Playwright FW\
├── .env
├── .env.qa
├── .env.prod
├── .gitignore
├── .github/
│   └── workflows/
│       └── playwright-tests.yml
├── package.json
├── tsconfig.json
├── playwright.config.ts
├── README.md
├── src/
│   ├── types/
│   │   ├── user.types.ts
│   │   ├── product.types.ts
│   │   └── api.types.ts
│   ├── utils/
│   │   ├── logger.ts
│   │   ├── env-config.ts
│   │   ├── test-data-generator.ts
│   │   ├── api-helper.ts
│   │   └── allure-helper.ts
│   ├── pages/
│   │   ├── base.page.ts
│   │   ├── home.page.ts
│   │   ├── login.page.ts
│   │   ├── signup.page.ts
│   │   ├── products.page.ts
│   │   ├── product-detail.page.ts
│   │   ├── cart.page.ts
│   │   ├── checkout.page.ts
│   │   ├── payment.page.ts
│   │   ├── contact-us.page.ts
│   │   └── category.page.ts
│   ├── fixtures/
│   │   ├── test-fixtures.ts
│   │   ├── api-fixtures.ts
│   │   └── auth-fixtures.ts
│   ├── hooks/
│   │   ├── global-setup.ts
│   │   └── global-teardown.ts
│   └── test-data/
│       ├── users.json
│       ├── products.json
│       ├── payment.json
│       └── contact-form.json
└── tests/
    ├── ui/
    │   ├── auth/
    │   │   ├── register-user.spec.ts
    │   │   └── login-user.spec.ts
    │   ├── products/
    │   │   ├── products-page.spec.ts
    │   │   └── product-review.spec.ts
    │   ├── cart/
    │   │   ├── cart-operations.spec.ts
    │   │   ├── subscription.spec.ts
    │   │   └── search-cart-login.spec.ts
    │   ├── checkout/
    │   │   └── place-order.spec.ts
    │   ├── contact/
    │   │   └── contact-us.spec.ts
    │   └── navigation/
    │       ├── category-navigation.spec.ts
    │       ├── scroll.spec.ts
    │       └── test-cases-page.spec.ts
    └── api/
        ├── products-api.spec.ts
        ├── brands-api.spec.ts
        ├── auth-api.spec.ts
        └── user-account-api.spec.ts
```

---

## Design Decisions

| Decision | Rationale |
|---|---|
| **Custom fixtures over direct page instantiation** | Automatic lifecycle management; pages are only created when a test needs them |
| **Base page class** | DRY principle — common header/footer/nav interactions shared across all pages |
| **Separate API helper** | API tests don't need browser; uses `APIRequestContext` directly for speed |
| **Winston logger** | Structured logging with file output; helps debug CI failures |
| **Faker.js for test data** | Each test run uses unique data; prevents state collision in parallel execution |
| **Allure reporting** | Industry standard; supports step-level, attachments, and CI integration |
| **Shard execution in CI** | 4 shards → ~4x speed improvement; each shard runs independently |
| **Tag-based filtering** | `@smoke` / `@regression` tags in test titles; filterable via `--grep` |
| **storageState auth fixture** | Login once, reuse session; speeds up tests requiring authentication |
| **Environment-based config** | `.env` files per environment; no hardcoded URLs or credentials |

---

## Verification Plan

### Automated Tests
1. `npx playwright test` — All tests pass across Chromium, Firefox, WebKit
2. `npx playwright test --grep @smoke` — Smoke suite passes
3. `npx playwright test tests/api/` — API tests pass
4. `npm run allure:generate && npm run allure:open` — Report generates successfully

### Manual Verification
- Review Allure report for step-level detail, screenshots, and video attachments
- Verify CI pipeline runs end-to-end on GitHub Actions
- Confirm parallel shards work correctly
- Validate cross-browser execution

> [!IMPORTANT]
> The framework will implement **all 26 UI test cases** and **all 14 API test cases** from the website. This is a large implementation. The plan above shows the structure — every test case will have full step-by-step implementation in the actual code.
