import { test, expect } from '@playwright/test';

test.describe('Event Management App', () => {
  test('should load the events page successfully', async ({ page }) => {
    await page.goto('/', { waitUntil: 'load' });
    // The app should load the events list
    const heading = page.locator('h1');
    await expect(heading).toBeVisible({ timeout: 5000 });
  });

  test('should load properly without errors', async ({ page }) => {
    // General app smoke test
    await page.goto('/', { waitUntil: 'load' });
    
    // Check page title
    const title = await page.title();
    expect(title.length).toBeGreaterThan(0);
    
    // Check navigation exists
    const nav = page.locator('nav');
    await expect(nav).toBeVisible();
  });
});
