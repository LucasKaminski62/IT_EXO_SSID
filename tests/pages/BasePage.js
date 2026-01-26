import { expect } from '@playwright/test';

/**
 * Page Object Model de base pour toutes les pages
 * Encapsule les éléments du header disponibles sur toutes les pages
 * (menu, déconnexion, panier d'achat, badge du panier)
 */
export class BasePage {
  constructor(page) {
    this.page = page;
    // Bouton du menu hamburger disponible sur toutes les pages
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    // Lien de déconnexion dans le menu
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
    // Lien vers le panier d'achat disponible sur toutes les pages
    this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');
    // Badge du panier affichant le nombre d'articles
    this.shoppingCartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  /**
   * Déconnecte l'utilisateur via le menu header
   */
  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }

  /**
   * Navigue vers la page du panier depuis le header
   */
  async goToShoppingCart() {
    await this.shoppingCartLink.click();
  }

  /**
   * Vérifie que le badge du panier affiche le nombre attendu d'articles
   * Disponible sur toutes les pages ayant le header
   * @param {number} expectedCount - Nombre attendu d'articles dans le panier
   */
  async verifyCartBadgeCount(expectedCount) {
    await expect(
      this.shoppingCartBadge,
      'Le badge du panier doit afficher le nombre d\'articles prévu.'
    ).toHaveText(String(expectedCount));
  }
}
