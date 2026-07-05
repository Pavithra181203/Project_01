import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly cartTable: Locator;
  readonly cartRows: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly emptyCartMessage: Locator;
  readonly registerLoginLinkInCheckoutModal: Locator;

  constructor(page: Page) {
    super(page);
    this.cartTable = page.locator('#cart_info_table');
    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.proceedToCheckoutButton = page.locator('a.check_out', { hasText: 'Proceed To Checkout' });
    this.emptyCartMessage = page.locator('#empty_cart', { hasText: 'Cart is empty!' });
    this.registerLoginLinkInCheckoutModal = page.locator('#checkoutModal a', { hasText: 'Register / Login' });
  }

  async open(): Promise<void> {
    await this.goto('/view_cart');
  }

  rowByProductName(name: string): Locator {
    return this.cartRows.filter({ has: this.page.locator('.cart_description', { hasText: name }) });
  }

  async getProductQuantity(name: string): Promise<string> {
    return this.getText(this.rowByProductName(name).locator('.cart_quantity button'));
  }

  async getProductPrice(name: string): Promise<string> {
    return this.getText(this.rowByProductName(name).locator('.cart_price p'));
  }

  async getProductTotal(name: string): Promise<string> {
    return this.getText(this.rowByProductName(name).locator('.cart_total_price'));
  }

  async removeProduct(name: string): Promise<void> {
    await this.click(this.rowByProductName(name).locator('.cart_quantity_delete'));
  }

  async proceedToCheckout(): Promise<void> {
    await this.click(this.proceedToCheckoutButton);
  }

  async getItemCount(): Promise<number> {
    return this.cartRows.count();
  }

  async isCartEmpty(): Promise<boolean> {
    return this.isVisible(this.emptyCartMessage);
  }
}
