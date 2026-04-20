/**
 * Search Products and Verify Cart After Login
 * =============================================
 * TC20: Search Products and Verify Cart After Login
 */

import { test, expect } from '../../../src/fixtures/test-fixtures';
import { generateUser } from '../../../src/utils/test-data-generator';
import { allureStep, setSeverity, setFeature } from '../../../src/utils/allure-helper';

test.describe('Search Cart Login @regression', () => {

  test('TC20: Search Products and Verify Cart After Login', async ({
    homePage, productsPage, cartPage, loginPage, signupPage,
  }) => {
    setSeverity('normal');
    setFeature('Cart');

    const user = generateUser();
    const searchTerm = 'top';

    // First create an account
    await allureStep('Create test account', async () => {
      await homePage.goto();
      await homePage.clickSignupLogin();
      await loginPage.startSignup(user.name, user.email);
      await signupPage.completeRegistration(user);
      await homePage.clickLogout();
    });

    await allureStep('Navigate to Products', async () => {
      await homePage.goto();
      await homePage.clickProducts();
      await productsPage.verifyAllProductsPage();
    });

    await allureStep('Search for product', async () => {
      await productsPage.searchProduct(searchTerm);
      await productsPage.verifySearchResults(searchTerm);
    });

    await allureStep('Add search results to cart', async () => {
      await productsPage.addAllSearchResultsToCart();
    });

    await allureStep('View cart and verify products', async () => {
      await productsPage.clickViewCartFromModal();
      await cartPage.verifyCartPageDisplayed();
      const countBefore = await cartPage.getCartItemCount();
      expect(countBefore).toBeGreaterThan(0);
    });

    await allureStep('Login with credentials', async () => {
      await homePage.clickSignupLogin();
      await loginPage.login(user.email, user.password);
    });

    await allureStep('Go to cart and verify products still present', async () => {
      await homePage.clickCart();
      await cartPage.verifyCartPageDisplayed();
      const countAfter = await cartPage.getCartItemCount();
      expect(countAfter).toBeGreaterThan(0);
    });

    // Cleanup
    await allureStep('Cleanup', async () => {
      await homePage.clickDeleteAccount();
      await signupPage.verifyAccountDeleted();
      await signupPage.clickContinue();
    });
  });
});
