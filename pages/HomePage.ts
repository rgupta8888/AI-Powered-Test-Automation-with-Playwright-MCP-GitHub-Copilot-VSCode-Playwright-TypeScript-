import { Page } from '@playwright/test';
import { HomePageLocators } from '../locators/HomePageLocators';
import { URL } from '../config/constants';

export class HomePage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async navigate() {
    await this.page.goto(URL.HOME);
  }

  async searchForProduct(product: string) {
    await this.page.fill(HomePageLocators.searchInput, product);
    await this.page.click(HomePageLocators.searchButton);
  }
}
