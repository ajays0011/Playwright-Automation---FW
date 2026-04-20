/**
 * Global Teardown
 * ================
 * Runs once after all tests complete.
 * Logs summary and performs any cleanup.
 */

import { FullConfig } from '@playwright/test';

async function globalTeardown(config: FullConfig): Promise<void> {
  console.log('\n=========================================');
  console.log('🏁 All tests completed');
  console.log('=========================================');
  console.log('📊 Generate Allure report: npm run allure:report');
  console.log('📄 HTML report: npx playwright show-report');
  console.log('=========================================\n');
}

export default globalTeardown;
