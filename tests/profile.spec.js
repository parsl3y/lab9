import { test, expect } from '../fixtures/pages.js';

const EMAIL = process.env.UMSYS_EMAIL || 'test@gmail.com';

test.describe('Profile page (authenticated)', () => {
  test.skip('loads for authenticated user', async ({ pages, page }) => {});
  test.skip('sign-out returns to sign-in or home', async ({ pages, page }) => {});
});

test.describe('Profile page (anonymous)', () => {
  test('anonymous visitor is redirected to /sign-in', async ({ page }) => {
    await page.goto(`/${EMAIL}`);

    await expect(page).toHaveURL(/.*sign-in.*/);
  });
});