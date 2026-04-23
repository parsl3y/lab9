import { BasePage } from './base-page.js';

export class SignInPage extends BasePage {
  get path() { return '/sign-in'; } 

  get googleButton()    { return this.page.getByText('Увійти через Google'); }
  get microsoftButton() { return this.page.getByText('Увійти через Microsoft'); }

  async login() {
    await this.googleButton.click();
  }
}