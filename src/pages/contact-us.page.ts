/**
 * Contact Us Page Object
 * =======================
 * Handles the Contact Us form submission and verification.
 */

import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { ContactFormData } from '../types/product.types';
import logger from '../utils/logger';

export class ContactUsPage extends BasePage {
  private readonly getInTouchHeading: Locator;
  private readonly nameInput: Locator;
  private readonly emailInput: Locator;
  private readonly subjectInput: Locator;
  private readonly messageInput: Locator;
  private readonly fileUpload: Locator;
  private readonly submitButton: Locator;
  private readonly successMessage: Locator;
  private readonly homeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.getInTouchHeading = page.locator('h2.title:has-text("Get In Touch")');
    this.nameInput = page.locator('input[data-qa="name"]');
    this.emailInput = page.locator('input[data-qa="email"]');
    this.subjectInput = page.locator('input[data-qa="subject"]');
    this.messageInput = page.locator('textarea[data-qa="message"]');
    this.fileUpload = page.locator('input[name="upload_file"]');
    this.submitButton = page.locator('input[data-qa="submit-button"]');
    this.successMessage = page.locator('.contact-form .alert-success');
    this.homeButton = page.locator('.btn.btn-success').first();
  }

  async goto(): Promise<void> {
    await this.navigate('/contact_us');
  }

  async verifyGetInTouchVisible(): Promise<void> {
    logger.info('Verifying Get In Touch heading');
    await expect(this.getInTouchHeading).toBeVisible();
  }

  async fillContactForm(data: ContactFormData): Promise<void> {
    logger.info('Filling contact form');
    await this.nameInput.fill(data.name);
    await this.emailInput.fill(data.email);
    await this.subjectInput.fill(data.subject);
    await this.messageInput.fill(data.message);
  }

  async uploadFile(filePath: string): Promise<void> {
    logger.info(`Uploading file: ${filePath}`);
    await this.fileUpload.setInputFiles(filePath);
  }

  async submitForm(): Promise<void> {
    logger.info('Submitting contact form');
    // Handle the confirmation dialog before clicking submit
    this.page.on('dialog', async (dialog) => {
      await dialog.accept();
    });
    await this.submitButton.click();
  }

  async verifySuccessMessage(): Promise<void> {
    await expect(this.successMessage).toBeVisible();
    await expect(this.successMessage).toContainText(
      'Success! Your details have been submitted successfully.'
    );
  }

  async clickHomeButton(): Promise<void> {
    logger.info('Clicking Home button');
    await this.homeButton.click();
  }
}
