import { test, expect, Locator } from '@playwright/test';

test.describe('Login tests', () => {
  let emailInput: Locator;
  let passwordInput: Locator;
  let submitBtn: Locator

  test.beforeEach(async ({ page }) => {
    emailInput = page.getByTestId('cs-login-email').getByRole('textbox');
    passwordInput = page.getByTestId('cs-login-password').getByRole('textbox');
    submitBtn = page.getByTestId('cs-login-submit');
  });

  test.afterEach(async ({ page }) => {
    await page.close();
  });

  // Open the app and check title
  test('has title', async ({ page }) => {
    await page.goto('/login');

    // Expect a title to contain the text "City Services Portal".
    await expect(page).toHaveTitle('City Services Portal');
  });

  // Open the app and check the heading
  test('Check app heading', async ({ page }) => {
    await page.goto('/login');

    // Expect a heading to contain the text "City Services Login".
    await expect(page.locator('h1[data-testid="cs-login-title"]')).toHaveText(/City Services Login/);
  });

  test('login form is visible', async ({ page }) => {
    await page.goto('/login');

    // Expect all login elements are visible.
    await expect(emailInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
    await expect(submitBtn).toBeVisible();
  });

  test('login submit is accepted with valid user', async ({ page }) => {
    await page.goto('/login');

    await emailInput.fill('john@example.com');
    await passwordInput.fill('password123');
    await submitBtn.click();

    // Expect user is redirected to the dashboard.
    await expect(page).toHaveURL('/dashboard');
  });

  test('Login as Citizen', async ({ page }) => {
    await page.goto('http://localhost:5173/');

    // Enter email and password and click the login button
    await emailInput.fill('john@example.com');
    await passwordInput.fill('password123');
    await submitBtn.click();

    // Click on the user icon to open the user menu
    await page.locator('[data-testid="cs-user-menu-button"]').click();

    // Expects logged-in user to be Citizen.
    await expect(page.locator('ul[role="menu"]>li[tabindex="-1"]>div>div>span')).toHaveText('CITIZEN');
  });

  test('invalid login shows an error', async ({ page }) => {
    await page.goto('/login');

    // Login with empty email and password
    await submitBtn.click();

    // Expect an error is displayed
    await expect(emailInput).toHaveJSProperty('validationMessage', 'Please fill out this field.');
  });
});