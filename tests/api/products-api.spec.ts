/**
 * Products API Tests
 * ===================
 * API 1: GET All Products List
 * API 2: POST To All Products List (405)
 * API 5: POST To Search Product
 * API 6: POST To Search Product without parameter (400)
 */

import { apiTest as test, expect } from '../../src/fixtures/api-fixtures';
import { allureStep, setSeverity, setFeature, attachJson } from '../../src/utils/allure-helper';

test.describe('Products API @regression', () => {

  test('API 1: GET All Products List @smoke', async ({ apiHelper }) => {
    setSeverity('critical');
    setFeature('Products API');

    const response = await apiHelper.get('/productsList');
    const body = await apiHelper.parseResponseBody(response);

    await attachJson('Response Body', body);

    expect(body.responseCode).toBe(200);
    expect(body.products).toBeDefined();
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBeGreaterThan(0);

    // Validate product structure
    const firstProduct = body.products[0];
    expect(firstProduct).toHaveProperty('id');
    expect(firstProduct).toHaveProperty('name');
    expect(firstProduct).toHaveProperty('price');
    expect(firstProduct).toHaveProperty('brand');
    expect(firstProduct).toHaveProperty('category');
  });

  test('API 2: POST To All Products List (405)', async ({ apiHelper }) => {
    setSeverity('normal');
    setFeature('Products API');

    const response = await apiHelper.post('/productsList');
    const body = await apiHelper.parseResponseBody(response);

    await attachJson('Response Body', body);

    expect(body.responseCode).toBe(405);
    expect(body.message).toContain('This request method is not supported.');
  });

  test('API 5: POST To Search Product @smoke', async ({ apiHelper }) => {
    setSeverity('critical');
    setFeature('Products API');

    const response = await apiHelper.post('/searchProduct', {
      search_product: 'top',
    });
    const body = await apiHelper.parseResponseBody(response);

    await attachJson('Response Body', body);

    expect(body.responseCode).toBe(200);
    expect(body.products).toBeDefined();
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBeGreaterThan(0);
  });

  test('API 6: POST To Search Product without parameter (400)', async ({ apiHelper }) => {
    setSeverity('normal');
    setFeature('Products API');

    const response = await apiHelper.post('/searchProduct');
    const body = await apiHelper.parseResponseBody(response);

    await attachJson('Response Body', body);

    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('Bad request, search_product parameter is missing');
  });
});
