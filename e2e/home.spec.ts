import { test, expect } from '@playwright/test';

test('home renders hero', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText("Building");
  await expect(page.getByRole('banner')).toBeVisible();
  await expect(page.getByRole('link', { name: /get in touch/i })).toBeVisible();
});
