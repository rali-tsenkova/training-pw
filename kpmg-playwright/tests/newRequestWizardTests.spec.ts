import { test, expect, Locator } from '@playwright/test';

test.describe('New Request Wizard tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.getByRole('textbox', { name: 'Email' }).fill('john@example.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('password123');
    await page.getByTestId('cs-login-submit').click();
  });

  test.afterEach(async ({ page }) => {
    await page.close();
  });

  // Check first step is completed
  test('first step is completed', async ({ page }) => {
    // Click on "New Request" button
    await page.getByTestId('cs-app-header').getByTestId('cs-nav-new-request').click();
    // Fill in all mandatory fields
    await page.getByRole('textbox', { name: 'Request Title' }).fill('testreq');
    await page.getByRole('textbox', { name: 'Description' }).click();
    await page.getByRole('textbox', { name: 'Description' }).fill('a a a a a a a a a a a a aa lllllllllllllllllllll');
    await page.getByTestId('cs-new-request-category').click();
    await page.getByRole('option', { name: 'Waste Management' }).click();
    await page.getByRole('radio', { name: 'High' }).check();
    await page.getByTestId('cs-new-request-wizard-next').click();

    // Assert first step is completed
    const step2Container = page.getByTestId('cs-new-request-step-2');
    await expect(step2Container.getByRole('heading', { name: 'Location Details', level: 6 })).toBeVisible();
  });

  // Check second step is completed
  test('second step is completed', async ({ page }) => {
    // Click on "New Request" button
    await page.getByTestId('cs-app-header').getByTestId('cs-nav-new-request').click();
    // Fill in all mandatory fields in step 1 and 2
    await page.getByRole('textbox', { name: 'Request Title' }).fill('testreq');
    await page.getByRole('textbox', { name: 'Description' }).click();
    await page.getByRole('textbox', { name: 'Description' }).fill('a a a a a a a a a a a a aa lllllllllllllllllllll');
    await page.getByTestId('cs-new-request-category').click();
    await page.getByRole('option', { name: 'Waste Management' }).click();
    await page.getByRole('radio', { name: 'High' }).check();
    await page.getByTestId('cs-new-request-wizard-next').click();

    await page.getByRole('textbox', { name: 'Street Address' }).click();
    await page.getByRole('textbox', { name: 'Street Address' }).fill('Saharov 10');
    await page.getByRole('textbox', { name: 'City' }).click();
    await page.getByRole('textbox', { name: 'City' }).fill('Sofia');
    await page.getByRole('textbox', { name: 'Postal Code' }).click();
    await page.getByRole('textbox', { name: 'Postal Code' }).fill('1000');
    await page.getByRole('textbox', { name: 'Location Description' }).click();
    await page.getByRole('textbox', { name: 'Location Description' }).fill('test123456');
    await page.getByTestId('cs-new-request-wizard-next').click();

    // Assert second step is completed
    const step3Container = page.getByTestId('cs-new-request-step-3');
    await expect(step3Container.getByRole('heading', { name: 'Contact Information', level: 6 })).toBeVisible();
  });
});