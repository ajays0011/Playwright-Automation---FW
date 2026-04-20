/**
 * Signup Page Object
 * ===================
 * Full registration form after clicking "Signup" on the login page.
 */

import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { UserRegistration } from '../types/user.types';
import logger from '../utils/logger';

export class SignupPage extends BasePage {
  private readonly accountInfoHeading: Locator;
  private readonly titleMr: Locator;
  private readonly titleMrs: Locator;
  private readonly passwordInput: Locator;
  private readonly daySelect: Locator;
  private readonly monthSelect: Locator;
  private readonly yearSelect: Locator;
  private readonly newsletterCheckbox: Locator;
  private readonly specialOffersCheckbox: Locator;
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly companyInput: Locator;
  private readonly address1Input: Locator;
  private readonly address2Input: Locator;
  private readonly countrySelect: Locator;
  private readonly stateInput: Locator;
  private readonly cityInput: Locator;
  private readonly zipcodeInput: Locator;
  private readonly mobileInput: Locator;
  private readonly createAccountButton: Locator;
  private readonly accountCreatedHeading: Locator;
  private readonly continueButton: Locator;
  private readonly accountDeletedHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.accountInfoHeading = page.locator('h2.title b');
    this.titleMr = page.locator('#id_gender1');
    this.titleMrs = page.locator('#id_gender2');
    this.passwordInput = page.locator('#password');
    this.daySelect = page.locator('#days');
    this.monthSelect = page.locator('#months');
    this.yearSelect = page.locator('#years');
    this.newsletterCheckbox = page.locator('#newsletter');
    this.specialOffersCheckbox = page.locator('#optin');
    this.firstNameInput = page.locator('#first_name');
    this.lastNameInput = page.locator('#last_name');
    this.companyInput = page.locator('#company');
    this.address1Input = page.locator('#address1');
    this.address2Input = page.locator('#address2');
    this.countrySelect = page.locator('#country');
    this.stateInput = page.locator('#state');
    this.cityInput = page.locator('#city');
    this.zipcodeInput = page.locator('#zipcode');
    this.mobileInput = page.locator('#mobile_number');
    this.createAccountButton = page.locator('button[data-qa="create-account"]');
    this.accountCreatedHeading = page.locator('h2[data-qa="account-created"]');
    this.continueButton = page.locator('a[data-qa="continue-button"]');
    this.accountDeletedHeading = page.locator('h2[data-qa="account-deleted"]');
  }

  async verifyAccountInfoVisible(): Promise<void> {
    logger.info('Verifying account information form is visible');
    await expect(this.accountInfoHeading).toBeVisible();
    await expect(this.accountInfoHeading).toContainText('Enter Account Information');
  }

  async verifyAccountCreated(): Promise<void> {
    await expect(this.accountCreatedHeading).toBeVisible();
    await expect(this.accountCreatedHeading).toContainText('Account Created!');
  }

  async verifyAccountDeleted(): Promise<void> {
    await expect(this.accountDeletedHeading).toBeVisible();
    await expect(this.accountDeletedHeading).toContainText('Account Deleted!');
  }

  async fillRegistrationForm(user: UserRegistration): Promise<void> {
    logger.info(`Filling registration form for: ${user.name}`);
    // Title
    if (user.title === 'Mr') {
      await this.titleMr.check();
    } else {
      await this.titleMrs.check();
    }
    // Password & DOB
    await this.passwordInput.fill(user.password);
    await this.daySelect.selectOption(user.birthDay);
    await this.monthSelect.selectOption(user.birthMonth);
    await this.yearSelect.selectOption(user.birthYear);
    // Checkboxes
    await this.newsletterCheckbox.check();
    await this.specialOffersCheckbox.check();
    // Address
    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.companyInput.fill(user.company);
    await this.address1Input.fill(user.address1);
    await this.address2Input.fill(user.address2);
    await this.countrySelect.selectOption(user.country);
    await this.stateInput.fill(user.state);
    await this.cityInput.fill(user.city);
    await this.zipcodeInput.fill(user.zipcode);
    await this.mobileInput.fill(user.mobileNumber);
  }

  async clickCreateAccount(): Promise<void> {
    await this.createAccountButton.click();
  }

  async clickContinue(): Promise<void> {
    await this.continueButton.click();
  }

  /** Complete full registration: fill form → create → verify → continue */
  async completeRegistration(user: UserRegistration): Promise<void> {
    await this.verifyAccountInfoVisible();
    await this.fillRegistrationForm(user);
    await this.clickCreateAccount();
    await this.verifyAccountCreated();
    await this.clickContinue();
  }
}
