# 🧪 Test Execution Guide — Step by Step

---

## Step 1: Prerequisites Check

Make sure you have these installed on your machine:

| Tool | Minimum Version | Check Command |
|------|----------------|---------------|
| Node.js | 18+ (recommended 20) | `node -v` |
| npm | 8+ | `npm -v` |

---

## Step 2: Install Dependencies

Open a terminal in the project folder `d:\Ajay\Playwright FW` and run:

```bash
npm install
```

This installs Playwright, TypeScript, Allure, Winston, Faker.js, and all other dependencies.

---

## Step 3: Install Playwright Browsers

```bash
# Install all browsers (Chromium, Firefox, WebKit)
npx playwright install --with-deps

# OR install only Chromium (faster, sufficient for most testing)
npx playwright install --with-deps chromium
```

---

## Step 4: Run Tests

### 4a. Run ALL Tests (UI + API, all browsers)
```bash
npm test
```

> [!NOTE]
> This runs all 26 UI tests across Chromium, Firefox, WebKit **plus** all 14 API tests. It can take 10-15 minutes.

---

### 4b. Run Only API Tests (fastest way to verify setup)
```bash
npm run test:api
```
Expected: **11 tests pass** in ~10 seconds. This is the best way to confirm your setup works.

---

### 4c. Run Only UI Tests
```bash
npm run test:ui
```
This runs all 26 UI test cases across all 3 browsers.

---

### 4d. Run by Tag — Smoke Suite (critical path only)
```bash
npm run test:smoke
```
Runs only tests tagged with `@smoke` — a subset of the most critical tests for quick validation.

---

### 4e. Run by Tag — Regression Suite (full suite)
```bash
npm run test:regression
```
Runs the complete regression suite.

---

### 4f. Run Specific Browser Only
```bash
npm run test:chromium      # Chromium only
npm run test:firefox       # Firefox only
npm run test:webkit        # WebKit (Safari) only
```

---

### 4g. Run a Single Test File
```bash
npx playwright test tests/ui/auth/login-user.spec.ts
```

---

### 4h. Run a Single Test by Name
```bash
npx playwright test -g "TC1: Register User"
```

---

### 4i. Run with Visible Browser (Headed Mode)
```bash
npm run test:headed
```
Opens the browser so you can watch the tests run in real-time.

---

### 4j. Run in Debug Mode (Playwright Inspector)
```bash
npm run test:debug
```
Opens the **Playwright Inspector** — lets you step through tests one action at a time, inspect selectors, and see locators live.

---

### 4k. Run with Parallel Sharding (for CI or large runs)
```bash
# Split tests across 4 shards and run shard 1
npx playwright test --shard=1/4

# Run shard 2
npx playwright test --shard=2/4
```

---

## Step 5: View Test Results

### 5a. Playwright HTML Report
After any test run, a built-in HTML report is generated:
```bash
npx playwright show-report
```
Opens a local web server with an interactive report showing pass/fail, screenshots, traces, and videos.

---

### 5b. Allure Report (recommended for detailed analysis)
```bash
# Generate and open in one command
npm run allure:report

# Or step by step:
npm run allure:generate    # Generates report from allure-results/
npm run allure:open        # Opens report in browser
```

The Allure report includes:
- ✅ Step-level breakdown of each test
- 📸 Screenshots on failure
- 🎬 Videos on retry
- 📊 Trends and history (when run multiple times)
- 🏷️ Filtering by feature, severity, tag

---

### 5c. View Trace (for failed tests)
When a test fails on retry, Playwright captures a **trace** file. View it with:
```bash
npx playwright show-trace test-results/<test-folder>/trace.zip
```
The trace viewer shows a timeline of every action, DOM snapshots, network requests, and console logs.

---

## Step 6: Environment Configuration

### Switch Environments
```bash
# Default (dev)
npm test

# QA environment
set ENV=qa && npm test

# Production environment
set ENV=prod && npm test
```

### What Each Environment Controls
| Setting | dev | qa | prod |
|---------|-----|-----|------|
| Timeout | 30s | 30s | 45s |
| Workers | 4 | 4 | 2 |
| Retries | 1 | 2 | 2 |
| Log Level | info | info | warn |

---

## Step 7: Viewing Logs

Winston logs are saved to the `logs/` folder:

```bash
# View combined log
type logs\combined.log

# View error-only log
type logs\error.log
```

---

## Quick Reference Card

| What You Want | Command |
|---------------|---------|
| Run everything | `npm test` |
| API tests only | `npm run test:api` |
| UI tests only | `npm run test:ui` |
| Smoke suite | `npm run test:smoke` |
| Regression suite | `npm run test:regression` |
| Single browser | `npm run test:chromium` |
| Single file | `npx playwright test tests/ui/auth/login-user.spec.ts` |
| Single test | `npx playwright test -g "TC1: Register User"` |
| Watch mode | `npm run test:headed` |
| Debug mode | `npm run test:debug` |
| Allure report | `npm run allure:report` |
| HTML report | `npx playwright show-report` |
| Clean artifacts | `npm run clean` |

---

## Test File → Test Case Mapping

| Test File | Test Cases |
|-----------|------------|
| `tests/ui/auth/register-user.spec.ts` | TC1, TC5 |
| `tests/ui/auth/login-user.spec.ts` | TC2, TC3, TC4 |
| `tests/ui/contact/contact-us.spec.ts` | TC6 |
| `tests/ui/navigation/test-cases-page.spec.ts` | TC7 |
| `tests/ui/products/products-page.spec.ts` | TC8, TC9, TC19 |
| `tests/ui/cart/subscription.spec.ts` | TC10, TC11 |
| `tests/ui/cart/cart-operations.spec.ts` | TC12, TC13, TC17, TC22 |
| `tests/ui/checkout/place-order.spec.ts` | TC14, TC15, TC16, TC23, TC24 |
| `tests/ui/navigation/category-navigation.spec.ts` | TC18 |
| `tests/ui/cart/search-cart-login.spec.ts` | TC20 |
| `tests/ui/products/product-review.spec.ts` | TC21 |
| `tests/ui/navigation/scroll.spec.ts` | TC25, TC26 |
| `tests/api/products-api.spec.ts` | API 1, 2, 5, 6 |
| `tests/api/brands-api.spec.ts` | API 3, 4 |
| `tests/api/auth-api.spec.ts` | API 7, 8, 9, 10 |
| `tests/api/user-account-api.spec.ts` | API 11, 12, 13, 14 |

---

## Recommended Execution Order (First Time)

1. **`npm run test:api`** — Verify API tests pass (fastest, no browser needed)
2. **`npx playwright test tests/ui/auth/login-user.spec.ts --project=chromium`** — Verify one UI test
3. **`npm run test:smoke`** — Run smoke suite across all browsers
4. **`npm test`** — Full suite run
5. **`npm run allure:report`** — Review the Allure report
