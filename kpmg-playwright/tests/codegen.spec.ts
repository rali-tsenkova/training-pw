import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('textbox', { name: 'Email' }).fill('john@example.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('password123');
  await page.getByTestId('cs-login-submit').click();

  await expect(page.getByRole('heading', { name: /All Service Requests/ })).toBeVisible();
  await expect(page.getByTestId('cs-requests-category-94381da2-72c6-4727-b48f-d5fb38e9ce01').getByText('Roads & Infrastructure')).toBeVisible();
});

test('test new request', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('textbox', { name: 'Email' }).fill('john@example.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('password123');
  await page.getByTestId('cs-login-submit').click();
  await page.getByTestId('cs-app-header').getByTestId('cs-nav-new-request').click();
 //await page.getByTestId('cs-new-request-title').locator('label').click();
  await page.getByRole('textbox', { name: 'Request Title' }).fill('testreq');
  await page.getByRole('textbox', { name: 'Description' }).click();
  await page.getByRole('textbox', { name: 'Description' }).fill('a a a a a a a a a a a a aa lllllllllllllllllllll');
  await page.getByTestId('cs-new-request-category').click();
  await page.getByRole('option', { name: 'Waste Management' }).click();
  await page.getByRole('radio', { name: 'High' }).check();
  await page.getByTestId('cs-new-request-wizard-next').click();
  const step2Container = page.getByTestId('cs-new-request-step-2');
  await expect (step2Container.getByRole('heading', { name: 'Location Details', level: 6 })).toBeVisible();
});