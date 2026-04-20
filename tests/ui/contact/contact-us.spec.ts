/**
 * Contact Us Test
 * ================
 * TC6: Contact Us Form
 */

import { test, expect } from '../../../src/fixtures/test-fixtures';
import { generateContactFormData } from '../../../src/utils/test-data-generator';
import { allureStep, setSeverity, setFeature } from '../../../src/utils/allure-helper';
import path from 'path';
import fs from 'fs';

test.describe('Contact Us @regression', () => {

  test('TC6: Contact Us Form', async ({ homePage, contactUsPage }) => {
    setSeverity('normal');
    setFeature('Contact');

    const formData = generateContactFormData();

    // Create a temp file for upload
    const tempFilePath = path.resolve(process.cwd(), 'test-results', 'test-upload.txt');
    fs.mkdirSync(path.dirname(tempFilePath), { recursive: true });
    fs.writeFileSync(tempFilePath, 'This is a test file for upload.');

    await allureStep('Navigate to home page', async () => {
      await homePage.goto();
      await homePage.verifyHomePageVisible();
    });

    await allureStep('Click Contact Us', async () => {
      await homePage.clickContactUs();
    });

    await allureStep('Verify Get In Touch heading', async () => {
      await contactUsPage.verifyGetInTouchVisible();
    });

    await allureStep('Fill contact form', async () => {
      await contactUsPage.fillContactForm(formData);
    });

    await allureStep('Upload file', async () => {
      await contactUsPage.uploadFile(tempFilePath);
    });

    await allureStep('Submit form', async () => {
      await contactUsPage.submitForm();
    });

    await allureStep('Verify success message', async () => {
      await contactUsPage.verifySuccessMessage();
    });

    await allureStep('Click Home and verify', async () => {
      await contactUsPage.clickHomeButton();
      await homePage.verifyHomePageVisible();
    });
  });
});
