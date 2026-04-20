/**
 * Register User Tests
 * ====================
 * TC1: Register User (full flow)
 * TC5: Register User with existing email
 */

import { test, expect } from '../../../src/fixtures/test-fixtures';
import { generateUser } from '../../../src/utils/test-data-generator';
import { allureStep, setSeverity, setFeature } from '../../../src/utils/allure-helper';

test.describe('User Registration @regression', () => {

  test('TC1: Register User @smoke', async ({ homePage, loginPage, signupPage }) => {
    setSeverity('critical');
    setFeature('Registration');

    const user = generateUser();

    await allureStep('Navigate to home page', async () => {
      await homePage.goto();
      await homePage.verifyHomePageVisible();
    });

    await allureStep('Navigate to Signup/Login page', async () => {
      await homePage.clickSignupLogin();
      await loginPage.verifySignupFormVisible();
    });

    await allureStep('Enter name and email for signup', async () => {
      await loginPage.startSignup(user.name, user.email);
    });

    await allureStep('Fill registration form and create account', async () => {
      await signupPage.verifyAccountInfoVisible();
      await signupPage.fillRegistrationForm(user);
      await signupPage.clickCreateAccount();
    });

    await allureStep('Verify account created', async () => {
      await signupPage.verifyAccountCreated();
      await signupPage.clickContinue();
    });

    await allureStep('Verify logged in as user', async () => {
      await homePage.verifyLoggedInAs(user.name);
    });

    await allureStep('Delete account and verify', async () => {
      await homePage.clickDeleteAccount();
      await signupPage.verifyAccountDeleted();
      await signupPage.clickContinue();
    });
  });

  test('TC5: Register User with existing email @smoke', async ({ homePage, loginPage }) => {
    setSeverity('critical');
    setFeature('Registration');

    // First register a user to ensure the email exists
    const user = generateUser();

    await allureStep('Register a user first', async () => {
      await homePage.goto();
      await homePage.clickSignupLogin();
      await loginPage.startSignup(user.name, user.email);

      // Complete quick registration
      const { SignupPage } = await import('../../../src/pages/signup.page');
      const signupPage = new SignupPage(homePage['page']);
      await signupPage.completeRegistration(user);
    });

    await allureStep('Logout', async () => {
      await homePage.clickLogout();
    });

    await allureStep('Try to register with same email', async () => {
      await loginPage.verifySignupFormVisible();
      await loginPage.startSignup('Another User', user.email);
    });

    await allureStep('Verify error message', async () => {
      await loginPage.verifySignupError();
    });

    // Cleanup: login and delete the account
    await allureStep('Cleanup: delete the test account', async () => {
      await loginPage.login(user.email, user.password);
      await homePage.clickDeleteAccount();
    });
  });
});
