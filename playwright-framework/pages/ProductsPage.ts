import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly pageTitle: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly allProductCards: Locator;
  readonly searchedProductsTitle: Locator;
  readonly continueShoppingButton: Locator;
  readonly viewCartLinkInModal: Locator;
  readonly cartModal: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('h2.title.text-center', { hasText: 'All Products' });
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.allProductCards = page.locator('.features_items .product-image-wrapper');
    this.searchedProductsTitle = page.locator('h2.title.text-center', { hasText: 'Searched Products' });
    this.cartModal = page.locator('#cartModal');
    this.continueShoppingButton = page.locator('#cartModal button', { hasText: 'Continue Shopping' });
    this.viewCartLinkInModal = page.locator('#cartModal a', { hasText: 'View Cart' });
  }

  async open(): Promise<void> {
    await this.goto('/products');
  }

  async searchProduct(productName: string): Promise<void> {
    await this.fill(this.searchInput, productName);
    await this.click(this.searchButton);
  }

  productCardByName(name: string): Locator {
    return this.page.locator('.product-image-wrapper', {
      has: this.page.locator('p', { hasText: name }),
    });
  }

  async addProductToCartByName(name: string): Promise<void> {
    const card = this.productCardByName(name);
    await card.hover();
    await this.click(card.locator('a.add-to-cart').first());
  }

  async addProductToCartByIndex(index: number): Promise<void> {
    const card = this.allProductCards.nth(index);
    await card.hover();
    await this.click(card.locator('a.add-to-cart').first());
  }

  async continueShopping(): Promise<void> {
    await this.click(this.continueShoppingButton);
  }

  async goToCartFromModal(): Promise<void> {
    await this.click(this.viewCartLinkInModal);
  }

  async viewProductByIndex(index: number): Promise<void> {
    await this.click(this.allProductCards.nth(index).locator('a', { hasText: 'View Product' }));
  }

  async getProductCount(): Promise<number> {
    return this.allProductCards.count();
  }
}
