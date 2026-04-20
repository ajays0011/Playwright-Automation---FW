/**
 * Base Page Object
 * ================
 * Abstract base class providing common functionality shared across all page objects.
 * Encapsulates navigation, waiting, screenshots, and header/footer interactions.
 *
 * Design Decision: Using an abstract base class (not interface) because we need
 * shared implementation, not just contracts. All page objects inherit concrete
 * methods for DRY navigation, scrolling, and common element interactions.
 */

import { Page, Locator, expect } from '@playwright/test';
import logger from '../utils/logger';

export abstract class BasePage {
  // --- Common Header Locators ---
  protected readonly headerLogo: Locator;
  protected readonly navHome: Locator;
  protected readonly navProducts: Locator;
  protected readonly navCart: Locator;
  protected readonly navSignupLogin: Locator;
  protected readonly navTestCases: Locator;
  protected readonly navApiTesting: Locator;
  protected readonly navContactUs: Locator;
  protected readonly navLogout: Locator;
  protected readonly navDeleteAccount: Locator;
  protected readonly loggedInAsText: Locator;

  // --- Common Footer Locators ---
  protected readonly footerSubscriptionHeading: Locator;
  protected readonly footerSubscriptionEmail: Locator;
  protected readonly footerSubscriptionButton: Locator;
  protected readonly footerSubscriptionSuccess: Locator;
  protected readonly scrollUpArrow: Locator;

  constructor(protected readonly page: Page) {
    // Header
    this.headerLogo = page.locator('div.logo a');
    this.navHome = page.locator('a[href="/"]').first();
    this.navProducts = page.locator('a[href="/products"]');
    this.navCart = page.locator('a[href="/view_cart"]').first();
    this.navSignupLogin = page.locator('a[href="/login"]');
    this.navTestCases = page.locator('a[href="/test_cases"]').first();
    this.navApiTesting = page.locator('a[href="/api_list"]');
    this.navContactUs = page.locator('a[href="/contact_us"]');
    this.navLogout = page.locator('a[href="/logout"]');
    this.navDeleteAccount = page.locator('a[href="/delete_account"]');
    this.loggedInAsText = page.locator('a:has-text("Logged in as")');

    // Footer
    this.footerSubscriptionHeading = page.locator('.single-widget h2');
    this.footerSubscriptionEmail = page.locator('#susbscribe_email');
    this.footerSubscriptionButton = page.locator('#subscribe');
    this.footerSubscriptionSuccess = page.locator('.alert-success.alert');
    this.scrollUpArrow = page.locator('#scrollUp');
  }

  // ========================
  // Navigation Methods
  // ========================

  /** Navigate to a specific path relative to base URL */
  async navigate(path: string = '/'): Promise<void> {
    logger.info(`Navigating to: ${path}`);
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  /** Get the current page title */
  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  /** Get the current URL */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /** Wait for the page to finish loading */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }

  // ========================
  // Header Navigation Actions
  // ========================

  async clickHome(): Promise<void> {
    logger.info('Clicking Home link');
    await this.navHome.click();
  }

  async clickProducts(): Promise<void> {
    logger.info('Clicking Products link');
    await this.navProducts.click();
  }

  async clickCart(): Promise<void> {
    logger.info('Clicking Cart link');
    await this.navCart.click();
  }

  async clickSignupLogin(): Promise<void> {
    logger.info('Clicking Signup/Login link');
    await this.navSignupLogin.click();
  }

  async clickTestCases(): Promise<void> {
    logger.info('Clicking Test Cases link');
    await this.navTestCases.click();
  }

  async clickContactUs(): Promise<void> {
    logger.info('Clicking Contact Us link');
    await this.navContactUs.click();
  }

  async clickLogout(): Promise<void> {
    logger.info('Clicking Logout link');
    await this.navLogout.click();
  }

  async clickDeleteAccount(): Promise<void> {
    logger.info('Clicking Delete Account link');
    await this.navDeleteAccount.click();
  }

  // ========================
  // Verification Methods
  // ========================

  /** Verify the user is logged in and the username is displayed */
  async verifyLoggedInAs(username: string): Promise<void> {
    logger.info(`Verifying logged in as: ${username}`);
    await expect(this.loggedInAsText).toBeVisible();
    await expect(this.loggedInAsText).toContainText(username);
  }

  /** Verify the home page is visible by checking the slider/logo */
  async verifyHomePage(): Promise<void> {
    logger.info('Verifying home page is visible');
    await expect(this.page.locator('#slider-carousel')).toBeVisible();
  }

  // ========================
  // Footer / Subscription
  // ========================

  /** Scroll to the footer and verify subscription section */
  async scrollToFooter(): Promise<void> {
    logger.info('Scrolling to footer');
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await this.page.waitForTimeout(500);
  }

  /** Verify subscription heading is visible */
  async verifySubscriptionVisible(): Promise<void> {
    await expect(this.footerSubscriptionHeading).toBeVisible();
    await expect(this.footerSubscriptionHeading).toContainText('Subscription');
  }

  /** Subscribe with email and verify success */
  async subscribeWithEmail(email: string): Promise<void> {
    logger.info(`Subscribing with email: ${email}`);
    await this.footerSubscriptionEmail.scrollIntoViewIfNeeded();
    await this.footerSubscriptionEmail.fill(email);
    await this.footerSubscriptionButton.click();
  }

  /** Verify subscription success message */
  async verifySubscriptionSuccess(): Promise<void> {
    await expect(this.footerSubscriptionSuccess).toBeVisible();
    await expect(this.footerSubscriptionSuccess).toContainText(
      'You have been successfully subscribed!'
    );
  }

  // ========================
  // Scroll Methods
  // ========================

  /** Scroll to bottom of page */
  async scrollToBottom(): Promise<void> {
    logger.info('Scrolling to bottom');
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await this.page.waitForTimeout(500);
  }

  /** Scroll to top of page */
  async scrollToTop(): Promise<void> {
    logger.info('Scrolling to top');
    await this.page.evaluate(() => window.scrollTo(0, 0));
    await this.page.waitForTimeout(500);
  }

  /** Click the scroll-up arrow button */
  async clickScrollUpArrow(): Promise<void> {
    logger.info('Clicking scroll-up arrow');
    await this.scrollUpArrow.click();
    await this.page.waitForTimeout(1000);
  }

  /** Verify the page has scrolled up (hero text visible) */
  async verifyScrolledToTop(): Promise<void> {
    const heroText = this.page.locator(
      'h2:has-text("Full-Fledged practice website for Automation Engineers")'
    );
    await expect(heroText).toBeVisible();
  }

  // ========================
  // Utility Methods
  // ========================

  /** Take a full-page screenshot */
  async takeScreenshot(name: string): Promise<Buffer> {
    return await this.page.screenshot({
      fullPage: true,
      path: `screenshots/${name}.png`,
    });
  }

  /** Check if a locator is visible */
  async isVisible(locator: Locator): Promise<boolean> {
    return await locator.isVisible();
  }

  /** Handle browser dialog (alert/confirm) */
  async acceptDialog(): Promise<void> {
    this.page.on('dialog', async (dialog) => {
      logger.info(`Dialog appeared: ${dialog.message()}`);
      await dialog.accept();
    });
  }

  /** Wait for a specific element */
  async waitForElement(locator: Locator, timeout?: number): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout: timeout || 10000 });
  }
}
