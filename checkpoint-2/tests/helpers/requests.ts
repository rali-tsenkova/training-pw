import { type Page, test } from '@playwright/test';

/**
 * A title no other test (or earlier run) has used, so tests never find each other's data.
 * Example: uniqueTitle('Broken street light') -> "Broken street light mj3k2x1a-0"
 */
export function uniqueTitle(prefix = 'Test request'): string {
  return `${prefix} ${Date.now().toString(36)}-${test.info().workerIndex}`;
}

/**
 * TODO (SCENARIO.md, step 1): submit a valid service request through the New Request wizard.
 * The citizen must already be logged in. When the function returns, the request is saved.
 *
 * Hints:
 * - Open the wizard with the "New Request" link in the header. It has 5 steps; "Next" moves on, the last step has "Submit Request".
 * - Description: at least 30 characters, or the portal refuses to submit.
 * - Category is a Material UI select: click the combobox, then the option (as in session 16).
 * - Step 4 needs the "I agree to the terms and conditions" checkbox.
 * - "Saved" means you SEE it: the success message, then the redirect to /citizen/requests.
 */
export async function submitRequest(page: Page, title: string): Promise<void> {
  // Click on "New Request" button
  await page.getByTestId('cs-app-header').getByTestId('cs-nav-new-request').click();
  // Fill in firs step
  await page.getByRole('textbox', { name: 'Request Title' }).fill(title);
  await page.getByRole('textbox', { name: 'Description' }).click();
  const description = "test ".repeat(11);
  await page.getByRole('textbox', { name: 'Description' }).fill(description);
  await page.getByTestId('cs-new-request-category').click();
  await page.getByRole('option', { name: 'Waste Management' }).click();
  await page.getByRole('radio', { name: 'High' }).check();
  await page.getByTestId('cs-new-request-wizard-next').click();

  // Fill in second step
  await page.getByRole('textbox', { name: 'Street Address' }).click();
  await page.getByRole('textbox', { name: 'Street Address' }).fill('Saharov 10');
  await page.getByRole('textbox', { name: 'City' }).click();
  await page.getByRole('textbox', { name: 'City' }).fill('Sofia');
  await page.getByRole('textbox', { name: 'Postal Code' }).click();
  await page.getByRole('textbox', { name: 'Postal Code' }).fill('1000');
  await page.getByRole('textbox', { name: 'Location Description' }).click();
  await page.getByRole('textbox', { name: 'Location Description' }).fill('test123456');
  await page.getByTestId('cs-new-request-wizard-next').click();

  // Fill in third step
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('citizen@example.com');
  await page.getByRole('textbox', { name: 'Email' }).press('Tab');
  await page.getByRole('textbox', { name: 'Phone' }).fill('123456789');
  await page.getByTestId('cs-new-request-wizard-next').click();

  // Fill in fourth step
  await page.getByRole('checkbox', { name: 'Agree to terms and conditions' }).check();
  await page.getByTestId('cs-new-request-wizard-next').click();

  // Fill in fifth step - Submit form
  await page.getByTestId('cs-new-request-wizard-submit').click();
}
