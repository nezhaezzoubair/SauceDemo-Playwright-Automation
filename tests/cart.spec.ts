import test, { expect } from "@playwright/test";



test('TC_CART_01 - Add product to cart', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  const product = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });

  await product.locator('button').click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  await page.locator('.shopping_cart_link').click();
  await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
});



test('TC_CART_02 - Remove product from cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  const product = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });

  await product.locator('button').click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
  await expect(page.locator('.cart_item')).toHaveCount(0);
  await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
});



test('TC_CART_03 - Verify cart contents with multiple products', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  const backpack = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
  await backpack.locator('button').click();

  const bikeLight = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Bike Light' });
  await bikeLight.locator('button').click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
  await page.locator('.shopping_cart_link').click();
  await expect(page.locator('.cart_item')).toHaveCount(2);
  await expect(page.locator('.cart_item').filter({ hasText: 'Sauce Labs Backpack' })).toBeVisible();
  await expect(page.locator('.cart_item').filter({ hasText: 'Sauce Labs Bike Light' })).toBeVisible();
});
