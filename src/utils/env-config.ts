/**
 * Environment Configuration Loader
 * ==================================
 * Centralized config management using dotenv.
 * Loads the appropriate .env file based on ENV variable
 * and provides typed access to all configuration values.
 */

import dotenv from 'dotenv';
import path from 'path';

// Determine which env file to load
const ENV = process.env.ENV || 'dev';
const envFile = ENV === 'dev' ? '.env' : `.env.${ENV}`;
dotenv.config({ path: path.resolve(process.cwd(), envFile) });

/**
 * Typed environment configuration interface
 */
export interface EnvironmentConfig {
  /** Current environment name */
  env: string;
  /** Application base URL */
  baseUrl: string;
  /** API base URL */
  apiBaseUrl: string;
  /** Default action timeout in ms */
  defaultTimeout: number;
  /** Navigation timeout in ms */
  navigationTimeout: number;
  /** Number of parallel workers */
  workers: number;
  /** Number of retries on failure */
  retries: number;
  /** Whether to run headless */
  headless: boolean;
  /** Log level for Winston */
  logLevel: string;
  /** Test user credentials */
  testUser: {
    email: string;
    password: string;
    name: string;
  };
}

/**
 * Parsed and validated environment configuration.
 * All values have sensible defaults if not specified in .env
 */
export const envConfig: EnvironmentConfig = {
  env: ENV,
  baseUrl: process.env.BASE_URL || 'https://www.automationexercise.com',
  apiBaseUrl: process.env.API_BASE_URL || 'https://www.automationexercise.com/api',
  defaultTimeout: parseInt(process.env.DEFAULT_TIMEOUT || '30000', 10),
  navigationTimeout: parseInt(process.env.NAVIGATION_TIMEOUT || '60000', 10),
  workers: parseInt(process.env.WORKERS || '4', 10),
  retries: parseInt(process.env.RETRIES || '1', 10),
  headless: process.env.HEADLESS !== 'false',
  logLevel: process.env.LOG_LEVEL || 'info',
  testUser: {
    email: process.env.TEST_USER_EMAIL || 'testuser_fw@mailinator.com',
    password: process.env.TEST_USER_PASSWORD || 'Test@12345',
    name: process.env.TEST_USER_NAME || 'TestUser',
  },
};

export default envConfig;
