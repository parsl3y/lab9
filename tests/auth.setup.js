import { test as setup, expect } from '@playwright/test';
import { SignInPage } from '../pages/sign-in-page.js';

const authFile = '.auth/user.json';

setup('authenticate', async ({ page }) => {
  const email = process.env.UMSYS_EMAIL;
  const password = process.env.UMSYS_PASSWORD;
  if (!email || !password) {
    throw new Error('UMSYS_EMAIL / UMSYS_PASSWORD must be set');
  }

  await page.goto('/sign-in');
  const signIn = new SignInPage(page);

  await signIn.login();

  await page.locator('input[type="email"]').fill(email);
  await page.getByRole('button', { name: /Next|Далі/i }).click();

  const passwordInput = page.locator('input[type="password"]');
  await passwordInput.waitFor({ state: 'visible', timeout: 10000 });
  
  await passwordInput.fill(password);
  await page.getByRole('button', { name: /Next|Далі/i }).click();

  await page.waitForURL(/umsys\.com\.ua|umsystem\.azurewebsites\.net/, { timeout: 15000 });

  await page.context().storageState({ path: authFile });
});