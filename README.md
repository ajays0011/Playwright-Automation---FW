<div align="center">

# 🎭 Playwright Automation Framework

### Production-Grade Test Automation for Web & API

[![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Allure](https://img.shields.io/badge/Allure_Report-FF6B35?style=for-the-badge&logo=allure&logoColor=white)](https://allurereport.org/)
[![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)](https://github.com/features/actions)

**A scalable, maintainable, enterprise-level test automation framework built with Playwright & TypeScript — featuring Page Object Model, cross-browser testing, Allure reporting, and CI/CD integration.**

[Getting Started](#-getting-started) · [Run Tests](#-running-tests) · [Reports](#-reporting) · [Architecture](#-architecture) · [CI/CD](#-cicd-pipeline)

</div>

---

## ✨ Key Features

| Feature | Description |
|---------|-------------|
| 🏗️ **Page Object Model** | 11 page objects with abstract base class for DRY, maintainable code |
| 🌐 **Cross-Browser** | Run on Chromium, Firefox, and WebKit from a single config |
| ⚡ **Parallel Execution** | Fully parallel test runs with configurable worker count |
| 🔀 **Shard Support** | Split tests across 4 shards for ~4x faster CI execution |
| 🔁 **Auto-Retry** | Configurable retry mechanism on failure with trace capture |
| 📸 **Visual Evidence** | Screenshots on failure, videos on retry, full trace on retry |
| 📊 **Allure Reports** | Step-level reporting with screenshots, videos, and data attachments |
| 🔌 **API Testing** | Dedicated API testing layer with typed request/response handling |
| 🧩 **Custom Fixtures** | Page, API, and auth fixtures for clean, boilerplate-free tests |
| 🎲 **Dynamic Test Data** | Faker.js-powered data generation for test isolation |
| 🏷️ **Tag System** | `@smoke` and `@regression` tags for selective test execution |
| 📝 **Structured Logging** | Winston logger with console + file transports |
| 🔐 **Environment Config** | `.env`-based config for dev/qa/prod environments |
| 🚀 **CI/CD Ready** | GitHub Actions workflow with parallel shards and Allure reporting |

---

## 📈 Test Coverage

<table>
<tr>
<td width="50%">

### 🖥️ UI Tests — 26 Test Cases

| Area | Tests | IDs |
|------|-------|-----|
| **Auth** | Register, Login, Logout | TC1–TC5 |
| **Products** | Listing, Search, Brands, Reviews | TC8–TC9, TC19, TC21 |
| **Cart** | Add, Remove, Quantity, Recommended | TC12–TC13, TC17, TC22 |
| **Checkout** | 3 Order Flows, Address, Invoice | TC14–TC16, TC23–TC24 |
| **Contact** | Form + File Upload | TC6 |
| **Navigation** | Categories, Scroll, Pages | TC7, TC18, TC25–TC26 |
| **Subscription** | Home & Cart Page | TC10–TC11 |
| **Cross-session** | Search → Cart → Login | TC20 |

</td>
<td width="50%">

### 🔌 API Tests — 14 Endpoints

| Area | Tests | IDs |
|------|-------|-----|
| **Products** | GET All, POST (405) | API 1–2 |
| **Search** | With & Without Param | API 5–6 |
| **Brands** | GET All, PUT (405) | API 3–4 |
| **Auth** | Valid, Invalid, Missing, Delete | API 7–10 |
| **Account CRUD** | Create, Read, Update, Delete | API 11–14 |

**Validates:**
- ✅ Status codes
- ✅ Response schema & structure
- ✅ Data integrity
- ✅ Error handling

</td>
</tr>
</table>

---

## 📂 Architecture

```
📦 playwright-automation-framework
├── 📄 playwright.config.ts          # Multi-project config (3 browsers + API)
├── 📄 .env / .env.qa / .env.prod    # Environment configs
│
├── 📂 src/
│   ├── 📂 pages/                    # 🏗️ Page Object Model
│   │   ├── base.page.ts                 # Abstract base (nav, scroll, footer)
│   │   ├── home.page.ts                 # Home page interactions
│   │   ├── login.page.ts               # Login & signup entry
│   │   ├── signup.page.ts              # Full registration (20+ fields)
│   │   ├── products.page.ts            # Listing, search, brands
│   │   ├── product-detail.page.ts      # Detail view, quantity, reviews
│   │   ├── cart.page.ts                # Cart table, remove, checkout
│   │   ├── checkout.page.ts            # Address verification, review
│   │   ├── payment.page.ts             # Card form, invoice download
│   │   ├── contact-us.page.ts          # Contact form + file upload
│   │   └── category.page.ts            # Category sidebar navigation
│   │
│   ├── 📂 fixtures/                 # 🧩 Custom Playwright Fixtures
│   │   ├── test-fixtures.ts             # Page object fixtures (lazy-init)
│   │   ├── api-fixtures.ts              # API context + helper
│   │   └── auth-fixtures.ts             # Pre-authenticated page
│   │
│   ├── 📂 utils/                    # 🛠️ Utilities
│   │   ├── logger.ts                    # Winston logger (console + file)
│   │   ├── env-config.ts               # Typed dotenv config
│   │   ├── test-data-generator.ts       # Faker.js dynamic data
│   │   ├── api-helper.ts               # API request wrapper
│   │   └── allure-helper.ts            # Allure step/attachment helpers
│   │
│   ├── 📂 types/                    # 📝 TypeScript Interfaces
│   │   ├── user.types.ts                # User, Login, Address
│   │   ├── product.types.ts             # Product, Cart, Payment
│   │   └── api.types.ts                 # API response/request types
│   │
│   ├── 📂 hooks/                    # 🪝 Global Setup/Teardown
│   │   ├── global-setup.ts              # Dir creation, health check
│   │   └── global-teardown.ts           # Cleanup, summary
│   │
│   └── 📂 test-data/               # 📊 Static Test Data
│       ├── users.json
│       ├── products.json
│       ├── payment.json
│       └── contact-form.json
│
├── 📂 tests/
│   ├── 📂 ui/                       # 🖥️ UI Test Specs
│   │   ├── auth/                        # TC1–TC5
│   │   ├── products/                    # TC8–TC9, TC19, TC21
│   │   ├── cart/                        # TC10–TC13, TC17, TC20, TC22
│   │   ├── checkout/                    # TC14–TC16, TC23–TC24
│   │   ├── contact/                     # TC6
│   │   └── navigation/                  # TC7, TC18, TC25–TC26
│   │
│   └── 📂 api/                      # 🔌 API Test Specs
│       ├── products-api.spec.ts         # API 1–2, 5–6
│       ├── brands-api.spec.ts           # API 3–4
│       ├── auth-api.spec.ts             # API 7–10
│       └── user-account-api.spec.ts     # API 11–14
│
└── 📂 .github/workflows/           # 🚀 CI/CD
    └── playwright-tests.yml             # 4-shard parallel pipeline
```

---

## 🚀 Getting Started

### Prerequisites

| Tool | Version | Check |
|------|---------|-------|
| Node.js | 18+ (recommended 20) | `node -v` |
| npm | 8+ | `npm -v` |

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/playwright-automation-framework.git
cd playwright-automation-framework

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install --with-deps

# 4. Verify setup — run API tests (no browser needed)
npm run test:api
```

---

## 🧪 Running Tests

### Quick Reference

| What You Want | Command |
|---------------|---------|
| 🔄 Run everything | `npm test` |
| 🔌 API tests only | `npm run test:api` |
| 🖥️ UI tests only | `npm run test:ui` |
| 💨 Smoke suite | `npm run test:smoke` |
| 📋 Regression suite | `npm run test:regression` |
| 🌐 Chrome only | `npm run test:chromium` |
| 🦊 Firefox only | `npm run test:firefox` |
| 🧭 WebKit only | `npm run test:webkit` |
| 👁️ Headed (visible browser) | `npm run test:headed` |
| 🐛 Debug mode | `npm run test:debug` |
| 📊 Generate Allure report | `npm run allure:report` |
| 🧹 Clean artifacts | `npm run clean` |

### Targeted Execution

```bash
# Single test file on Chrome
npx playwright test tests/ui/auth/login-user.spec.ts --project=chromium

# Single test by name
npx playwright test -g "TC1: Register User" --project=chromium

# Smoke suite on Chrome only
npx playwright test --grep @smoke --project=chromium

# Parallel shards (for CI)
npx playwright test --shard=1/4
npx playwright test --shard=2/4
```

### Environment Selection

```bash
# Windows
set ENV=qa && npm test
set ENV=prod && npm test

# Linux/macOS
ENV=qa npm test
ENV=prod npm test
```

| Setting | dev | qa | prod |
|---------|-----|-----|------|
| Timeout | 30s | 30s | 45s |
| Workers | 4 | 4 | 2 |
| Retries | 1 | 2 | 2 |
| Log Level | info | info | warn |

---

## 📊 Reporting

### Allure Report
```bash
npm run allure:report    # Generate + open in browser
```

**Includes:** Step-level breakdown · Screenshots on failure · Videos on retry · Response attachments · Trend graphs

#### Allure Dashboard — Overview
![Allure Report Dashboard](https://raw.githubusercontent.com/ajays0011/Playwright-Automation---FW/master/docs/screenshots/allure-report.png)

#### Allure Dashboard — Suites View
![Allure Suites View](https://raw.githubusercontent.com/ajays0011/Playwright-Automation---FW/master/docs/screenshots/allure-suites.png)

---

### Playwright HTML Report
```bash
npx playwright show-report
```

#### Playwright Report — Test Results
![Playwright HTML Report](https://raw.githubusercontent.com/ajays0011/Playwright-Automation---FW/master/docs/screenshots/playwright-report.png)

---

### Trace Viewer (for debugging failures)
```bash
npx playwright show-trace test-results/<test-folder>/trace.zip
```

---

## 🏗️ Design Principles

| Principle | Implementation |
|-----------|---------------|
| **Separation of Concerns** | Pages, tests, fixtures, utils, types in separate layers |
| **DRY** | Abstract base page; reusable fixtures; shared utilities |
| **SOLID** | Single-responsibility page objects; dependency injection via fixtures |
| **Test Isolation** | Faker.js generates unique data per test; no shared mutable state |
| **Type Safety** | Full TypeScript interfaces for users, products, API contracts |
| **Zero Hardcoding** | All config via `.env`; all selectors via `data-qa` attributes |
| **CI-First** | Headless by default; retries; traces; sharded execution |

---

## 🚀 CI/CD Pipeline

The GitHub Actions workflow runs on every push/PR:

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Shard 1/4  │     │   Shard 2/4  │     │   Shard 3/4  │     │   Shard 4/4  │
│  (parallel)  │     │  (parallel)  │     │  (parallel)  │     │  (parallel)  │
└──────┬───────┘     └──────┬───────┘     └──────┬───────┘     └──────┬───────┘
       │                    │                    │                    │
       └────────────────────┴────────────────────┴────────────────────┘
                                    │
                         ┌──────────▼──────────┐
                         │  Merge Allure Results │
                         │  Generate Report      │
                         │  Upload Artifact      │
                         └───────────────────────┘
```

**Features:**
- ✅ Triggers on `push`, `pull_request`, and manual `workflow_dispatch`
- ✅ Manual suite selection: all / smoke / regression / api / ui
- ✅ 4 parallel shards for ~4x speed
- ✅ Allure report generated and uploaded as artifact
- ✅ Test summary in PR checks

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| [Playwright](https://playwright.dev/) | Browser automation & API testing |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe test code |
| [Allure](https://allurereport.org/) | Rich test reporting |
| [Winston](https://github.com/winstonjs/winston) | Structured logging |
| [Faker.js](https://fakerjs.dev/) | Dynamic test data generation |
| [dotenv](https://github.com/motdotla/dotenv) | Environment configuration |
| [GitHub Actions](https://github.com/features/actions) | CI/CD pipeline |

---

## 🧹 Maintenance

```bash
npm run clean            # Remove all test artifacts
npm run lint             # TypeScript type check
```

---

## 📄 Test Case Reference

- **UI Test Cases:** [automationexercise.com/test_cases](https://www.automationexercise.com/test_cases)
- **API Endpoints:** [automationexercise.com/api_list](https://www.automationexercise.com/api_list)

---

<div align="center">

**Built with ❤️ using Playwright & TypeScript**

</div>
