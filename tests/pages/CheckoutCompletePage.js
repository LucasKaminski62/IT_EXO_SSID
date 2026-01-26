import { expect } from '@playwright/test';

/**
 * Page Object Model pour la page de confirmation de commande
 * Gère la vérification que la commande a été finalisée avec succès.
 */
export class CheckoutCompletePage {
  constructor(page) {
    this.page = page;
    // Titre confirmant la finalisation de la commande
    this.title = page.getByText('Checkout: Complete!');
    // Bouton pour retourner à la page d'accueil
    this.menuButton = page.getByRole('button', { name: 'Back Home' });
  }

  /**
   * Vérifie que la page de confirmation de commande est bien chargée
   */
  async isLoaded() {
    await expect(this.title, 'Checkout complete page n\'est pas chargé').toBeVisible();
  }

  /**
   * Retourne à la page d'accueil après la finalisation de la commande
   */
  async backToHome() {
    await this.menuButton.click();
  }
}
