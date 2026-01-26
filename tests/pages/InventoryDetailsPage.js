import { expect } from '@playwright/test';

/**
 * Page Object Model pour la fiche détail d'un produit
 * Gère la vérification des détails du produit et l'ajout au panier.
 */
export class InventoryDetailsPage {
  constructor(page) {
    this.page = page;
    // Bouton pour ajouter le produit au panier
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
    // Nom du produit
    this.itemName = page.locator('[data-test="inventory-item-name"]');
    // Description détaillée du produit
    this.itemDescription = page.locator('[data-test="inventory-item-desc"]');
    // Prix du produit
    this.itemPrice = page.locator('[data-test="inventory-item-price"]');
    // Image du produit
    this.itemImage = page.locator('.inventory_details_img');
  }

  /**
   * Vérifie que la fiche du produit est bien chargée en contrôlant le nom du produit
   * @param {string} inventoryName - Nom attendu du produit
   */
  async isLoaded(inventoryName) {
    await expect(
      this.itemName,
      'Details page should show the selected product name'
    ).toHaveText(inventoryName);
  } 
  
  /**
   * Vérifie que tous les éléments importants de la fiche produit sont affichés
   * (nom, description, prix, image, bouton d'ajout)
   */
  async verifyElementsAreVisible() {
    await expect(this.itemName, 'Il manque le nom du produit').toBeVisible();
    await expect(this.itemDescription, 'Il manque la description du produit').toBeVisible();
    await expect(this.itemPrice, 'Il manque le prix du produit').toBeVisible();
    await expect(this.itemImage, 'Il manque l\'image du produit').toBeVisible();
    await expect(this.addToCartButton, 'Il manque le bouton ajouter au panier').toBeVisible();
  }

  /**
   * Ajoute le produit actuel au panier
   */
  async addToCart() {
    await this.addToCartButton.click();
  }
}