/**
 * API Test Fixtures
 * ==================
 * Provides pre-configured APIRequestContext for API testing.
 *
 * Design Note: We intentionally do NOT set baseURL on the context because
 * automationexercise.com's Django backend rejects requests with an Origin
 * header (CSRF). Playwright auto-sets Origin when baseURL is configured.
 * Instead, the ApiHelper prepends the base URL to relative paths.
 */

import { test as base, APIRequestContext } from '@playwright/test';
import { ApiHelper } from '../utils/api-helper';

/** Type definition for API fixtures */
type ApiFixtures = {
  apiHelper: ApiHelper;
  apiContext: APIRequestContext;
};

export const apiTest = base.extend<ApiFixtures>({
  apiContext: async ({ playwright }, use) => {
    const context = await playwright.request.newContext({
      // No baseURL — avoids Origin header that triggers CSRF
      extraHTTPHeaders: {
        'User-Agent': 'PlaywrightAPITest/1.0',
      },
    });
    await use(context);
    await context.dispose();
  },

  apiHelper: async ({ apiContext }, use) => {
    const helper = new ApiHelper(apiContext, 'https://www.automationexercise.com/api');
    await use(helper);
  },
});

export { expect } from '@playwright/test';
