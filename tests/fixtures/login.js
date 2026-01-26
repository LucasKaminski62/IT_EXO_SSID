export { expect } from '@playwright/test';

import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

/**
 * Fixture pour l'authentification avec le compte standard
 * Effectue la connexion et fournit les page objects
 * Les tests importent les pages dont ils ont besoin
 */
export const test = base.extend({
  loggedInUser: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // Effectuer la connexion
    await loginPage.goto();
    await loginPage.isLoaded();
    await loginPage.login(process.env.SAUCE_USERNAME, process.env.SAUCE_PASSWORD);
    await inventoryPage.isLoaded();

    // Fournir les page objects
    const user = {
      inventoryPage,
      page,
    };

    await use(user);
  },
});

