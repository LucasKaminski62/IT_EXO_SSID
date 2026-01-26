import { expect } from '@playwright/test';

/**
 * Page Object Model pour la page de connexion (Login)
 */
export class LoginPage {
  constructor(page) {
    this.page = page;
    // Champ de saisie du nom d'utilisateur - utilise l'attribut placeholder pour la robustesse
    this.username = page.getByPlaceholder('Username');
    // Champ de saisie du mot de passe
    this.password = page.getByPlaceholder('Password');
    // Bouton de connexion - utilise le rôle sémantique pour éviter les sélecteurs fragiles
    this.loginButton = page.getByRole('button', { name: 'Login' });
    // Message d'erreur affiché en cas d'authentification échouée
    this.errorMessage = page.locator('[data-test="error"]');
  }

  /**
   * Navigue vers la page de connexion en utilisant le baseURL configuré
   */
  async goto() {
    await this.page.goto('/');
  }

  /**
   * Vérifie que la page de connexion est bien chargée
   */
  async isLoaded() {
    await expect(this.loginButton, 'Login page n\'est pas visible').toBeVisible();
  }

  /**
   * Effectue la connexion avec les identifiants fournis
   * @param {string} username - Nom d'utilisateur
   * @param {string} password - Mot de passe
   */
  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  /**
   * Récupère l'élément contenant le message d'erreur
   * @returns {Locator} Localisateur du message d'erreur
   */
  getErrorMessage() {
    return this.errorMessage;
  }
}
