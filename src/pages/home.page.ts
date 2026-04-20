/**
 * Home Page Object
 * ================
 * Encapsulates interactions specific to the home page,
 * including recommended items, category sidebar, and slider.
 */

import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import logger from '../utils/logger';

export class HomePage extends BasePage {
  // --- Home-specific Locators ---
  private readonly sliderCarousel: Locator;
  private readonly categorySidebar: Locator;
  private readonly recommendedItemsSection: Locator;
  private readonly recommendedItemsHeading: Locator;
  private readonly recommendedAddToCart: Locator;

  constructor(page: Page) {
    super(page);
    this.sliderCarousel = page.locator('#slider-carousel');
    this.categorySidebar = page.locator('.left-sidebar');
    this.recommendedItemsSection = page.locator('.recommended_items');
    this.recommendedItemsHeading = page.locator('.recommended_items h2');
    this.recommendedAddToCart = page.locator(
      '.recommended_items .add-to-cart'
    );
  }

  /** Navigate to home page */
  async goto(): Promise<void> {
    await this.navigate('/');
  }

  /** Verify home page is fully loaded */
  async verifyHomePageVisible(): Promise<void> {
    logger.info('Verifying home page is visible');
    await expect(this.sliderCarousel).toBeVisible();
    await expect(this.categorySidebar).toBeVisible();
  }

  // ========================
  // Recommended Items
  // ========================

  /** Verify recommended items section is visible */
  async verifyRecommendedItemsVisible(): Promise<void> {
    logger.info('Verifying recommended items visible');
    await this.recommendedItemsSection.scrollIntoViewIfNeeded();
    await expect(this.recommendedItemsHeading).toBeVisible();
    await expect(this.recommendedItemsHeading).toContainText('recommended items', { ignoreCase: true });
  }

  /** Add a recommended item to cart by index (0-based) */
  async addRecommendedItemToCart(index: number = 0): Promise<void> {
    logger.info(`Adding recommended item ${index} to cart`);
    // The recommended items carousel shows a few products at a time
    const activeItems = this.page.locator('.recommended_items .item.active');
    const addBtn = activeItems.locator('.add-to-cart').nth(index);
    await addBtn.click();
  }

  /** Click "View Cart" in the success modal after adding to cart */
  async clickViewCartFromModal(): Promise<void> {
    logger.info('Clicking View Cart from modal');
    await this.page.locator('#cartModal .modal-body a[href="/view_cart"]').click();
  }

  /** Click "Continue Shopping" in the modal after adding to cart */
  async clickContinueShoppingFromModal(): Promise<void> {
    logger.info('Clicking Continue Shopping from modal');
    await this.page.locator('#cartModal button.btn-success').click();
  }

  // ========================
  // Category Sidebar (delegated to CategoryPage for detailed ops)
  // ========================

  /** Verify categories are visible on sidebar */
  async verifyCategoriesVisible(): Promise<void> {
    await expect(this.categorySidebar).toBeVisible();
    await expect(this.page.locator('.panel-group.category-products')).toBeVisible();
  }
}
