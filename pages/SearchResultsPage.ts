import { Page } from '@playwright/test';
import { SearchResultsPageLocators } from '../locators/SearchResultsPageLocators';

export class SearchResultsPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async isProductVisible(productName: string): Promise<boolean> {
    return await this.page.isVisible(SearchResultsPageLocators.productName(productName));
  }

  async getProductPrice(productName: string): Promise<string | null> {
    const productLocator = this.page.locator(SearchResultsPageLocators.productContainerByName(productName));
    const priceLocator = productLocator.locator(SearchResultsPageLocators.productPrice);
    if (await priceLocator.count() > 0) {
      return await priceLocator.first().textContent();
    }
    return null;
  }
}
