/**
 * Product Review Test
 * ====================
 * TC21: Add review on product
 */

import { test, expect } from '../../../src/fixtures/test-fixtures';
import { generateReviewData } from '../../../src/utils/test-data-generator';
import { allureStep, setSeverity, setFeature } from '../../../src/utils/allure-helper';

test.describe('Product Review @regression', () => {

  test('TC21: Add review on product', async ({
    homePage, productsPage, productDetailPage,
  }) => {
    setSeverity('normal');
    setFeature('Products');

    const reviewData = generateReviewData();

    await allureStep('Navigate to Products page', async () => {
      await homePage.goto();
      await homePage.clickProducts();
      await productsPage.verifyAllProductsPage();
    });

    await allureStep('Click View Product', async () => {
      await productsPage.viewProduct(0);
    });

    await allureStep('Verify Write Your Review is visible', async () => {
      await productDetailPage.verifyWriteReviewVisible();
    });

    await allureStep('Enter review details and submit', async () => {
      await productDetailPage.writeReview(reviewData);
    });

    await allureStep('Verify review success', async () => {
      await productDetailPage.verifyReviewSuccess();
    });
  });
});
