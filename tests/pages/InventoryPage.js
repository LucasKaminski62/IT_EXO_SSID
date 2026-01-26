import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object Model pour la page d'inventaire (liste des produits)
  * Gère le tri des produits et l'ajout au panier.
  * Hérite des méthodes de navigation du header depuis BasePage (logout, panier).
 */
export class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    // Titre de la page identifiant la section "Products"
    this.title = page.getByText('Products');
    // Sélecteur de tri des produits (combobox/dropdown)
    this.sort = page.getByRole('combobox');
    // Liste des articles d'inventaire - utilise data-test pour la stabilité
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
  }

  /**
   * Vérifie que la page d'inventaire est bien chargée
   */
  async isLoaded() {
    await expect(this.title, 'Inventory page n\'est pas chargé').toBeVisible();
  }

  /**
   * Tri la liste des produits selon l'option choisie
   * @param {string} optionValue - Valeur du tri (ex: 'hilo' pour prix haut-bas, 'lohi' pour bas-haut)
   */
  async sortBy(optionValue) {
    await this.sort.selectOption(optionValue);
  }

  /**
   * Ajoute un produit au panier par son index
   * @param {number} index - Index du produit dans la liste (0-basé)
   */
  async addToCart(index) {
    await this.inventoryItems
    .nth(index)
    .getByRole('button', { name: 'Add to cart' })
    .click();
  }

  /**
   * Navigue vers la fiche détail d'un produit
   * @param {number} index - Index du produit à consulter
   */
  async goToInventoryDetails(index) {
    await this.inventoryItems.nth(index).locator('[data-test="inventory-item-name"]').click();
  }

  /**
   * Récupère le nom et le prix d'un produit par son index
   * @param {number} index - Index du produit
   * @returns {{name: string, price: string}} Objet contenant le nom et le prix du produit
   */
  async getProductByIndex(index) {
    const product = this.inventoryItems.nth(index);
    return {
      name: await product.locator('[data-test="inventory-item-name"]').textContent(),
      price: await product.locator('[data-test="inventory-item-price"]').textContent(),
    };
  }

  /**
   * Vérifie que les produits sont triés correctement selon le critère de tri
   * @param {string} sortBy - Critère de tri ('hilo' pour décroissant, 'lohi' pour croissant)
   * @throws {Error} Lance une erreur si l'ordre de tri est incorrect
   */
  async verifyPriceSorted(sortBy) {
    const items = await this.inventoryItems.all();
    const prices = [];
      
    for (const item of items) {
      const priceText = await item.locator('[data-test="inventory-item-price"]').textContent();
      const price = parseFloat(priceText.replace('$', ''));
      prices.push(price);
    }
      
    if (sortBy === 'hilo') {
      for (let i = 0; i < prices.length - 1; i++) {
        if (prices[i] < prices[i + 1]) {
          throw new Error(`Le prix ${prices[i]} est inférieur au prix ${prices[i + 1]}`);
        }
      }
    } else if (sortBy === 'lohi') {
      for (let i = 0; i < prices.length - 1; i++) {
        if (prices[i] > prices[i + 1]) {
          throw new Error(`Prices not sorted low to high. Price ${prices[i]} is greater than ${prices[i + 1]}`);
        }
      }
    }
  }
};
