/**
 * Cart Page Object
 * =================
 * Handles cart table, product verification, removal, and checkout initiation.
 */

import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { CartItem } from '../types/product.types';
import logger from '../utils/logger';

export class CartPage extends BasePage {
  private readonly cartInfoTable: Locator;
  private readonly cartRows: Locator;
  private readonly emptyCartMessage: Locator;
  private readonly proceedToCheckout: Locator;
  private readonly registerLoginLink: Locator;

  constructor(page: Page) {
    super(page);
    this.cartInfoTable = page.locator('#cart_info_table');
    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.emptyCartMessage = page.locator('#empty_cart');
    this.proceedToCheckout = page.locator('.btn.btn-default.check_out');
    this.registerLoginLink = page.locator('#checkoutModal a[href="/login"]');
  }

  async goto(): Promise<void> {
    await this.navigate('/view_cart');
  }

  async verifyCartPageDisplayed(): Promise<void> {
    logger.info('Verifying cart page is displayed');
    await expect(this.cartInfoTable).toBeVisible();
  }

  async getCartItemCount(): Promise<number> {
    return await this.cartRows.count();
  }

  async getCartItems(): Promise<CartItem[]> {
    const items: CartItem[] = [];
    const count = await this.cartRows.count();
    for (let i = 0; i < count; i++) {
      const row = this.cartRows.nth(i);
      items.push({
        id: await row.getAttribute('id') || '',
        name: await row.locator('.cart_description h4 a').innerText(),
        price: await row.locator('.cart_price p').innerText(),
        quantity: await row.locator('.cart_quantity button').innerText(),
        total: await row.locator('.cart_total p').innerText(),
      });
    }
    return items;
  }

  async verifyProductInCart(name: string): Promise<void> {
    logger.info(`Verifying product in cart: ${name}`);
    await expect(this.page.locator(`.cart_description h4 a:has-text("${name}")`)).toBeVisible();
  }

  async verifyProductQuantity(productIndex: number, expectedQty: string): Promise<void> {
    const qty = this.cartRows.nth(productIndex).locator('.cart_quantity button');
    await expect(qty).toHaveText(expectedQty);
  }

  async verifyProductDetails(index: number, price: string, qty: string, total: string): Promise<void> {
    const row = this.cartRows.nth(index);
    await expect(row.locator('.cart_price p')).toContainText(price);
    await expect(row.locator('.cart_quantity button')).toHaveText(qty);
    await expect(row.locator('.cart_total p')).toContainText(total);
  }

  async removeProduct(index: number): Promise<void> {
    logger.info(`Removing product at index: ${index}`);
    await this.cartRows.nth(index).locator('.cart_quantity_delete a').click();
    await this.page.waitForTimeout(1000);
  }

  async verifyCartEmpty(): Promise<void> {
    await expect(this.emptyCartMessage).toBeVisible();
  }

  async clickProceedToCheckout(): Promise<void> {
    logger.info('Clicking Proceed To Checkout');
    await this.proceedToCheckout.click();
  }

  async clickRegisterLoginFromCheckoutModal(): Promise<void> {
    logger.info('Clicking Register/Login from checkout modal');
    await this.registerLoginLink.click();
  }

  async verifyNumberOfProducts(expected: number): Promise<void> {
    const count = await this.cartRows.count();
    expect(count).toBe(expected);
  }
}
