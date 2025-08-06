import { test, expect } from '@playwright/test';

test.describe('Login Page Functional Tests', () => {
  // 1. Display login page
  test('Should display login page', async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    await expect(page.getByPlaceholder('Username')).toBeVisible();
    await expect(page.getByPlaceholder('Password')).toBeVisible();
  });

  // 2. Error for empty fields
  test('Should show error for empty fields', async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toHaveText(/cannot be empty/i);
  });

  // 5. Forgot password page
  test('Should display forgot password page', async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    await page.click('text=Forgot Password?');
    await expect(page).toHaveURL(/forgot-password/);
  });

  // 7. Responsive on mobile
  test('Should be responsive on mobile', async ({ browser }) => {
    const mobileContext = await browser.newContext({
      viewport: { width: 375, height: 667 },
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 13_0 like Mac OS X)...'
    });
    const mobilePage = await mobileContext.newPage();
    await mobilePage.goto('http://localhost:3000/login');
    await expect(mobilePage.getByPlaceholder('Username')).toBeVisible();
    await expect(mobilePage.getByPlaceholder('Password')).toBeVisible();
    await mobileContext.close();
  });

  // 8. Show error for missing username or password only
  test('Should show error if only one field is filled', async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    await page.getByPlaceholder('Username').fill('chandrika');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toHaveText(/cannot be empty/i);
    await page.getByPlaceholder('Username').fill('');
    await page.getByPlaceholder('Password').fill('gundupalli');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toHaveText(/cannot be empty/i);
  });
});
