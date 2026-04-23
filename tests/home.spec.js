import { test, expect } from '../fixtures/pages.js';

test.describe('Home page', () => {
  test('loads successfully and shows menu', async ({ pages, page }) => {
    const response = await page.goto('/', { waitUntil: 'networkidle' });

    expect(response?.status()).toBe(200);
    await expect(pages.home().topMenu).toBeVisible();
  });

  test('sign-in link navigates to /sign-in', async ({ pages, page }) => {
    const home = pages.home();
    await home.goto();

    await home.openSignIn();

    await expect(page).toHaveURL(/.*sign-in.*/);
  });

  test('has a visible sign-in link on load', async ({ pages }) => {
    const home = pages.home();
    await home.goto();

    await expect(home.signInLink).toBeVisible();
  });
});