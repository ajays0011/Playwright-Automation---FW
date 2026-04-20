/**
 * Test Cases Page Test
 * =====================
 * TC7: Verify Test Cases Page
 */

import { test, expect } from '../../../src/fixtures/test-fixtures';
import { allureStep, setSeverity, setFeature } from '../../../src/utils/allure-helper';

test.describe('Test Cases Page @regression', () => {

  test('TC7: Verify Test Cases Page', async ({ homePage, page }) => {
    setSeverity('minor');
    setFeature('Navigation');

    await allureStep('Navigate to home page', async () => {
      await homePage.goto();
      await homePage.verifyHomePageVisible();
    });

    await allureStep('Click Test Cases button', async () => {
      await homePage.clickTestCases();
    });

    await allureStep('Verify test cases page', async () => {
      await expect(page).toHaveURL(/test_cases/);
      await expect(page.locator('h2.title b')).toContainText('Test Cases');
    });
  });
});
