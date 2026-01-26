import { test, expect } from '../fixtures/login';
import { InventoryDetailsPage } from '../pages/InventoryDetailsPage';
import { CartPage } from '../pages/CartPage';
import { BasePage } from '../pages/BasePage';

test('Vérifier la fiche produit', async ({ loggedInUser }) => {
  const { inventoryPage, page } = loggedInUser;
  const inventoryDetailsPage = new InventoryDetailsPage(page);
  const cartPage = new CartPage(page);
  const basePage = new BasePage(page);

  //1. Se connecter avec le compte standard (via fixture loggedInUser)
  
  //2. Aller sur la fiche produit du 2nd produit
  const InventoryItem = await inventoryPage.getProductByIndex(2);
  await inventoryPage.goToInventoryDetails(2);

  //3. Vérifier que les principaux éléments de la fiche produit sont bien affichés
  await inventoryDetailsPage.isLoaded(InventoryItem.name);
  await inventoryDetailsPage.verifyElementsAreVisible();

  //4. Ajouter le produit au panier
  await inventoryDetailsPage.addToCart();

  //5. Vérifier que l'icône du panier indique bien qu'il y a un produit dans le panier
  await basePage.verifyCartBadgeCount(1);

  //6. Aller au panier
  await basePage.goToShoppingCart();

  //7. Vérifier qu’on a bien un produit dans le panier
  await cartPage.isLoaded();
  await expect(cartPage.getCartItems()).toHaveCount(1);
});