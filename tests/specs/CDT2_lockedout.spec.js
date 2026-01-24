import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Login compte lockedout', async ({ page }) => {
  const loginPage = new LoginPage(page);

  //1. Se connecter avec le compte lockedout
  await loginPage.goto();
  await expect(loginPage.isLoaded()).toBeVisible();
  await loginPage.login(process.env.SAUCE_USERNAME_LOCKEDOUT,process.env.SAUCE_PASSWORD);

  //2. Vérifier qu’on est bien connecté
  await expect(loginPage.getErrorMessage()).toBeVisible();
  await expect(loginPage.getErrorMessage()).toContainText('Epic sadface: Sorry, this user has been locked out.');

});
