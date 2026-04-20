/**
 * Payment Page Object
 * ====================
 * Handles payment form, order confirmation, and invoice download.
 */

import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { PaymentInfo } from '../types/product.types';
import logger from '../utils/logger';

export class PaymentPage extends BasePage {
  private readonly nameOnCard: Locator;
  private readonly cardNumber: Locator;
  private readonly cvc: Locator;
  private readonly expiryMonth: Locator;
  private readonly expiryYear: Locator;
  private readonly payButton: Locator;
  private readonly successMessage: Locator;
  private readonly downloadInvoice: Locator;
  private readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.nameOnCard = page.locator('input[data-qa="name-on-card"]');
    this.cardNumber = page.locator('input[data-qa="card-number"]');
    this.cvc = page.locator('input[data-qa="cvc"]');
    this.expiryMonth = page.locator('input[data-qa="expiry-month"]');
    this.expiryYear = page.locator('input[data-qa="expiry-year"]');
    this.payButton = page.locator('button[data-qa="pay-button"]');
    this.successMessage = page.locator('#success_message .alert-success.alert');
    this.downloadInvoice = page.locator('.btn.btn-default.check_out');
    this.continueButton = page.locator('a[data-qa="continue-button"]');
  }

  async fillPaymentDetails(info: PaymentInfo): Promise<void> {
    logger.info('Filling payment details');
    await this.nameOnCard.fill(info.nameOnCard);
    await this.cardNumber.fill(info.cardNumber);
    await this.cvc.fill(info.cvc);
    await this.expiryMonth.fill(info.expiryMonth);
    await this.expiryYear.fill(info.expiryYear);
  }

  async clickPayAndConfirm(): Promise<void> {
    logger.info('Clicking Pay and Confirm Order');
    await this.payButton.click();
  }

  async verifyOrderSuccess(): Promise<void> {
    logger.info('Verifying order placed successfully');
    // The page might navigate to a confirmation page
    await expect(this.page.locator('p').filter({ hasText: /congratulations|order.*placed|successfully/i }).first())
      .toBeVisible({ timeout: 15000 });
  }

  async clickDownloadInvoice(): Promise<void> {
    logger.info('Clicking Download Invoice');
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.downloadInvoice.click(),
    ]);
    // Save to temp
    const path = await download.path();
    logger.info(`Invoice downloaded to: ${path}`);
  }

  async clickContinue(): Promise<void> {
    logger.info('Clicking Continue after payment');
    await this.continueButton.click();
  }
}
