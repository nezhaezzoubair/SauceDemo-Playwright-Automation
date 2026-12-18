
import { test, expect } from '@playwright/test';

test('TC_CHECKOUT_01 - Access checkout information page', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  const product = page.locator('.inventory_item')
    .filter({ hasText: 'Sauce Labs Backpack' });
  await product.locator('button').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();
  await expect(page).toHaveURL(/checkout-step-one.html/);
  await expect(page.locator('.title')).toHaveText('Checkout: Your Information');
});




test('TC_CHECKOUT_02 - Submit checkout information', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  const product = page.locator('.inventory_item')
    .filter({ hasText: 'Sauce Labs Backpack' });
  await product.locator('button').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').fill('Nezha');
  await page.locator('[data-test="lastName"]').fill('Test');
  await page.locator('[data-test="postalCode"]').fill('40000');
  await page.locator('[data-test="continue"]').click();
  await expect(page).toHaveURL(/checkout-step-two.html/);
  await expect(page.locator('.title')).toHaveText('Checkout: Overview');
});



test('TC_CHECKOUT_03 - Verify order summary', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  const product = page.locator('.inventory_item')
    .filter({ hasText: 'Sauce Labs Backpack' });
  await product.locator('button').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').fill('Nezha');
  await page.locator('[data-test="lastName"]').fill('Test');
  await page.locator('[data-test="postalCode"]').fill('40000');
  await page.locator('[data-test="continue"]').click();
  await expect(page.locator('.inventory_item_name'))
    .toHaveText('Sauce Labs Backpack');

  await expect(page.locator('.inventory_item_price'))
    .toHaveText('$29.99');
  await expect(page.locator('.summary_subtotal_label'))
    .toHaveText('Item total: $29.99');
});




test('TC_CHECKOUT_04 - Complete order successfully', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  const product = page.locator('.inventory_item')
    .filter({ hasText: 'Sauce Labs Backpack' });
  await product.locator('button').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').fill('Nezha');
  await page.locator('[data-test="lastName"]').fill('Test');
  await page.locator('[data-test="postalCode"]').fill('40000');
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();
  await expect(page).toHaveURL(/checkout-complete.html/);
  await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');
  await expect(page.locator('.complete-text'))
    .toBeVisible();
});
