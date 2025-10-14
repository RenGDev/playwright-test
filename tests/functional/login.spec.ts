import { test, expect } from '@playwright/test';

test.describe('Login Tests', () => {

  test('Caminho feliz - login válido', async ({ page }) => {
    await page.goto('/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page).toHaveURL(/inventory.html/);
  });

  test('Erro com senha incorreta', async ({ page }) => {
    await page.goto('/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'wrong_password');
    await page.click('#login-button');
    await expect(page.locator('.error-message-container')).toContainText('Epic sadface');
  });

  test('Erro com usuário vazio', async ({ page }) => {
    await page.goto('/');
    await page.click('#login-button');
    await expect(page.locator('.error-message-container')).toContainText('Username is required');
  });

});
