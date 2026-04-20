# Playwright Automation Framework — Build Walkthrough

## Summary

Built a complete, production-grade test automation framework for [automationexercise.com](https://www.automationexercise.com/) using **Playwright + TypeScript**. The framework implements all **26 UI test cases** and **14 API test endpoints** from the website.

---

## What Was Built

### 📊 Stats
| Metric | Count |
|--------|-------|
| **Total files created** | 45+ |
| **Page Objects** | 11 (Base + 10 pages) |
| **UI Test Specs** | 12 files covering 26 test cases |
| **API Test Specs** | 4 files covering 14 API endpoints |
| **Custom Fixtures** | 3 (Page, API, Auth) |
| **Utility modules** | 5 (Logger, Config, DataGen, APIHelper, AllureHelper) |
| **Type definitions** | 3 (User, Product, API) |

---

### Architecture Components

#### Page Object Model (11 pages)
- [base.page.ts](file:///d:/Ajay/Playwright%20FW/src/pages/base.page.ts) — Abstract base with header/footer/nav/scroll shared methods
- [home.page.ts](file:///d:/Ajay/Playwright%20FW/src/pages/home.page.ts) — Slider, recommended items, categories
- [login.page.ts](file:///d:/Ajay/Playwright%20FW/src/pages/login.page.ts) — Login form + signup entry
- [signup.page.ts](file:///d:/Ajay/Playwright%20FW/src/pages/signup.page.ts) — Full registration form (20+ fields)
- [products.page.ts](file:///d:/Ajay/Playwright%20FW/src/pages/products.page.ts) — Product listing, search, hover-add-to-cart, brands
- [product-detail.page.ts](file:///d:/Ajay/Playwright%20FW/src/pages/product-detail.page.ts) — Detail view, quantity, reviews
- [cart.page.ts](file:///d:/Ajay/Playwright%20FW/src/pages/cart.page.ts) — Cart table, remove, checkout initiation
- [checkout.page.ts](file:///d:/Ajay/Playwright%20FW/src/pages/checkout.page.ts) — Address verification, order review
- [payment.page.ts](file:///d:/Ajay/Playwright%20FW/src/pages/payment.page.ts) — Card form, invoice download
- [contact-us.page.ts](file:///d:/Ajay/Playwright%20FW/src/pages/contact-us.page.ts) — Contact form + file upload
- [category.page.ts](file:///d:/Ajay/Playwright%20FW/src/pages/category.page.ts) — Category/subcategory sidebar navigation

#### Custom Fixtures
- [test-fixtures.ts](file:///d:/Ajay/Playwright%20FW/src/fixtures/test-fixtures.ts) — Lazy-init page objects for all 10 pages
- [api-fixtures.ts](file:///d:/Ajay/Playwright%20FW/src/fixtures/api-fixtures.ts) — API context without baseURL (avoids CSRF)
- [auth-fixtures.ts](file:///d:/Ajay/Playwright%20FW/src/fixtures/auth-fixtures.ts) — Pre-authenticated page with auto-cleanup

#### Utilities
- [logger.ts](file:///d:/Ajay/Playwright%20FW/src/utils/logger.ts) — Winston with console + file transports
- [env-config.ts](file:///d:/Ajay/Playwright%20FW/src/utils/env-config.ts) — Typed dotenv config loader
- [test-data-generator.ts](file:///d:/Ajay/Playwright%20FW/src/utils/test-data-generator.ts) — Faker.js dynamic data
- [api-helper.ts](file:///d:/Ajay/Playwright%20FW/src/utils/api-helper.ts) — APIRequestContext wrapper with absolute URL resolution
- [allure-helper.ts](file:///d:/Ajay/Playwright%20FW/src/utils/allure-helper.ts) — Step-level reporting, attachments

---

## Key Design Decisions

### 1. CSRF Workaround for API Tests
**Problem**: automationexercise.com runs on Django which auto-adds CSRF protection. Setting `baseURL` on Playwright's APIRequestContext causes it to send an `Origin` header, triggering 403 Forbidden.

**Solution**: Create the API context *without* `baseURL` and have `ApiHelper` resolve full absolute URLs internally. This prevents the Origin header from being sent.

### 2. Tagging System
Tests use `@smoke` and `@regression` tags directly in test titles, filterable via Playwright's `--grep` flag. No need for external tagging libraries.

### 3. Faker.js for Test Isolation
Every test generates unique user data via Faker.js, preventing state collision during parallel execution. No shared mutable test data.

### 4. Allure Step Wrapping
Each test step is wrapped in `allureStep()` for granular Allure report output. Screenshots and JSON data can be attached at any point.

---

## Verification Results

### TypeScript Compilation
```
✅ 0 errors — clean compilation
```

### API Tests (11/11 passed)
```
ok  1  API 10: POST Verify Login with invalid details
ok  2  API 9: DELETE Verify Login (405)
ok  3  API 8: POST Verify Login without email parameter
ok  4  API 7: POST Verify Login with valid details
ok  5  API 3: GET All Brands List
ok  6  API 4: PUT To All Brands List (405)
ok  7  API 1: GET All Products List
ok  8  API 2: POST To All Products List (405)
ok  9  API 5: POST To Search Product
ok 10  API 6: POST To Search Product without parameter
ok 11  API 11-12-13-14: Full Account CRUD Lifecycle

11 passed (10.9s)
```

---

## Run Commands

```bash
# All tests
npm test

# By type
npm run test:ui            # UI tests only
npm run test:api           # API tests only

# By tag
npm run test:smoke         # Smoke suite
npm run test:regression    # Regression suite

# By browser
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Debug
npm run test:headed        # Visible browser
npm run test:debug         # Playwright Inspector

# Shards
npx playwright test --shard=1/4

# Reports
npm run allure:report      # Generate + open Allure
npx playwright show-report # Playwright HTML report

# Environment
ENV=qa npm test
```
