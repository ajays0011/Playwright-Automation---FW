/**
 * Login User Tests
 * =================
 * TC2: Login with correct credentials
 * TC3: Login with incorrect credentials
 * TC4: Logout User
 */

import { test, expect } from '../../../src/fixtures/test-fixtures';
import { generateUser } from '../../../src/utils/test-data-generator';
import { allureStep, setSeverity, setFeature } from '../../../src/utils/allure-helper';

test.describe('User Login @regression', () => {

  test('TC2: Login User with correct email and password @smoke', async ({
    homePage, loginPage, signupPage,
  }) => {
    setSeverity('critical');
    setFeature('Login');

    // First create an account
    const user = generateUser();

    await allureStep('Create a test account', async () => {
      await homePage.goto();
      await homePage.clickSignupLogin();
      await loginPage.startSignup(user.name, user.email);
      await signupPage.completeRegistration(user);
      await homePage.verifyLoggedInAs(user.name);
    });

    await allureStep('Logout', async () => {
      await homePage.clickLogout();
    });

    await allureStep('Navigate to login page', async () => {
      await homePage.goto();
      await homePage.clickSignupLogin();
      await loginPage.verifyLoginFormVisible();
    });

    await allureStep('Login with correct credentials', async () => {
      await loginPage.login(user.email, user.password);
    });

    await allureStep('Verify logged in', async () => {
      await homePage.verifyLoggedInAs(user.name);
    });

    await allureStep('Delete account', async () => {
      await homePage.clickDeleteAccount();
      await signupPage.verifyAccountDeleted();
    });
  });

  test('TC3: Login User with incorrect email and password @smoke', async ({
    homePage, loginPage,
  }) => {
    setSeverity('critical');
    setFeature('Login');

    await allureStep('Navigate to home page', async () => {
      await homePage.goto();
      await homePage.verifyHomePageVisible();
    });

    await allureStep('Navigate to login page', async () => {
      await homePage.clickSignupLogin();
      await loginPage.verifyLoginFormVisible();
    });

    await allureStep('Login with incorrect credentials', async () => {
      await loginPage.login('invalid_nonexist@test.com', 'WrongPassword!');
    });

    await allureStep('Verify error message', async () => {
      await loginPage.verifyLoginError();
    });
  });

  test('TC4: Logout User @regression', async ({
    homePage, loginPage, signupPage,
  }) => {
    setSeverity('normal');
    setFeature('Login');

    const user = generateUser();

    await allureStep('Create account and login', async () => {
      await homePage.goto();
      await homePage.clickSignupLogin();
      await loginPage.startSignup(user.name, user.email);
      await signupPage.completeRegistration(user);
      await homePage.verifyLoggedInAs(user.name);
    });

    await allureStep('Click logout', async () => {
      await homePage.clickLogout();
    });

    await allureStep('Verify navigated to login page', async () => {
      await loginPage.verifyLoginPageVisible();
    });

    // Cleanup
    await allureStep('Cleanup: delete account', async () => {
      await loginPage.login(user.email, user.password);
      await homePage.clickDeleteAccount();
    });
  });
});
