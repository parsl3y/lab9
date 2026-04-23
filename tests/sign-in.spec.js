import { test, expect } from '../fixtures/pages.js';

test.describe('Sign in page', () => {
  test.beforeEach(async ({ pages }) => {
    await pages.signIn().goto();
  });

  test('renders Google and Microsoft login buttons', async ({ pages }) => {
    const signIn = pages.signIn();

    await expect(signIn.googleButton).toBeVisible();
    await expect(signIn.microsoftButton).toBeVisible();
  });
});