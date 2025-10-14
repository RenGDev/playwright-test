import { test, expect } from '@playwright/test';

test.describe('Filtro e Ordenação de Produtos', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
  });

  test('Ordenar produtos de A a Z', async ({ page }) => {
    await page.selectOption('.product_sort_container', 'az');
    const firstItem = await page.locator('.inventory_item_name').first().innerText();
    expect(firstItem).toBe('Sauce Labs Backpack');
  });

  test('Ordenar produtos de Z a A', async ({ page }) => {
    await page.selectOption('.product_sort_container', 'za');
    const firstItem = await page.locator('.inventory_item_name').first().innerText();
    expect(firstItem).toBe('Test.allTheThings() T-Shirt (Red)');
  });

  test('Ordenar produtos por preço (baixo para alto)', async ({ page }) => {
    await page.selectOption('.product_sort_container', 'lohi');
    const prices = await page.locator('.inventory_item_price').allInnerTexts();
    const sorted = [...prices].sort((a, b) => parseFloat(a.slice(1)) - parseFloat(b.slice(1)));
    expect(prices).toEqual(sorted);
  });

});
