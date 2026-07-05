import { test, expect } from '../../fixtures/base.fixture';

test.describe('Products page - automationexercise.com', () => {
  test.beforeEach(async ({ productsPage }) => {
    await productsPage.open();
  });

  test('should display the products list', async ({ productsPage }) => {
    await expect(productsPage.pageTitle).toBeVisible();
    const count = await productsPage.getProductCount();
    expect(count).toBeGreaterThan(0);
  });

  test('should search for a product and show matching results', async ({ productsPage }) => {
    await productsPage.searchProduct('Dress');
    await expect(productsPage.searchedProductsTitle).toBeVisible();
    const count = await productsPage.getProductCount();
    expect(count).toBeGreaterThan(0);
  });

  test('should add a product to the cart and go to cart page', async ({ productsPage, cartPage }) => {
    await productsPage.addProductToCartByIndex(0);
    await expect(productsPage.cartModal).toBeVisible();
    await productsPage.goToCartFromModal();
    await cartPage.waitForUrl(/view_cart/);
    const itemCount = await cartPage.getItemCount();
    expect(itemCount).toBeGreaterThan(0);
  });
});
