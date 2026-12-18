import test, { expect } from "@playwright/test";

test('TC_PROD_01 - Display product catalogue', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('.title')).toHaveText('Products');

  await expect(page.locator('.inventory_list')).toBeVisible();

});



test('TC_PROD_02 - Verify number of products', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  const products = page.locator('.inventory_item');
  await expect(products).toHaveCount(6);

});



test('TC_PROD_03 - Verify product information', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  const product = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
  await expect(product.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
  await expect(product.locator('.inventory_item_price')).toHaveText('$29.99');
  await expect(product.locator('.inventory_item_desc')).not.toBeEmpty();
  await expect(product.locator('.inventory_item_img img')).toBeVisible();

});


test('TC_PROD_04 - Sort products by price low to high', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
  const prices = page.locator('.inventory_item_price');
  await expect(prices.first()).toHaveText('$7.99');
  await expect(prices.last()).toHaveText('$49.99');

});



test('TC_PROD_05 - Sort products by price high to low', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="product-sort-container"]').selectOption('hilo');
  const prices = page.locator('.inventory_item_price');
  await expect(prices.first()).toHaveText('$49.99');
  await expect(prices.last()).toHaveText('$7.99');
});



test('TC_PROD_06 - Sort products by name A to Z', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="product-sort-container"]').selectOption('az');
  const productNames = page.locator('.inventory_item_name');
  await expect(productNames.first()).toHaveText('Sauce Labs Backpack');
  await expect(productNames.last()).toHaveText('Test.allTheThings() T-Shirt (Red)');
});



test('TC_PROD_07 - Sort products by name Z to A', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="product-sort-container"]').selectOption('za');
  const productNames = page.locator('.inventory_item_name');
  await expect(productNames.first()).toHaveText('Test.allTheThings() T-Shirt (Red)');
  await expect(productNames.last()).toHaveText('Sauce Labs Backpack');
});
