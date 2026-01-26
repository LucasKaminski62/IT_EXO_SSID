import { expect } from '@playwright/test';

/**
 * Page Object Model pour la page du panier
 * Gère la vérification du contenu du panier et le passage à la caisse.
 */
export class CartPage {
  constructor(page) {
    this.page = page;
    // Titre de la page du panier
    this.title = page.getByText('Your Cart');
    // Liste des articles présents dans le panier
    this.cartItems = page.locator('[data-test="inventory-item"]');
    // Bouton pour procéder au paiement
    this.checkOutButton = page.getByRole('button', { name: 'Checkout' })
  }

  /**
   * Vérifie que la page du panier est bien chargée
   */
  async isLoaded() {
    await expect(this.title, 'Cart page n\'est pas chargé').toBeVisible();
  }

  /**
   * Récupère tous les articles du panier
   * @returns {Locator} Localisateur contenant tous les articles du panier
   */
  getCartItems() {
    return this.cartItems;
  } 

  /**
   * Procède au paiement en cliquant sur le bouton Checkout
   */
  async checkOut() {
    await this.checkOutButton.click();
  }
}
