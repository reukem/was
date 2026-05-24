import { test, expect } from '@playwright/test';

test('App runs without crashing', async ({ page }) => {
    await page.goto('http://localhost:3000');
    await expect(page).toHaveTitle(/Lab/);
});
