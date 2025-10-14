import { test, expect } from '@playwright/test';

test.describe('Checkout', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await page.click('text=Add to cart');
    await page.click('.shopping_cart_link');
  });

  test('Caminho feliz - finalizar compra', async ({ page }) => {
    await page.click('#checkout');
    await page.fill('#first-name', 'Lorenzo');
    await page.fill('#last-name', 'Gonçalves');
    await page.fill('#postal-code', '12345');
    await page.click('#continue');
    await page.click('#finish');
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  });

  test('Erro - campos obrigatórios vazios', async ({ page }) => {
    await page.click('#checkout');
    await page.click('#continue');
    await expect(page.locator('.error-message-container')).toContainText('Error: First Name is required');
  });

  test('Erro - cancelar checkout', async ({ page }) => {
    await page.click('#checkout');
    await page.fill('#first-name', 'Teste');
    await page.click('#cancel');
    await expect(page).toHaveURL(/cart.html/);
  });

});
