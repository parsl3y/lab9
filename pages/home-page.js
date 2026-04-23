import { BasePage } from './base-page.js';

export class HomePage extends BasePage {
  get path() { return '/'; }

  get signInLink() {
    return this.page.getByText('Увійти', { exact: true }).first();
  }

  get topMenu() {
    return this.page.getByText('Можливості').first();
  }

  async openSignIn() {
    await this.signInLink.click({ force: true });
  }
}