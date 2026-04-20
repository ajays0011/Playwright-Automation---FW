/**
 * Products Page Object
 * =====================
 * Handles the All Products listing page, search, brand filtering,
 * and adding products to cart via hover overlay.
 */

import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import logger from '../utils/logger';

export class ProductsPage extends BasePage {
  private readonly allProductsHeading: Locator;
  private readonly searchInput: Locator;
  private readonly searchButton: Locator;
  private readonly searchedProductsHeading: Locator;
  private readonly productsList: Locator;
  private readonly brandsSidebar: Locator;

  constructor(page: Page) {
    super(page);
    this.allProductsHeading = page.locator('h2.title.text-center').first();
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.searchedProductsHeading = page.locator('h2.title.text-center');
    this.productsList = page.locator('.features_items');
    this.brandsSidebar = page.locator('.brands_products');
  }

  async goto(): Promise<void> {
    await this.navigate('/products');
  }

  async verifyAllProductsPage(): Promise<void> {
    logger.info('Verifying All Products page');
    await expect(this.allProductsHeading).toBeVisible();
    await expect(this.allProductsHeading).toContainText('All Products');
    await expect(this.productsList).toBeVisible();
  }

  async verifyProductsListVisible(): Promise<void> {
    const products = this.page.locator('.features_items .col-sm-4');
    await expect(products.first()).toBeVisible();
    const count = await products.count();
    expect(count).toBeGreaterThan(0);
  }

  async searchProduct(name: string): Promise<void> {
    logger.info(`Searching for product: ${name}`);
    await this.searchInput.fill(name);
    await this.searchButton.click();
  }

  async verifySearchResults(searchTerm: string): Promise<void> {
    logger.info(`Verifying search results for: ${searchTerm}`);
    await expect(this.searchedProductsHeading).toContainText('Searched Products');
    const products = this.page.locator('.features_items .col-sm-4');
    const count = await products.count();
    expect(count).toBeGreaterThan(0);
  }

  async viewProduct(index: number = 0): Promise<void> {
    logger.info(`Viewing product at index: ${index}`);
    const viewProductLink = this.page.locator(`a[href="/product_details/${index + 1}"]`).first();
    await viewProductLink.click();
  }

  async hoverAndAddToCart(index: number): Promise<void> {
    logger.info(`Hover and add product ${index} to cart`);
    const product = this.page.locator('.features_items .col-sm-4').nth(index);
    const overlay = product.locator('.product-overlay');
    const addToCart = overlay.locator('.add-to-cart');
    await product.hover();
    await addToCart.click();
  }

  async clickContinueShopping(): Promise<void> {
    await this.page.locator('#cartModal button.btn-success').click();
  }

  async clickViewCartFromModal(): Promise<void> {
    await this.page.locator('#cartModal a[href="/view_cart"]').click();
  }

  /** Add multiple search-result products to cart */
  async addAllSearchResultsToCart(): Promise<void> {
    const products = this.page.locator('.features_items .col-sm-4');
    const count = await products.count();
    for (let i = 0; i < count; i++) {
      await this.hoverAndAddToCart(i);
      if (i < count - 1) {
        await this.clickContinueShopping();
      }
    }
  }

  // Brand sidebar
  async verifyBrandsVisible(): Promise<void> {
    await expect(this.brandsSidebar).toBeVisible();
  }

  async clickBrand(brandName: string): Promise<void> {
    logger.info(`Clicking brand: ${brandName}`);
    await this.page.locator(`.brands-name a:has-text("${brandName}")`).click();
  }

  async verifyBrandPage(brandName: string): Promise<void> {
    await expect(this.page.locator('h2.title.text-center')).toContainText(brandName, { ignoreCase: true });
    const products = this.page.locator('.features_items .col-sm-4');
    const count = await products.count();
    expect(count).toBeGreaterThan(0);
  }
}
