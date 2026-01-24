export class CheckoutCompletePage {
  constructor(page) {
    this.page = page;
    this.title = page.getByText('Checkout: Complete!');
    this.menuButton = page.getByRole('button', { name: 'Back Home' });
  }

  isLoaded() {
    return this.title;
  }

  async backToHome() {
    await this.menuButton.click();
  }
}
