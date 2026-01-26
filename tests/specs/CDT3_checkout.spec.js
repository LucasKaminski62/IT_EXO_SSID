import { test, expect } from '../fixtures/login';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import { BasePage } from '../pages/BasePage';

test('Checkout de deux produits', async ({ loggedInUser }) => {
  const { inventoryPage, page } = loggedInUser;
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const checkoutO = new CheckoutOverviewPage(page);
  const checkoutC = new CheckoutCompletePage(page);
  const basePage = new BasePage(page);

  //1. Se connecter avec le compte standard (via fixture loggedInUser)
  
  //2. Trier la liste du plus cher au moins cher
  await inventoryPage.sortBy('hilo');

  //3. Ajouter les deux premiers produits au panier
    // Récupérer les prix et noms des produits ajoutés pour vérification future
  const product1 = await inventoryPage.getProductByIndex(0);    
  await inventoryPage.addToCart(0);

  const product2 = await inventoryPage.getProductByIndex(1);
  await inventoryPage.addToCart(1);
  
  //4. Aller au panier
  await basePage.goToShoppingCart();

  //5. Vérifier qu’on a bien deux produits dans le panier
  await cartPage.isLoaded();
  await expect(cartPage.getCartItems()).toHaveCount(2);

  //6. Saisir les informations du client
  await cartPage.checkOut();
  await checkoutPage.isLoaded();
  await checkoutPage.fillCustomerInfo(
    process.env.FIRST_NAME,
    process.env.LAST_NAME,
    process.env.POSTAL_CODE
  );

  //7. Vérifiez que les prix des produits, sous-totaux, frais et total sont bons.
  await checkoutO.isLoaded();
    // Vérifier les prix des produits
  await checkoutO.verifyProductPrice(product1.name, product1.price);
  await checkoutO.verifyProductPrice(product2.name, product2.price);
    // Vérifier les sous-totaux, frais et total
  await checkoutO.verifyCheckoutTotal(product1.price, product2.price);

  //8. Finaliser la commande
  await checkoutO.finish();

  //9. Vérifier que la commande est bien finalisée
  await checkoutC.isLoaded();
  });