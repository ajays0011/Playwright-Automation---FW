/**
 * Auth Fixtures
 * ==============
 * Provides a pre-authenticated page fixture.
 * Registers a user via API, logs in via UI, and provides
 * the authenticated page to tests. Cleans up after.
 */

import { test as base, Page } from '@playwright/test';
import { generateUser } from '../utils/test-data-generator';
import { UserRegistration } from '../types/user.types';
import { LoginPage } from '../pages/login.page';
import { HomePage } from '../pages/home.page';
import logger from '../utils/logger';

type AuthFixtures = {
  /** A page that is already logged in with a freshly registered user */
  authenticatedPage: Page;
  /** The user data for the authenticated session */
  testUser: UserRegistration;
};

export const authTest = base.extend<AuthFixtures>({
  testUser: async ({}, use) => {
    const user = generateUser();
    await use(user);
  },

  authenticatedPage: async ({ page, testUser }, use) => {
    logger.info(`Setting up authenticated page for: ${testUser.name}`);

    // Navigate to login page
    const loginPage = new LoginPage(page);
    await loginPage.navigate('/login');

    // Start signup
    await loginPage.startSignup(testUser.name, testUser.email);

    // Complete registration using the signup page
    const { SignupPage } = await import('../pages/signup.page');
    const signupPage = new SignupPage(page);
    await signupPage.completeRegistration(testUser);

    // Verify logged in
    const homePage = new HomePage(page);
    await homePage.verifyLoggedInAs(testUser.name);

    logger.info('Authenticated page ready');
    await use(page);

    // Cleanup: delete the test account
    try {
      logger.info('Cleaning up: deleting test account');
      await homePage.clickDeleteAccount();
      await signupPage.verifyAccountDeleted();
      await signupPage.clickContinue();
    } catch (error) {
      logger.warn(`Cleanup failed (account may already be deleted): ${error}`);
    }
  },
});

export { expect } from '@playwright/test';
