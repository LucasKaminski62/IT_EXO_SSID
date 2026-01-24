import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test('Login et logout compte standard', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  //1. Se connecter avec le compte standard
  await loginPage.goto();
  await expect(loginPage.isLoaded()).toBeVisible();
  await loginPage.login(process.env.SAUCE_USERNAME,process.env.SAUCE_PASSWORD);

  //2. Vérifier qu’on est bien connecté
  await expect(inventoryPage.isLoaded()).toBeVisible();

  //3. Déconnecter l’utilisateur
  await inventoryPage.logout();

  //4. Vérifier qu’on est bien déconnecté
  await expect(loginPage.isLoaded()).toBeVisible();
});
