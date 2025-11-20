import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';

test('Search and verify T-shirt', async ({ page }) => {
  const homePage = new HomePage(page);
  const searchResultsPage = new SearchResultsPage(page);

  // 1. Navigate and open browser
  await homePage.navigate();

  // 2. Search for "T-shirt"
  await homePage.searchForProduct('T-shirt');

  // 3. Verify "Faded Short Sleeve T-shirts" in the list
  const productName = 'Faded Short Sleeve T-shirts';
  const isVisible = await searchResultsPage.isProductVisible(productName);
  expect(isVisible).toBeTruthy();

  // 4. Print the price of "Faded Short Sleeve T-shirts"
  const price = await searchResultsPage.getProductPrice(productName);
  console.log(`Price of ${productName}: ${price}`);
});
