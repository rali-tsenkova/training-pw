import { expect, test } from '@playwright/test';
import { uniqueTitle, submitRequest } from '../helpers/requests';
import { loginAs } from '../helpers/auth';

// SCENARIO.md, step 2: write these tests. Replace each test.fixme with test and fill in the body.
// You may split them into several files (one per feature) and rename them; keep them in tests/scenario/.

test.describe('Login', () => {
  test('shows an error for a wrong password and stays on the login page', async ({ page }) => {
    await page.goto('/login');
    await page.getByRole('textbox', { name: 'Email' }).fill('john@example.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('123456');
    await page.getByTestId('cs-login-submit').click();

    await expect(page.getByText('Invalid email or password'),).toBeVisible();
    await expect(page).toHaveURL('/login');
  });
});

test.describe('New request wizard', () => {
  test('keeps the citizen on step 1 when the title is too short', async ({ page }) => {
    await loginAs(page, 'Citizen');
    await page.getByTestId('cs-app-header').getByTestId('cs-nav-new-request').click();

    await page.getByRole('textbox', { name: 'Request Title' }).fill("123");

    await expect(page.getByTestId('cs-new-request-error-title'),).toHaveText('Title must be at least 5 characters');
    await expect(page.getByTestId('cs-new-request-step-1')).toBeVisible();
  });
});

test.describe('My Requests', () => {

  test('shows a newly submitted request as Submitted', async ({ page }) => {
    // Login as Citizen and submit a new request
    await loginAs(page, 'Citizen');

    const title = uniqueTitle('Test request');
    await submitRequest(page, title);

    await expect(page.getByTestId('cs-submit-success')).toBeVisible();

    const matchingRows = page.getByRole('row').filter({ hasText: title });

    await expect(matchingRows).toHaveCount(1);
    await expect(matchingRows).toContainText('Submitted');
  });

  test('opens the details of a request from the list', async ({ page }) => {
    await loginAs(page, 'Citizen');

    const title = uniqueTitle('Test request');
    await submitRequest(page, title);

    const matchingRows = page.getByRole('row').filter({ hasText: title });
    await matchingRows.getByText(title).click();

    await expect(page.getByRole('heading', { name: title, level: 5 })).toBeVisible();
  });
});
