/**
 * Subscription Tests
 * ===================
 * TC10: Verify Subscription in home page
 * TC11: Verify Subscription in Cart page
 */

import { test, expect } from '../../../src/fixtures/test-fixtures';
import { generateEmail } from '../../../src/utils/test-data-generator';
import { allureStep, setSeverity, setFeature } from '../../../src/utils/allure-helper';

test.describe('Subscription @regression', () => {

  test('TC10: Verify Subscription in home page', async ({ homePage }) => {
    setSeverity('minor');
    setFeature('Subscription');

    await allureStep('Navigate to home page', async () => {
      await homePage.goto();
      await homePage.verifyHomePageVisible();
    });

    await allureStep('Scroll to footer', async () => {
      await homePage.scrollToFooter();
      await homePage.verifySubscriptionVisible();
    });

    await allureStep('Subscribe with email', async () => {
      await homePage.subscribeWithEmail(generateEmail());
    });

    await allureStep('Verify subscription success', async () => {
      await homePage.verifySubscriptionSuccess();
    });
  });

  test('TC11: Verify Subscription in Cart page', async ({ homePage, cartPage }) => {
    setSeverity('minor');
    setFeature('Subscription');

    await allureStep('Navigate to home page', async () => {
      await homePage.goto();
      await homePage.verifyHomePageVisible();
    });

    await allureStep('Click Cart button', async () => {
      await homePage.clickCart();
    });

    await allureStep('Scroll to footer and verify subscription', async () => {
      await cartPage.scrollToFooter();
      await cartPage.verifySubscriptionVisible();
    });

    await allureStep('Subscribe with email', async () => {
      await cartPage.subscribeWithEmail(generateEmail());
    });

    await allureStep('Verify success', async () => {
      await cartPage.verifySubscriptionSuccess();
    });
  });
});
