import { test, expect } from '@playwright/test';
import type {Locator} from '@playwright/test'

test('Add Sauce Labs Backpack to cart and proceed to checkout', async ({ page }) => {

  // 1. Navigate to SauceDemo
  await page.goto('https://www.saucedemo.com/');

  // 2. Login with standard_user
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Verify login was successful
  await expect(page).toHaveURL(/inventory.html/);

  // 3. Find the Sauce Labs Backpack product
  const backpack = page.getByText('Sauce Labs Backpack');

  // Verify the product is visible
  await expect(backpack).toBeVisible();

  // 4. Click Add to Cart
  // Locate the product container and click its Add to cart button
  const product = page.locator('.inventory_item').filter({
    hasText: 'Sauce Labs Backpack'
  });

  await product.getByRole('button', { name: 'Add to cart' }).click();

  // 5. Verify it was added to the cart
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  // 6. Go to checkout page
  await page.locator('[data-test="shopping-cart-link"]').click();

  await expect(page).toHaveURL(/cart.html/);

  await page.getByRole('button', { name: 'Checkout' }).click();

  // Verify checkout page
  await expect(page).toHaveURL(/checkout-step-one.html/);
});
