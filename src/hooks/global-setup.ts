/**
 * Global Setup
 * =============
 * Runs once before all tests. Validates environment,
 * creates required directories, and logs framework info.
 */

import { FullConfig } from '@playwright/test';
import fs from 'fs';
import path from 'path';

async function globalSetup(config: FullConfig): Promise<void> {
  console.log('\n=========================================');
  console.log('🚀 Playwright Automation Framework');
  console.log('=========================================');
  console.log(`Environment: ${process.env.ENV || 'dev'}`);
  console.log(`Base URL: ${config.projects[0]?.use?.baseURL || 'Not set'}`);
  console.log(`Workers: ${config.workers}`);
  console.log(`Retries: ${config.projects[0]?.retries || 0}`);
  console.log(`Node: ${process.version}`);
  console.log('=========================================\n');

  // Create required directories
  const dirs = ['allure-results', 'logs', 'screenshots', 'test-results'];
  for (const dir of dirs) {
    const dirPath = path.resolve(process.cwd(), dir);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
      console.log(`📁 Created directory: ${dir}`);
    }
  }

  // Verify base URL is reachable
  const baseUrl = config.projects[0]?.use?.baseURL;
  if (baseUrl) {
    try {
      const response = await fetch(baseUrl, { method: 'HEAD' });
      console.log(`✅ Base URL reachable: ${baseUrl} (${response.status})`);
    } catch (error) {
      console.warn(`⚠️  Base URL may not be reachable: ${baseUrl}`);
    }
  }

  console.log('\n🏁 Global setup complete. Starting tests...\n');
}

export default globalSetup;
