/**
 * Test Data Generator
 * ====================
 * Dynamic test data generation using Faker.js.
 * Produces unique data for each test run to avoid state collision
 * in parallel execution.
 */

import { faker } from '@faker-js/faker';
import { UserRegistration, LoginCredentials } from '../types/user.types';
import { PaymentInfo } from '../types/product.types';

/**
 * Generates a unique user registration object.
 * All fields are randomized to ensure test isolation.
 */
export function generateUser(): UserRegistration {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const uniqueSuffix = Date.now().toString(36);

  return {
    name: `${firstName} ${lastName}`,
    email: `test_${uniqueSuffix}_${faker.string.alphanumeric(5)}@mailinator.com`,
    password: `Test@${faker.string.alphanumeric(8)}`,
    title: faker.helpers.arrayElement(['Mr', 'Mrs'] as const),
    birthDay: faker.number.int({ min: 1, max: 28 }).toString(),
    birthMonth: faker.number.int({ min: 1, max: 12 }).toString(),
    birthYear: faker.number.int({ min: 1970, max: 2000 }).toString(),
    firstName,
    lastName,
    company: faker.company.name(),
    address1: faker.location.streetAddress(),
    address2: faker.location.secondaryAddress(),
    country: faker.helpers.arrayElement(['India', 'United States', 'Canada', 'Australia', 'Israel',
      'New Zealand', 'Singapore']),
    state: faker.location.state(),
    city: faker.location.city(),
    zipcode: faker.location.zipCode('#####'),
    mobileNumber: faker.phone.number({ style: 'national' }),
  };
}

/**
 * Generates login credentials (typically from a previously generated user).
 */
export function generateLoginCredentials(): LoginCredentials {
  return {
    email: `test_${Date.now().toString(36)}@mailinator.com`,
    password: `Test@${faker.string.alphanumeric(8)}`,
  };
}

/**
 * Generates a unique email address.
 */
export function generateEmail(): string {
  return `test_${Date.now().toString(36)}_${faker.string.alphanumeric(4)}@mailinator.com`;
}

/**
 * Generates payment card information for checkout tests.
 */
export function generatePaymentInfo(): PaymentInfo {
  return {
    nameOnCard: faker.person.fullName(),
    cardNumber: '4111111111111111', // Standard test card
    cvc: faker.string.numeric(3),
    expiryMonth: faker.number.int({ min: 1, max: 12 }).toString().padStart(2, '0'),
    expiryYear: faker.number.int({ min: 2027, max: 2032 }).toString(),
  };
}

/**
 * Generates contact form data.
 */
export function generateContactFormData() {
  return {
    name: faker.person.fullName(),
    email: generateEmail(),
    subject: faker.lorem.sentence(4),
    message: faker.lorem.paragraph(2),
  };
}

/**
 * Generates a product search term from common clothing categories.
 */
export function generateSearchTerm(): string {
  return faker.helpers.arrayElement([
    'top', 'tshirt', 'jean', 'dress', 'saree', 'sleeves',
    'polo', 'men', 'women', 'blue',
  ]);
}

/**
 * Generates review data for product reviews.
 */
export function generateReviewData() {
  return {
    name: faker.person.fullName(),
    email: generateEmail(),
    review: faker.lorem.paragraph(1),
  };
}
