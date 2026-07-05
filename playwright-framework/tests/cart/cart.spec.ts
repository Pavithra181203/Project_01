import { test, expect } from '../../fixtures/base.fixture';

test.describe('Cart functionality - automationexercise.com', () => {
  test('should add a product from Products page and verify it in the cart', async ({
    productsPage,
    cartPage,
  }) => {
    await productsPage.open();
    await productsPage.addProductToCartByName('Blue Top');
    await productsPage.goToCartFromModal();

    await expect(cartPage.rowByProductName('Blue Top')).toBeVisible();
    const quantity = await cartPage.getProductQuantity('Blue Top');
    expect(quantity).toBe('1');
  });

  test('should remove a product from the cart', async ({ productsPage, cartPage }) => {
    await productsPage.open();
    await productsPage.addProductToCartByName('Blue Top');
    await productsPage.goToCartFromModal();

    await cartPage.removeProduct('Blue Top');
    await expect(cartPage.rowByProductName('Blue Top')).toHaveCount(0);
  });

  test('should proceed to checkout from the cart', async ({ productsPage, cartPage }) => {
    await productsPage.open();
    await productsPage.addProductToCartByName('Men Tshirt');
    await productsPage.goToCartFromModal();

    await cartPage.proceedToCheckout();
    // If not logged in, a modal prompts to register/login before checkout
    await expect(cartPage.registerLoginLinkInCheckoutModal).toBeVisible();
  });
});
