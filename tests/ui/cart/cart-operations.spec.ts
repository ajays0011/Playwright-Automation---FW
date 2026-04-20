/**
 * Cart Operations Tests
 * ======================
 * TC12: Add Products in Cart
 * TC13: Verify Product quantity in Cart
 * TC17: Remove Products From Cart
 * TC22: Add to cart from Recommended items
 */

import { test, expect } from '../../../src/fixtures/test-fixtures';
import { allureStep, setSeverity, setFeature } from '../../../src/utils/allure-helper';

test.describe('Cart Operations @regression', () => {

  test('TC12: Add Products in Cart', async ({ homePage, productsPage, cartPage }) => {
    setSeverity('critical');
    setFeature('Cart');

    await allureStep('Navigate to home page', async () => {
      await homePage.goto();
      await homePage.verifyHomePageVisible();
    });

    await allureStep('Go to Products page', async () => {
      await homePage.clickProducts();
    });

    await allureStep('Add first product to cart', async () => {
      await productsPage.hoverAndAddToCart(0);
      await productsPage.clickContinueShopping();
    });

    await allureStep('Add second product to cart', async () => {
      await productsPage.hoverAndAddToCart(1);
      await productsPage.clickViewCartFromModal();
    });

    await allureStep('Verify both products in cart', async () => {
      await cartPage.verifyCartPageDisplayed();
      await cartPage.verifyNumberOfProducts(2);
    });
  });

  test('TC13: Verify Product quantity in Cart', async ({
    homePage, productsPage, productDetailPage, cartPage,
  }) => {
    setSeverity('normal');
    setFeature('Cart');

    await allureStep('Navigate to home page', async () => {
      await homePage.goto();
      await homePage.verifyHomePageVisible();
    });

    await allureStep('View first product detail', async () => {
      await productsPage.viewProduct(0);
    });

    await allureStep('Set quantity to 4 and add to cart', async () => {
      await productDetailPage.verifyProductDetailVisible();
      await productDetailPage.setQuantity(4);
      await productDetailPage.addToCart();
    });

    await allureStep('Go to cart', async () => {
      await productDetailPage.clickViewCartFromModal();
    });

    await allureStep('Verify quantity is 4', async () => {
      await cartPage.verifyCartPageDisplayed();
      await cartPage.verifyProductQuantity(0, '4');
    });
  });

  test('TC17: Remove Products From Cart', async ({ homePage, productsPage, cartPage }) => {
    setSeverity('normal');
    setFeature('Cart');

    await allureStep('Navigate and add product to cart', async () => {
      await homePage.goto();
      await homePage.clickProducts();
      await productsPage.hoverAndAddToCart(0);
      await productsPage.clickViewCartFromModal();
    });

    await allureStep('Verify cart page displayed', async () => {
      await cartPage.verifyCartPageDisplayed();
    });

    await allureStep('Remove product from cart', async () => {
      await cartPage.removeProduct(0);
    });

    await allureStep('Verify cart is empty', async () => {
      await cartPage.verifyCartEmpty();
    });
  });

  test('TC22: Add to cart from Recommended items', async ({ homePage, cartPage }) => {
    setSeverity('minor');
    setFeature('Cart');

    await allureStep('Navigate to home page', async () => {
      await homePage.goto();
    });

    await allureStep('Scroll to bottom and verify recommended items', async () => {
      await homePage.scrollToBottom();
      await homePage.verifyRecommendedItemsVisible();
    });

    await allureStep('Add recommended product to cart', async () => {
      await homePage.addRecommendedItemToCart(0);
    });

    await allureStep('View cart and verify product', async () => {
      await homePage.clickViewCartFromModal();
      await cartPage.verifyCartPageDisplayed();
      const count = await cartPage.getCartItemCount();
      expect(count).toBeGreaterThanOrEqual(1);
    });
  });
});
