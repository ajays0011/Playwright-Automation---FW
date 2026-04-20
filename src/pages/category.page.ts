/**
 * Category Page Object
 * =====================
 * Handles category sidebar navigation and category page verification.
 */

import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import logger from '../utils/logger';

export class CategoryPage extends BasePage {
  private readonly categorySidebar: Locator;
  private readonly categoryTitle: Locator;

  constructor(page: Page) {
    super(page);
    this.categorySidebar = page.locator('.left-sidebar');
    this.categoryTitle = page.locator('h2.title.text-center');
  }

  async verifyCategoriesVisible(): Promise<void> {
    logger.info('Verifying categories visible on sidebar');
    await expect(this.categorySidebar).toBeVisible();
    await expect(this.page.locator('.panel-group.category-products')).toBeVisible();
  }

  /** Click a top-level category to expand it (e.g., "Women", "Men") */
  async expandCategory(categoryName: string): Promise<void> {
    logger.info(`Expanding category: ${categoryName}`);
    await this.page.locator(`.panel-title a:has-text("${categoryName}")`).click();
    await this.page.waitForTimeout(500);
  }

  /** Click a sub-category link (e.g., "Dress", "Tops", "Jeans") */
  async clickSubCategory(parentCategory: string, subCategory: string): Promise<void> {
    logger.info(`Clicking sub-category: ${parentCategory} > ${subCategory}`);
    // Expand parent first
    await this.expandCategory(parentCategory);
    // Click the sub-category
    const subCatLink = this.page.locator(
      `.panel-body a:has-text("${subCategory}")`
    ).first();
    await subCatLink.click();
  }

  /** Verify the category page heading matches expected text */
  async verifyCategoryPage(expectedText: string): Promise<void> {
    logger.info(`Verifying category page: ${expectedText}`);
    await expect(this.categoryTitle).toContainText(expectedText, { ignoreCase: true });
  }

  /** Verify products are displayed on the category page */
  async verifyProductsDisplayed(): Promise<void> {
    const products = this.page.locator('.features_items .col-sm-4');
    const count = await products.count();
    expect(count).toBeGreaterThan(0);
  }
}
