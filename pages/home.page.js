export class HomePage {
  constructor(page) {
    this.page = page;
    this.registerLink = page.getByRole('link', { name: /register/i });
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickRegister() {
    await this.registerLink.click();
  }
}
