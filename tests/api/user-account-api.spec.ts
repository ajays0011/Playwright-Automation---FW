/**
 * User Account API Tests
 * =======================
 * API 11: POST Create Account
 * API 12: DELETE Account
 * API 13: PUT Update Account
 * API 14: GET User Detail by Email
 */

import { apiTest as test, expect } from '../../src/fixtures/api-fixtures';
import { generateUser } from '../../src/utils/test-data-generator';
import { setSeverity, setFeature, attachJson } from '../../src/utils/allure-helper';

test.describe('User Account API @regression', () => {

  test('API 11-12-13-14: Full Account CRUD Lifecycle @smoke', async ({ apiHelper }) => {
    setSeverity('critical');
    setFeature('User Account API');

    const user = generateUser();

    // API 11: Create Account
    const createResponse = await apiHelper.post('/createAccount', {
      name: user.name,
      email: user.email,
      password: user.password,
      title: user.title,
      birth_date: user.birthDay,
      birth_month: user.birthMonth,
      birth_year: user.birthYear,
      firstname: user.firstName,
      lastname: user.lastName,
      company: user.company,
      address1: user.address1,
      address2: user.address2,
      country: user.country,
      zipcode: user.zipcode,
      state: user.state,
      city: user.city,
      mobile_number: user.mobileNumber,
    });
    const createBody = await apiHelper.parseResponseBody(createResponse);
    await attachJson('Create Account Response', createBody);

    expect(createBody.responseCode).toBe(201);
    expect(createBody.message).toContain('User created!');

    // API 14: Get User Detail by Email
    const detailResponse = await apiHelper.get('/getUserDetailByEmail', {
      email: user.email,
    });
    const detailBody = await apiHelper.parseResponseBody(detailResponse);
    await attachJson('User Detail Response', detailBody);

    expect(detailBody.responseCode).toBe(200);
    expect(detailBody.user).toBeDefined();
    expect(detailBody.user.email).toBe(user.email);
    expect(detailBody.user.name).toBe(user.name);

    // API 13: Update Account
    const updatedCompany = 'Updated Company Inc.';
    const updateResponse = await apiHelper.put('/updateAccount', {
      name: user.name,
      email: user.email,
      password: user.password,
      title: user.title,
      birth_date: user.birthDay,
      birth_month: user.birthMonth,
      birth_year: user.birthYear,
      firstname: user.firstName,
      lastname: user.lastName,
      company: updatedCompany,
      address1: user.address1,
      address2: user.address2,
      country: user.country,
      zipcode: user.zipcode,
      state: user.state,
      city: user.city,
      mobile_number: user.mobileNumber,
    });
    const updateBody = await apiHelper.parseResponseBody(updateResponse);
    await attachJson('Update Account Response', updateBody);

    expect(updateBody.responseCode).toBe(200);
    expect(updateBody.message).toContain('User updated!');

    // API 12: Delete Account
    const deleteResponse = await apiHelper.delete('/deleteAccount', {
      email: user.email,
      password: user.password,
    });
    const deleteBody = await apiHelper.parseResponseBody(deleteResponse);
    await attachJson('Delete Account Response', deleteBody);

    expect(deleteBody.responseCode).toBe(200);
    expect(deleteBody.message).toContain('Account deleted!');
  });
});
