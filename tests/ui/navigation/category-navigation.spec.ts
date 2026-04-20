/**
 * Category Navigation Tests
 * ==========================
 * TC18: View Category Products
 */

import { test, expect } from '../../../src/fixtures/test-fixtures';
import { allureStep, setSeverity, setFeature } from '../../../src/utils/allure-helper';

test.describe('Category Navigation @regression', () => {

  test('TC18: View Category Products', async ({ homePage, categoryPage }) => {
    setSeverity('normal');
    setFeature('Navigation');

    await allureStep('Navigate to home page', async () => {
      await homePage.goto();
    });

    await allureStep('Verify categories visible', async () => {
      await categoryPage.verifyCategoriesVisible();
    });

    await allureStep('Click Women > Dress category', async () => {
      await categoryPage.clickSubCategory('Women', 'Dress');
    });

    await allureStep('Verify Women Dress category page', async () => {
      await categoryPage.verifyCategoryPage('Women - Dress Products');
      await categoryPage.verifyProductsDisplayed();
    });

    await allureStep('Click Men > Tshirts sub-category', async () => {
      await categoryPage.clickSubCategory('Men', 'Tshirts');
    });

    await allureStep('Verify Men Tshirts category page', async () => {
      await categoryPage.verifyCategoryPage('Men - Tshirts Products');
      await categoryPage.verifyProductsDisplayed();
    });
  });
});
