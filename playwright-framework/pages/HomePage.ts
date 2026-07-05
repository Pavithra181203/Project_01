import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly logo: Locator;
  readonly productsNavLink: Locator;
  readonly cartNavLink: Locator;
  readonly signupLoginNavLink: Locator;
  readonly testCasesNavLink: Locator;
  readonly apiTestingNavLink: Locator;
  readonly contactUsNavLink: Locator;
  readonly featuredItemsHeading: Locator;
  readonly subscribeEmailInput: Locator;
  readonly subscribeButton: Locator;
  readonly subscribeSuccessMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.logo = page.locator('img[alt="Website for automation practice"]');
    this.productsNavLink = page.locator('a[href="/products"]');
    this.cartNavLink = page.locator('a[href="/view_cart"]');
    this.signupLoginNavLink = page.locator('a[href="/login"]');
    this.testCasesNavLink = page.locator('a[href="/test_cases"]');
    this.apiTestingNavLink = page.locator('a[href="/api_list"]');
    this.contactUsNavLink = page.locator('a[href="/contact_us"]');
    this.featuredItemsHeading = page.locator('h2.title.text-center', { hasText: 'Features Items' });
    this.subscribeEmailInput = page.locator('#susbscribe_email');
    this.subscribeButton = page.locator('#subscribe');
    this.subscribeSuccessMessage = page.locator('#success-subscribe');
  }

  async open(): Promise<void> {
    await this.goto('/');
  }

  async goToProducts(): Promise<void> {
    await this.click(this.productsNavLink);
  }

  async goToCart(): Promise<void> {
    await this.click(this.cartNavLink);
  }

  async goToSignupLogin(): Promise<void> {
    await this.click(this.signupLoginNavLink);
  }

  async subscribe(email: string): Promise<void> {
    await this.scrollIntoView(this.subscribeEmailInput);
    await this.fill(this.subscribeEmailInput, email);
    await this.click(this.subscribeButton);
  }

  // "Add to cart" button for a product card, by product id (visible on hover)
  productAddToCartById(productId: string): Locator {
    return this.page.locator(
      `div.product-image-wrapper:has(a[href="/product_details/${productId}"]) a.add-to-cart`
    );
  }

  productViewById(productId: string): Locator {
    return this.page.locator(`a[href="/product_details/${productId}"]`).first();
  }
}
