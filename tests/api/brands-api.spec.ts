/**
 * Brands API Tests
 * =================
 * API 3: GET All Brands List
 * API 4: PUT To All Brands List (405)
 */

import { apiTest as test, expect } from '../../src/fixtures/api-fixtures';
import { setSeverity, setFeature, attachJson } from '../../src/utils/allure-helper';

test.describe('Brands API @regression', () => {

  test('API 3: GET All Brands List @smoke', async ({ apiHelper }) => {
    setSeverity('critical');
    setFeature('Brands API');

    const response = await apiHelper.get('/brandsList');
    const body = await apiHelper.parseResponseBody(response);

    await attachJson('Response Body', body);

    expect(body.responseCode).toBe(200);
    expect(body.brands).toBeDefined();
    expect(Array.isArray(body.brands)).toBeTruthy();
    expect(body.brands.length).toBeGreaterThan(0);

    // Validate brand structure
    const firstBrand = body.brands[0];
    expect(firstBrand).toHaveProperty('id');
    expect(firstBrand).toHaveProperty('brand');
  });

  test('API 4: PUT To All Brands List (405)', async ({ apiHelper }) => {
    setSeverity('normal');
    setFeature('Brands API');

    const response = await apiHelper.put('/brandsList');
    const body = await apiHelper.parseResponseBody(response);

    await attachJson('Response Body', body);

    expect(body.responseCode).toBe(405);
    expect(body.message).toContain('This request method is not supported.');
  });
});
