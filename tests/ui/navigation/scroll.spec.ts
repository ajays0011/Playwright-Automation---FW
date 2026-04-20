/**
 * Scroll Tests
 * ==============
 * TC25: Verify Scroll Up using 'Arrow' button
 * TC26: Verify Scroll Up without 'Arrow' button
 */

import { test, expect } from '../../../src/fixtures/test-fixtures';
import { allureStep, setSeverity, setFeature } from '../../../src/utils/allure-helper';

test.describe('Scroll Functionality @regression', () => {

  test('TC25: Verify Scroll Up using Arrow button', async ({ homePage }) => {
    setSeverity('minor');
    setFeature('Navigation');

    await allureStep('Navigate to home page', async () => {
      await homePage.goto();
      await homePage.verifyHomePageVisible();
    });

    await allureStep('Scroll to bottom', async () => {
      await homePage.scrollToBottom();
      await homePage.verifySubscriptionVisible();
    });

    await allureStep('Click scroll up arrow', async () => {
      await homePage.clickScrollUpArrow();
    });

    await allureStep('Verify scrolled to top', async () => {
      await homePage.verifyScrolledToTop();
    });
  });

  test('TC26: Verify Scroll Up without Arrow button', async ({ homePage }) => {
    setSeverity('minor');
    setFeature('Navigation');

    await allureStep('Navigate to home page', async () => {
      await homePage.goto();
      await homePage.verifyHomePageVisible();
    });

    await allureStep('Scroll to bottom', async () => {
      await homePage.scrollToBottom();
      await homePage.verifySubscriptionVisible();
    });

    await allureStep('Scroll to top programmatically', async () => {
      await homePage.scrollToTop();
    });

    await allureStep('Verify scrolled to top', async () => {
      await homePage.verifyScrolledToTop();
    });
  });
});
