import { expect } from '@playwright/test';

/**
 * Page Object Model pour la page de vérification de la commande
 * Gère la vérification des prix, des taxes et du total avant finalisation.
 */
export class CheckoutOverviewPage {
  constructor(page) {
    this.page = page;
    // Titre identifiant la page de vérification de la commande
    this.title = page.getByText('Checkout: Overview');
    // Articles présents dans la commande
    this.checkOutItems = page.locator('[data-test="inventory-item"]');
    // Taxe - avec valeur par défaut de 8% et validation
    this.TAX_RATE = parseFloat(process.env.TAX_RATE ?? '0.08');
    if (Number.isNaN(this.TAX_RATE)) {
      throw new Error('Invalid TAX_RATE environment variable; expected a numeric value');
    }
    // Élément affichant le sous-total
    this.subtotal = page.locator('[data-test="subtotal-label"]');
    // Élément affichant le montant des taxes
    this.tax = page.locator('[data-test="tax-label"]');
    // Élément affichant le total final
    this.total = page.locator('[data-test="total-label"]');
    // Bouton pour finaliser la commande
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  } 

  /**
   * Vérifie que la page de vérification est bien chargée
   */
  async isLoaded() {
    await expect(this.title, 'Checkout overview page n\'est pas chargé').toBeVisible();
  }

  /**
   * Vérifie que le prix d'un produit dans la commande correspond au prix attendu
   * @param {string} inventoryName - Nom du produit à vérifier
   * @param {string} inventoryPrice - Prix attendu du produit
   * @throws {Error} Lance une erreur si le produit n'est pas trouvé dans la commande
   */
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

  /**
   * Vérifie que le sous-total, la taxe et le total sont corrects
   * @param {string} price1 - Prix du premier produit (ex: '$19.99')
   * @param {string} price2 - Prix du deuxième produit (ex: '$29.99')
   */
  async verifyCheckoutTotal(price1, price2) {
    // Vérifier le sous-total
    const subtotalText = await this.subtotal.textContent();
    const expectedSubtotal = parseFloat(price1.replace('$', '')) + parseFloat(price2.replace('$', ''));
    const actualSubtotal = parseFloat(subtotalText.replace('Item total: $', ''));
    expect(actualSubtotal).toBe(expectedSubtotal);

    // Vérifier la taxe
    const taxText = await this.tax.textContent();
    const expectedTax = parseFloat((expectedSubtotal * this.TAX_RATE).toFixed(2));
    const actualTax = parseFloat(taxText.replace('Tax: $', ''));
    expect(actualTax).toBe(expectedTax);

    // Vérifier le total final
    const totalText = await this.total.textContent();
    const expectedTotal = parseFloat((expectedSubtotal + expectedTax).toFixed(2));
    const actualTotal = parseFloat(totalText.replace('Total: $', ''));
    expect(actualTotal).toBe(expectedTotal);
  }

  /**
   * Finalise la commande en cliquant sur le bouton Finish
   */
  async finish() {
    await this.finishButton.click();
  }
}