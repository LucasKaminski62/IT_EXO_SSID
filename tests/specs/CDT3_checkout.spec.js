import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

test('Checkout de deux produits', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const checkoutO = new CheckoutOverviewPage(page);
  const checkoutC = new CheckoutCompletePage(page);

  //1. Se connecter avec le compte standard
  await loginPage.goto();
  await expect(loginPage.isLoaded()).toBeVisible();
  await loginPage.login(process.env.SAUCE_USERNAME,process.env.SAUCE_PASSWORD);

  //2. Trier la liste du plus cher au moins cher
  await expect(inventoryPage.isLoaded()).toBeVisible();
  await inventoryPage.sortBy('hilo');

  //3. Ajouter les deux premiers produits au panier
    // Récupérer les prix et noms des produits ajoutés pour vérification future
  const product1 = await inventoryPage.getProductByIndex(0);    
  await inventoryPage.addToCart(0);

  const product2 = await inventoryPage.getProductByIndex(1);
  await inventoryPage.addToCart(1);
  
  //4. Aller au panier
  await inventoryPage.goToShoppingLink();

  //5. Vérifier qu’on a bien deux produits dans le panier
  await expect(cartPage.isLoaded()).toBeVisible();
  await expect(cartPage.getCartItems()).toHaveCount(2);

  //6. Saisir les informations du client
  await cartPage.checkOut();
  await expect(checkoutPage.isLoaded()).toBeVisible();
  await checkoutPage.fillCustomerInfo({
    firstName: process.env.FIRST_NAME,
    lastName: process.env.LAST_NAME,
    postalCode: process.env.POSTAL_CODE});

  //7. Vérifiez que les prix des produits, sous-totaux, frais et total sont bons.
  await expect(checkoutO.isLoaded()).toBeVisible();
    // Vérifier les prix des produits
  await checkoutO.verifyProductPrice(product1.name, product1.price);
  await checkoutO.verifyProductPrice(product2.name, product2.price);
    // Vérifier les sous-totaux, frais et total
  await checkoutO.verifyCheckoutTotal(product1.price, product2.price);

  //8. Finaliser la commande
  await checkoutO.finish();

  //9. Vérifier que la commande est bien finalisée
  await expect(checkoutC.isLoaded()).toBeVisible();
  });