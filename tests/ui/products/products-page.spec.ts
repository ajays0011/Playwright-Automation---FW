/**
 * Products Page Tests
 * ====================
 * TC8: Verify All Products and product detail page
 * TC9: Search Product
 * TC19: View & Cart Brand Products
 */

import { test, expect } from '../../../src/fixtures/test-fixtures';
import { allureStep, setSeverity, setFeature } from '../../../src/utils/allure-helper';

test.describe('Products Page @regression', () => {

  test('TC8: Verify All Products and product detail page', async ({
    homePage, productsPage, productDetailPage,
  }) => {
    setSeverity('normal');
    setFeature('Products');

    await allureStep('Navigate to home page', async () => {
      await homePage.goto();
      await homePage.verifyHomePageVisible();
    });

    await allureStep('Click Products button', async () => {
      await homePage.clickProducts();
    });

    await allureStep('Verify All Products page', async () => {
      await productsPage.verifyAllProductsPage();
      await productsPage.verifyProductsListVisible();
    });

    await allureStep('Click View Product of first product', async () => {
      await productsPage.viewProduct(0);
    });

    await allureStep('Verify product detail page', async () => {
      await productDetailPage.verifyProductDetailVisible();
      const details = await productDetailPage.getProductDetails();
      expect(details.name).toBeTruthy();
      expect(details.price).toBeTruthy();
    });
  });

  test('TC9: Search Product', async ({ homePage, productsPage }) => {
    setSeverity('normal');
    setFeature('Products');

    const searchTerm = 'top';

    await allureStep('Navigate to home page', async () => {
      await homePage.goto();
      await homePage.verifyHomePageVisible();
    });

    await allureStep('Click Products button', async () => {
      await homePage.clickProducts();
      await productsPage.verifyAllProductsPage();
    });

    await allureStep('Search for product', async () => {
      await productsPage.searchProduct(searchTerm);
    });

    await allureStep('Verify search results', async () => {
      await productsPage.verifySearchResults(searchTerm);
    });
  });

  test('TC19: View & Cart Brand Products', async ({ homePage, productsPage }) => {
    setSeverity('normal');
    setFeature('Products');

    await allureStep('Navigate to Products page', async () => {
      await homePage.goto();
      await homePage.clickProducts();
    });

    await allureStep('Verify brands are visible', async () => {
      await productsPage.verifyBrandsVisible();
    });

    await allureStep('Click on a brand', async () => {
      await productsPage.clickBrand('Polo');
    });

    await allureStep('Verify brand page and products', async () => {
      await productsPage.verifyBrandPage('Polo');
    });

    await allureStep('Click on another brand', async () => {
      await productsPage.clickBrand('H&M');
    });

    await allureStep('Verify second brand page', async () => {
      await productsPage.verifyBrandPage('H&M');
    });
  });
});
