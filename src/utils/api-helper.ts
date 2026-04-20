/**
 * API Helper Utility
 * ===================
 * Wrapper around Playwright's APIRequestContext for clean API testing.
 * Handles automationexercise.com's response format.
 *
 * Design Note: Uses absolute URLs (baseUrl + path) because setting
 * baseURL on the context causes Playwright to add an Origin header
 * which triggers the site's CSRF protection (403).
 */

import { APIRequestContext, APIResponse } from '@playwright/test';
import logger from './logger';

export class ApiHelper {
  private readonly baseUrl: string;

  constructor(
    private readonly request: APIRequestContext,
    baseUrl: string = 'https://www.automationexercise.com/api'
  ) {
    this.baseUrl = baseUrl;
  }

  /** Resolve a relative path to full URL */
  private resolveUrl(path: string): string {
    if (path.startsWith('http')) return path;
    return `${this.baseUrl}${path.startsWith('/') ? '' : '/'}${path}`;
  }

  async get(
    url: string,
    params?: Record<string, string | number | boolean>
  ): Promise<APIResponse> {
    const fullUrl = this.resolveUrl(url);
    logger.info(`[API] GET ${fullUrl} | Params: ${JSON.stringify(params || {})}`);
    const response = await this.request.get(fullUrl, { params });
    logger.info(`[API] GET ${url} → ${response.status()} ${response.statusText()}`);
    return response;
  }

  async post(
    url: string,
    data?: Record<string, string | number | boolean>,
    options?: { multipart?: Record<string, any> }
  ): Promise<APIResponse> {
    const fullUrl = this.resolveUrl(url);
    logger.info(`[API] POST ${fullUrl} | Data: ${JSON.stringify(data || {})}`);

    let response: APIResponse;
    if (options?.multipart) {
      response = await this.request.post(fullUrl, { multipart: options.multipart });
    } else if (data) {
      response = await this.request.post(fullUrl, { form: data });
    } else {
      response = await this.request.post(fullUrl);
    }

    logger.info(`[API] POST ${url} → ${response.status()} ${response.statusText()}`);
    return response;
  }

  async put(
    url: string,
    data?: Record<string, string | number | boolean>
  ): Promise<APIResponse> {
    const fullUrl = this.resolveUrl(url);
    logger.info(`[API] PUT ${fullUrl} | Data: ${JSON.stringify(data || {})}`);

    let response: APIResponse;
    if (data) {
      response = await this.request.put(fullUrl, { form: data });
    } else {
      response = await this.request.put(fullUrl);
    }

    logger.info(`[API] PUT ${url} → ${response.status()} ${response.statusText()}`);
    return response;
  }

  async delete(
    url: string,
    data?: Record<string, string | number | boolean>
  ): Promise<APIResponse> {
    const fullUrl = this.resolveUrl(url);
    logger.info(`[API] DELETE ${fullUrl} | Data: ${JSON.stringify(data || {})}`);

    let response: APIResponse;
    if (data) {
      response = await this.request.delete(fullUrl, { form: data });
    } else {
      response = await this.request.delete(fullUrl);
    }

    logger.info(`[API] DELETE ${url} → ${response.status()} ${response.statusText()}`);
    return response;
  }

  /**
   * Parse response body as JSON.
   */
  async parseResponseBody(response: APIResponse): Promise<any> {
    const text = await response.text();
    try {
      return JSON.parse(text);
    } catch {
      logger.warn(`[API] Could not parse response as JSON: ${text.substring(0, 200)}`);
      return { rawText: text, responseCode: response.status() };
    }
  }
}

export default ApiHelper;
