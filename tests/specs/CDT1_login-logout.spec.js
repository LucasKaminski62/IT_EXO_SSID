import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { BasePage } from '../pages/BasePage';

test('Login et logout compte standard', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const basePage = new BasePage(page);

  //1. Se connecter avec le compte standard
  await loginPage.goto();
  await loginPage.isLoaded();
  await loginPage.login(process.env.SAUCE_USERNAME,process.env.SAUCE_PASSWORD);

  //2. Vérifier qu’on est bien connecté
  await inventoryPage.isLoaded();

  //3. Déconnecter l’utilisateur
  await basePage.logout();

  //4. Vérifier qu’on est bien déconnecté
  await loginPage.isLoaded();
});
