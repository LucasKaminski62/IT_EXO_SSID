import { expect } from '@playwright/test';

export class CheckoutOverviewPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByText('Checkout: Overview');
    this.checkOutItems = page.locator('[data-test="inventory-item"]');
    this.TAX_RATE = parseFloat(process.env.TAX_RATE);
    this.subtotal = page.locator('[data-test="subtotal-label"]');
    this.tax = page.locator('[data-test="tax-label"]');
    this.total = page.locator('[data-test="total-label"]');
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  } 

  isLoaded() {
    return this.title;
  }

  async verifyProductPrice(inventoryName, inventoryPrice) {
    const items = await this.checkOutItems.all();
    
    for (const item of items) {
      const itemName = await item.locator('[data-test="inventory-item-name"]').textContent();
      
      if (itemName?.trim() === inventoryName?.trim()) {
        const checkoutPrice = await item.locator('[data-test="inventory-item-price"]').textContent();
        expect(checkoutPrice?.trim()).toBe(inventoryPrice?.trim());
        return;
      }
    }
    throw new Error(`Product "${inventoryName}" not found in checkout`);
  }

  async verifyCheckoutTotal(price1, price2) {
        // Verify subtotal
    const subtotalText = await this.subtotal.textContent();
    const expectedSubtotal = parseFloat(price1.replace('$', '')) + parseFloat(price2.replace('$', ''));
    const actualSubtotal = parseFloat(subtotalText.replace('Item total: $', ''));
    expect(actualSubtotal).toBe(expectedSubtotal);

        // Verify tax
    const taxText = await this.tax.textContent();
    const expectedTax = parseFloat((expectedSubtotal * this.TAX_RATE).toFixed(2));
    const actualTax = parseFloat(taxText.replace('Tax: $', ''));
    expect(actualTax).toBe(expectedTax);

        // Verify total
    const totalText = await this.total.textContent();
    const expectedTotal = parseFloat((expectedSubtotal + expectedTax).toFixed(2));
    const actualTotal = parseFloat(totalText.replace('Total: $', ''));
    expect(actualTotal).toBe(expectedTotal);
   }
    async finish() {
        await this.finishButton.click();
    }
}