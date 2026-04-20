/**
 * Product Detail Page Object
 * ===========================
 * Handles individual product detail view, quantity setting, and reviews.
 */

import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { ProductDetail, ReviewData } from '../types/product.types';
import logger from '../utils/logger';

export class ProductDetailPage extends BasePage {
  private readonly productName: Locator;
  private readonly productCategory: Locator;
  private readonly productPrice: Locator;
  private readonly productAvailability: Locator;
  private readonly productCondition: Locator;
  private readonly productBrand: Locator;
  private readonly quantityInput: Locator;
  private readonly addToCartButton: Locator;
  private readonly reviewHeading: Locator;
  private readonly reviewName: Locator;
  private readonly reviewEmail: Locator;
  private readonly reviewText: Locator;
  private readonly reviewSubmit: Locator;
  private readonly reviewSuccess: Locator;

  constructor(page: Page) {
    super(page);
    this.productName = page.locator('.product-information h2');
    this.productCategory = page.locator('.product-information p').first();
    this.productPrice = page.locator('.product-information span span');
    this.productAvailability = page.locator('.product-information p:has-text("Availability")');
    this.productCondition = page.locator('.product-information p:has-text("Condition")');
    this.productBrand = page.locator('.product-information p:has-text("Brand")');
    this.quantityInput = page.locator('#quantity');
    this.addToCartButton = page.locator('button.cart');
    this.reviewHeading = page.locator('a[href="#reviews"]').or(page.locator('li.active a:has-text("Write Your Review")'));
    this.reviewName = page.locator('#name');
    this.reviewEmail = page.locator('#email');
    this.reviewText = page.locator('#review');
    this.reviewSubmit = page.locator('#button-review');
    this.reviewSuccess = page.locator('.alert-success.alert span');
  }

  async verifyProductDetailVisible(): Promise<void> {
    logger.info('Verifying product detail page');
    await expect(this.productName).toBeVisible();
    await expect(this.productPrice).toBeVisible();
    await expect(this.productAvailability).toBeVisible();
    await expect(this.productCondition).toBeVisible();
    await expect(this.productBrand).toBeVisible();
  }

  async getProductDetails(): Promise<ProductDetail> {
    return {
      name: await this.productName.innerText(),
      category: await this.productCategory.innerText(),
      price: await this.productPrice.innerText(),
      availability: await this.productAvailability.innerText(),
      condition: await this.productCondition.innerText(),
      brand: await this.productBrand.innerText(),
    };
  }

  async setQuantity(qty: number): Promise<void> {
    logger.info(`Setting quantity to: ${qty}`);
    await this.quantityInput.clear();
    await this.quantityInput.fill(qty.toString());
  }

  async addToCart(): Promise<void> {
    logger.info('Clicking Add to Cart');
    await this.addToCartButton.click();
  }

  async clickViewCartFromModal(): Promise<void> {
    await this.page.locator('#cartModal a[href="/view_cart"]').click();
  }

  async verifyWriteReviewVisible(): Promise<void> {
    await expect(this.page.locator('a:has-text("Write Your Review")')).toBeVisible();
  }

  async writeReview(data: ReviewData): Promise<void> {
    logger.info('Writing product review');
    await this.reviewName.fill(data.name);
    await this.reviewEmail.fill(data.email);
    await this.reviewText.fill(data.review);
    await this.reviewSubmit.click();
  }

  async verifyReviewSuccess(): Promise<void> {
    await expect(this.reviewSuccess).toBeVisible();
    await expect(this.reviewSuccess).toContainText('Thank you for your review.');
  }
}
