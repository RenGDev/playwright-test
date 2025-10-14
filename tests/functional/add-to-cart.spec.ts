import { test, expect } from '@playwright/test';

test.describe('Adicionar produtos ao carrinho', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
  });

  test('Adicionar um produto', async ({ page }) => {
    await page.click('text=Add to cart', { timeout: 5000 });
    await page.click('.shopping_cart_link');
    await expect(page.locator('.cart_item')).toHaveCount(1);
  });

  test('Adicionar e remover produto', async ({ page }) => {
    await page.click('text=Add to cart');
    await page.click('text=Remove');
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });

  test('Verificar contagem de itens no carrinho', async ({ page }) => {
    const addButtons = await page.locator('text=Add to cart').all();
    for (let i = 0; i < 2; i++) await addButtons[i].click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
  });

});
