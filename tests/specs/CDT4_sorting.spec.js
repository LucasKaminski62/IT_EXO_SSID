import { test } from '../fixtures/login';

test('Vérification du tri des produits', async ({ loggedInUser }) => {
  const { inventoryPage } = loggedInUser;

  //1. Se connecter avec le compte standard (via fixture loggedInUser)
  
  //2. Trier la liste de produits du plus cher au moins cher
  await inventoryPage.sortBy('hilo');

  //3. Vérifier que les produits sont triés dans le bon sens
  await inventoryPage.verifyPriceSorted('hilo');

  //4. Trier la liste de produits du moins cher au plus cher
  await inventoryPage.sortBy('lohi');

  //5. Vérifier que les produits sont triés dans le bon sens
  await inventoryPage.verifyPriceSorted('lohi');
});