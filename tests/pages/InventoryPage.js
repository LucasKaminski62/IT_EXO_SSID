export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByText('Products');
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
    this.sort = page.getByRole('combobox');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  isLoaded() {
  return this.title;
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }

  async sortBy(optionValue) {
    await this.sort.selectOption(optionValue);
  }

  async addToCart(index) {
    await this.inventoryItems
    .nth(index)
    .getByRole('button', { name: 'Add to cart' })
    .click();
  }

  async goToShoppingLink() {
    await this.shoppingCartLink.click();
  }

  async getProductByIndex(index) {
  const product = this.inventoryItems.nth(index);
    return {
      name: await product.locator('[data-test="inventory-item-name"]').textContent(),
      price: await product.locator('[data-test="inventory-item-price"]').textContent(),
    };
  }
};
