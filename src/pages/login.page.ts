/**
 * Login Page Object
 * ==================
 * Handles login and signup entry forms on /login.
 * Separates login flow from the full registration flow (see SignupPage).
 */

import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import logger from '../utils/logger';

export class LoginPage extends BasePage {
  // --- Login Form Locators ---
  private readonly loginHeading: Locator;
  private readonly loginEmail: Locator;
  private readonly loginPassword: Locator;
  private readonly loginButton: Locator;
  private readonly loginError: Locator;

  // --- Signup Form Locators ---
  private readonly signupHeading: Locator;
  private readonly signupName: Locator;
  private readonly signupEmail: Locator;
  private readonly signupButton: Locator;
  private readonly signupError: Locator;

  constructor(page: Page) {
    super(page);

    // Login form
    this.loginHeading = page.locator('div.login-form h2');
    this.loginEmail = page.locator('input[data-qa="login-email"]');
    this.loginPassword = page.locator('input[data-qa="login-password"]');
    this.loginButton = page.locator('button[data-qa="login-button"]');
    this.loginError = page.locator('p[style*="color: red"]').first();

    // Signup form
    this.signupHeading = page.locator('div.signup-form h2');
    this.signupName = page.locator('input[data-qa="signup-name"]');
    this.signupEmail = page.locator('input[data-qa="signup-email"]');
    this.signupButton = page.locator('button[data-qa="signup-button"]');
    this.signupError = page.locator('p[style*="color: red"]').last();
  }

  /** Navigate to login page */
  async goto(): Promise<void> {
    await this.navigate('/login');
  }

  // ========================
  // Login Actions
  // ========================

  /** Verify login form heading is visible */
  async verifyLoginFormVisible(): Promise<void> {
    logger.info('Verifying login form is visible');
    await expect(this.loginHeading).toBeVisible();
    await expect(this.loginHeading).toContainText('Login to your account');
  }

  /** Login with email and password */
  async login(email: string, password: string): Promise<void> {
    logger.info(`Logging in with email: ${email}`);
    await this.loginEmail.fill(email);
    await this.loginPassword.fill(password);
    await this.loginButton.click();
  }

  /** Verify login error message */
  async verifyLoginError(): Promise<void> {
    logger.info('Verifying login error message');
    await expect(this.loginError).toBeVisible();
    await expect(this.loginError).toContainText(
      'Your email or password is incorrect!'
    );
  }

  // ========================
  // Signup Actions
  // ========================

  /** Verify signup form heading is visible */
  async verifySignupFormVisible(): Promise<void> {
    logger.info('Verifying signup form is visible');
    await expect(this.signupHeading).toBeVisible();
    await expect(this.signupHeading).toContainText('New User Signup!');
  }

  /** Start signup by entering name and email */
  async startSignup(name: string, email: string): Promise<void> {
    logger.info(`Starting signup with name: ${name}, email: ${email}`);
    await this.signupName.fill(name);
    await this.signupEmail.fill(email);
    await this.signupButton.click();
  }

  /** Verify signup error for existing email */
  async verifySignupError(): Promise<void> {
    logger.info('Verifying signup error message');
    await expect(this.signupError).toBeVisible();
    await expect(this.signupError).toContainText(
      'Email Address already exist!'
    );
  }

  /** Verify the login page is displayed (used after logout) */
  async verifyLoginPageVisible(): Promise<void> {
    logger.info('Verifying login page is visible');
    await expect(this.loginHeading).toBeVisible();
    await expect(this.signupHeading).toBeVisible();
  }
}
