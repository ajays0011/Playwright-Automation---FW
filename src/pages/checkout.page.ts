/**
 * Checkout Page Object
 * =====================
 * Handles address verification, order review, and comment entry.
 */

import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import logger from '../utils/logger';

export class CheckoutPage extends BasePage {
  private readonly deliveryAddressBlock: Locator;
  private readonly billingAddressBlock: Locator;
  private readonly orderReviewSection: Locator;
  private readonly commentTextarea: Locator;
  private readonly placeOrderButton: Locator;

  constructor(page: Page) {
    super(page);
    this.deliveryAddressBlock = page.locator('#address_delivery');
    this.billingAddressBlock = page.locator('#address_invoice');
    this.orderReviewSection = page.locator('#cart_info');
    this.commentTextarea = page.locator('textarea.form-control');
    this.placeOrderButton = page.locator('a.btn.btn-default.check_out');
  }

  async verifyCheckoutPage(): Promise<void> {
    logger.info('Verifying checkout page');
    await expect(this.deliveryAddressBlock).toBeVisible();
    await expect(this.orderReviewSection).toBeVisible();
  }

  async getDeliveryAddressLines(): Promise<string[]> {
    const lines = this.deliveryAddressBlock.locator('li');
    const count = await lines.count();
    const result: string[] = [];
    for (let i = 0; i < count; i++) {
      result.push(await lines.nth(i).innerText());
    }
    return result;
  }

  async getBillingAddressLines(): Promise<string[]> {
    const lines = this.billingAddressBlock.locator('li');
    const count = await lines.count();
    const result: string[] = [];
    for (let i = 0; i < count; i++) {
      result.push(await lines.nth(i).innerText());
    }
    return result;
  }

  async verifyDeliveryAddressContains(text: string): Promise<void> {
    await expect(this.deliveryAddressBlock).toContainText(text);
  }

  async verifyBillingAddressContains(text: string): Promise<void> {
    await expect(this.billingAddressBlock).toContainText(text);
  }

  async enterComment(comment: string): Promise<void> {
    logger.info('Entering order comment');
    await this.commentTextarea.fill(comment);
  }

  async clickPlaceOrder(): Promise<void> {
    logger.info('Clicking Place Order');
    await this.placeOrderButton.click();
  }
}
