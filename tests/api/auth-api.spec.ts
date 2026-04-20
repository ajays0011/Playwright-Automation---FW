/**
 * Auth API Tests
 * ===============
 * API 7:  POST Verify Login with valid details
 * API 8:  POST Verify Login without email parameter
 * API 9:  DELETE Verify Login (405)
 * API 10: POST Verify Login with invalid details
 */

import { apiTest as test, expect } from '../../src/fixtures/api-fixtures';
import { generateUser } from '../../src/utils/test-data-generator';
import { setSeverity, setFeature, attachJson } from '../../src/utils/allure-helper';
import { UserRegistration } from '../../src/types/user.types';
import { ApiHelper } from '../../src/utils/api-helper';

test.describe('Auth API @regression', () => {

  let testUser: UserRegistration;

  test.beforeAll(async ({ playwright }) => {
    testUser = generateUser();
    const context = await playwright.request.newContext({
      extraHTTPHeaders: { 'User-Agent': 'PlaywrightAPITest/1.0' },
    });
    const helper = new ApiHelper(context);
    await helper.post('/createAccount', {
      name: testUser.name,
      email: testUser.email,
      password: testUser.password,
      title: testUser.title,
      birth_date: testUser.birthDay,
      birth_month: testUser.birthMonth,
      birth_year: testUser.birthYear,
      firstname: testUser.firstName,
      lastname: testUser.lastName,
      company: testUser.company,
      address1: testUser.address1,
      address2: testUser.address2,
      country: testUser.country,
      zipcode: testUser.zipcode,
      state: testUser.state,
      city: testUser.city,
      mobile_number: testUser.mobileNumber,
    });
    await context.dispose();
  });

  test.afterAll(async ({ playwright }) => {
    const context = await playwright.request.newContext({
      extraHTTPHeaders: { 'User-Agent': 'PlaywrightAPITest/1.0' },
    });
    const helper = new ApiHelper(context);
    await helper.delete('/deleteAccount', {
      email: testUser.email,
      password: testUser.password,
    });
    await context.dispose();
  });

  test('API 7: POST Verify Login with valid details @smoke', async ({ apiHelper }) => {
    setSeverity('critical');
    setFeature('Auth API');

    const response = await apiHelper.post('/verifyLogin', {
      email: testUser.email,
      password: testUser.password,
    });
    const body = await apiHelper.parseResponseBody(response);
    await attachJson('Response Body', body);

    expect(body.responseCode).toBe(200);
    expect(body.message).toContain('User exists!');
  });

  test('API 8: POST Verify Login without email parameter', async ({ apiHelper }) => {
    setSeverity('normal');
    setFeature('Auth API');

    const response = await apiHelper.post('/verifyLogin', {
      password: 'somepassword',
    });
    const body = await apiHelper.parseResponseBody(response);
    await attachJson('Response Body', body);

    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('Bad request, email or password parameter is missing');
  });

  test('API 9: DELETE Verify Login (405)', async ({ apiHelper }) => {
    setSeverity('normal');
    setFeature('Auth API');

    const response = await apiHelper.delete('/verifyLogin');
    const body = await apiHelper.parseResponseBody(response);
    await attachJson('Response Body', body);

    expect(body.responseCode).toBe(405);
    expect(body.message).toContain('This request method is not supported.');
  });

  test('API 10: POST Verify Login with invalid details', async ({ apiHelper }) => {
    setSeverity('normal');
    setFeature('Auth API');

    const response = await apiHelper.post('/verifyLogin', {
      email: 'nonexistent_user_xyz@fake.com',
      password: 'WrongPass123',
    });
    const body = await apiHelper.parseResponseBody(response);
    await attachJson('Response Body', body);

    expect(body.responseCode).toBe(404);
    expect(body.message).toContain('User not found!');
  });
});
