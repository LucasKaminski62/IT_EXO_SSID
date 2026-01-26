import { expect } from '@playwright/test';

/**
 * Page Object Model pour la page de saisie des informations client
 * Gère le remplissage du formulaire de commande (nom, prénom, code postal).
 */
export class CheckoutPage {
  constructor(page) {
    this.page = page;
    // Titre identifiant la page de saisie des informations
    this.title = page.getByText('Checkout: Your Information');
    // Champ pour le prénom du client
    this.firstName = page.getByPlaceholder('First Name');
    // Champ pour le nom de famille du client
    this.lastName = page.getByPlaceholder('Last Name');
    // Champ pour le code postal / code de zone
    this.postalCode = page.getByPlaceholder('Zip/Postal Code');
    // Bouton pour continuer vers la page de vérification
    this.continueButton = page.getByRole('button', { name: 'Continue' });
  }

  /**
   * Vérifie que la page de saisie des informations est bien chargée
   */
  async isLoaded() {
    await expect(this.title, 'Checkout page n\'est pas chargé').toBeVisible();
  }

  /**
   * Remplit les informations du client et valide le formulaire
   * @param {string} firstName - Prénom du client
   * @param {string} lastName - Nom de famille du client
   * @param {string} postalCode - Code postal du client
   */
  async fillCustomerInfo(firstName, lastName, postalCode) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
    await this.continueButton.click();
  }
}
