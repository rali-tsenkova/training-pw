import { test, expect, Locator } from '@playwright/test';

test.describe('Dashboard tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/login');
        await page.getByRole('textbox', { name: 'Email' }).fill('john@example.com');
        await page.getByRole('textbox', { name: 'Password' }).fill('password123');
        await page.getByTestId('cs-login-submit').click();
    });

    test.afterEach(async ({ page }) => {
        await page.close();
    });

    test('filter by Category shows only filtered requests', async ({ page }) => {

        // Click on the tripple dots after Category to open the filter
        const allRequestsList = page.getByTestId('cs-all-requests-grid');
        const categoryCell = allRequestsList.getByLabel('Category');
        const trippleDotsBtn = categoryCell.getByTestId('TripleDotsVerticalIcon');
        await categoryCell.hover();
        await expect(trippleDotsBtn).toBeVisible();
        await trippleDotsBtn.click();

        // Select filter options - filter by category containing "waste"
        await page.getByRole('menuitem', { name: 'Filter' }).click();
        await page.getByRole('textbox', { name: 'Value' }).click();
        await page.getByRole('textbox', { name: 'Value' }).fill('Waste Management');
        await page.getByRole('textbox', { name: 'Value' }).press('Enter');
        await page.getByRole('button', { name: 'Show Filters' }).click();

        // Check all displayed requests have category waste
        const categories = await page
            .locator('[data-field="category"]')
            .allTextContents();

        expect(categories.length).toBeGreaterThan(0);

        for (let i=1; i<categories.length; i++) {
            expect(categories[i]?.trim()).toBe('Waste Management');
        }
    });

    test('filter by Status shows only filtered requests', async ({ page }) => {

        // Click on the tripple dots after Status to open the filter
        const allRequestsList = page.getByTestId('cs-all-requests-grid');
        const statusCell = allRequestsList.getByLabel('Status');
        const trippleDotsBtn = statusCell.getByTestId('TripleDotsVerticalIcon');
        await statusCell.hover();
        await expect(trippleDotsBtn).toBeVisible();
        await trippleDotsBtn.click();

        // Select filter options - filter by status containing "Resolved"
        await page.getByRole('menuitem', { name: 'Filter' }).click();
        await page.getByRole('textbox', { name: 'Value' }).click();
        await page.getByRole('textbox', { name: 'Value' }).fill('Resolved');
        await page.getByRole('textbox', { name: 'Value' }).press('Enter');
        await page.getByRole('button', { name: 'Show Filters' }).click();

        // Check all displayed requests have status Resolved
        const statuses = await page
            .locator('[data-field="status"]')
            .allTextContents();

        expect(statuses.length).toBeGreaterThan(0);

        for (let i=1; i<statuses.length; i++) {
            expect(statuses[i]?.trim()).toBe('Resolved');
        }
    });
});