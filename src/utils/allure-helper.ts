/**
 * Allure Helper Utility
 * ======================
 * Convenience wrappers for Allure step-level reporting,
 * attaching screenshots, videos, and request/response data.
 */

import { Page } from '@playwright/test';
import * as allure from 'allure-playwright';

/**
 * Wrap an action in an Allure step for structured reporting.
 * @param name - Human-readable step name
 * @param body - Async function to execute within the step
 */
export async function allureStep(
  name: string,
  body: () => Promise<void>
): Promise<void> {
  await allure.allure.step(name, async () => {
    await body();
  });
}

/**
 * Attach a screenshot to the current Allure report.
 */
export async function attachScreenshot(
  page: Page,
  name: string = 'Screenshot'
): Promise<void> {
  const screenshot = await page.screenshot({ fullPage: true });
  await allure.allure.attachment(name, screenshot, 'image/png');
}

/**
 * Attach text content (e.g., API request/response) to the Allure report.
 */
export async function attachText(
  name: string,
  content: string
): Promise<void> {
  await allure.allure.attachment(name, content, 'text/plain');
}

/**
 * Attach JSON content to the Allure report.
 */
export async function attachJson(
  name: string,
  content: object
): Promise<void> {
  const jsonString = JSON.stringify(content, null, 2);
  await allure.allure.attachment(name, jsonString, 'application/json');
}

/**
 * Add an Allure label to the current test.
 */
export function addLabel(name: string, value: string): void {
  allure.allure.label(name, value);
}

/**
 * Add a link (e.g., to a Jira ticket) to the current test.
 */
export function addLink(url: string, name: string, type?: string): void {
  allure.allure.link(url, name, type);
}

/**
 * Set the Allure severity for the current test.
 */
export function setSeverity(
  severity: 'blocker' | 'critical' | 'normal' | 'minor' | 'trivial'
): void {
  allure.allure.severity(severity);
}

/**
 * Set the Allure epic for the current test.
 */
export function setEpic(epic: string): void {
  allure.allure.epic(epic);
}

/**
 * Set the Allure feature for the current test.
 */
export function setFeature(feature: string): void {
  allure.allure.feature(feature);
}

/**
 * Set the Allure story for the current test.
 */
export function setStory(story: string): void {
  allure.allure.story(story);
}
