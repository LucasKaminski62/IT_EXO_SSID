export class CartPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByText('Your Cart');
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.checkOutButton = page.getByRole('button', { name: 'Checkout' })
  }

  isLoaded() {
    return this.title;
  }

  getCartItems() {
    return this.cartItems;
  } 

  async checkOut() {
    await this.checkOutButton.click();
  }
}
