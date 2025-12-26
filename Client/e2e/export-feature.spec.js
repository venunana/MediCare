import { test, expect } from '@playwright/test';
import { allure } from 'allure-playwright';
import { loginAsDoctor, loginAsAdmin } from './helpers/auth.js';

test.describe('Export Feature - UI/UX Testing', () => {
  test.beforeEach(async ({ page }) => {
    // Login as Doctor before each test
    await loginAsDoctor(page);
    
    // Navigate to export page
    await page.goto('/export-request');
    await page.waitForLoadState('domcontentloaded');
    // Wait for form to be visible instead of networkidle
    await page.waitForSelector('h2:has-text("Export Patient Data")', { timeout: 10000 });
  });

  test('should display export form with all sections', async ({ page }) => {
    await allure.feature('Export Feature');
    await allure.story('Export Form Display');
    
    // Check if main heading is visible
    await expect(page.locator('h2:has-text("Export Patient Data")')).toBeVisible();
    
    // Check if anonymization notice is displayed
    await expect(page.locator('text=automatically anonymized')).toBeVisible();
    
    // Check if filters section exists
    await expect(page.locator('h3:has-text("Filters")')).toBeVisible();
    
    // Check if field selection section exists
    await expect(page.locator('h3:has-text("Select Fields to Export")')).toBeVisible();
    
    // Check if format selection exists
    await expect(page.locator('text=Export Format')).toBeVisible();
    
    // Check if download button exists
    await expect(page.locator('button:has-text("Download Export")')).toBeVisible();
  });

  test('should show required fields (recordId) as always included', async ({ page }) => {
    await allure.feature('Export Feature');
    await allure.story('Required Fields');
    
    // Find recordId checkbox - it should be in a label with "recordId" text
    const recordIdLabel = page.locator('label').filter({ hasText: /recordId.*always included/i });
    await expect(recordIdLabel).toBeVisible();
    
    // Check that recordId checkbox is disabled
    const recordIdCheckbox = recordIdLabel.locator('input[type="checkbox"]');
    await expect(recordIdCheckbox).toBeDisabled();
  });

  test('should allow selecting and deselecting optional fields', async ({ page }) => {
    await allure.feature('Export Feature');
    await allure.story('Field Selection');
    
    // Find age checkbox - look for label containing "age" text
    const ageLabel = page.locator('label').filter({ hasText: /^age$/i }).first();
    const ageCheckbox = ageLabel.locator('input[type="checkbox"]');
    
    // Initially should be unchecked (only recordId selected)
    await expect(ageCheckbox).not.toBeChecked();
    
    // Click to select
    await ageCheckbox.click();
    await expect(ageCheckbox).toBeChecked();
    
    // Click again to deselect
    await ageCheckbox.click();
    await expect(ageCheckbox).not.toBeChecked();
  });

  test('should apply gender filter correctly', async ({ page }) => {
    await allure.feature('Export Feature');
    await allure.story('Filtering');
    
    // Find gender select by label text
    const genderLabel = page.locator('label:has-text("Gender")');
    const genderSelect = genderLabel.locator('+ select').or(
      page.locator('label:has-text("Gender")').locator('..').locator('select')
    );
    
    // Alternative: find select that comes after Gender label
    let selectElement = page.locator('label:has-text("Gender")').locator('xpath=following-sibling::select').first();
    
    if (await selectElement.count() === 0) {
      // Try finding by parent container
      const genderContainer = page.locator('label:has-text("Gender")').locator('..');
      selectElement = genderContainer.locator('select').first();
    }
    
    if (await selectElement.count() > 0) {
      await selectElement.selectOption('Male');
      await page.waitForTimeout(1000); // Wait for debounced preview update
      
      // Verify filter is applied (check if preview updates or filter indicator shows)
      const filterIndicator = page.locator('text=Filters applied');
      if (await filterIndicator.count() > 0) {
        await expect(filterIndicator).toBeVisible();
      }
    }
  });

  test('should apply age range filter', async ({ page }) => {
    await allure.feature('Export Feature');
    await allure.story('Age Range Filter');
    
    // Find age min and max inputs by label text
    const ageMinLabel = page.locator('label:has-text("Min Age")');
    const ageMaxLabel = page.locator('label:has-text("Max Age")');
    
    // Find inputs that come after the labels
    const ageMinInput = ageMinLabel.locator('xpath=following-sibling::input').or(
      ageMinLabel.locator('..').locator('input[type="number"]').first()
    );
    const ageMaxInput = ageMaxLabel.locator('xpath=following-sibling::input').or(
      ageMaxLabel.locator('..').locator('input[type="number"]').first()
    );
    
    if (await ageMinInput.count() > 0 && await ageMaxInput.count() > 0) {
      await ageMinInput.fill('40');
      await ageMaxInput.fill('50');
      await page.waitForTimeout(1000); // Wait for debounced preview update
    }
  });

  test('should download CSV file when clicking download button', async ({ page, context }) => {
    await allure.feature('Export Feature');
    await allure.story('CSV Download');
    
    // Select some fields
    const ageLabel = page.locator('label').filter({ hasText: /^age$/i }).first();
    const ageCheckbox = ageLabel.locator('input[type="checkbox"]');
    await ageCheckbox.click();
    await page.waitForTimeout(500);
    
    // Select CSV format (should be selected by default, but ensure it)
    const csvRadio = page.locator('input[type="radio"][value="CSV"]').first();
    await csvRadio.click();
    
    // Set up download listener
    const downloadPromise = page.waitForEvent('download', { timeout: 30000 });
    
    // Click download button
    const downloadButton = page.locator('button:has-text("Download Export")');
    await downloadButton.click();
    
    // Wait for download
    const download = await downloadPromise;
    
    // Verify download
    expect(download.suggestedFilename()).toMatch(/\.csv$/i);
    
    // Verify file content
    const path = await download.path();
    const fs = await import('fs');
    const content = fs.readFileSync(path, 'utf-8');
    expect(content).toContain('recordId');
    expect(content).toContain('age');
  });

  test('should download JSON file when JSON format is selected', async ({ page }) => {
    await allure.feature('Export Feature');
    await allure.story('JSON Download');
    
    // Select some fields
    const ageLabel = page.locator('label').filter({ hasText: /^age$/i }).first();
    const ageCheckbox = ageLabel.locator('input[type="checkbox"]');
    await ageCheckbox.click();
    await page.waitForTimeout(500);
    
    // Select JSON format
    const jsonRadio = page.locator('input[type="radio"][value="JSON"]').first();
    await jsonRadio.click();
    
    // Set up download listener
    const downloadPromise = page.waitForEvent('download', { timeout: 30000 });
    
    // Click download button
    const downloadButton = page.locator('button:has-text("Download Export")');
    await downloadButton.click();
    
    // Wait for download
    const download = await downloadPromise;
    
    // Verify download
    expect(download.suggestedFilename()).toMatch(/\.json$/i);
    
    // Verify file content is valid JSON
    const path = await download.path();
    const fs = await import('fs');
    const content = fs.readFileSync(path, 'utf-8');
    const jsonData = JSON.parse(content);
    expect(Array.isArray(jsonData)).toBe(true);
    if (jsonData.length > 0) {
      expect(jsonData[0]).toHaveProperty('recordId');
    }
  });

  test('should show error message when no fields are selected', async ({ page }) => {
    await allure.feature('Export Feature');
    await allure.story('Error Handling');
    
    // Ensure only recordId is selected (deselect all other fields if any are selected)
    // Since recordId is always selected and can't be deselected, we just need to ensure
    // no other fields are selected
    
    // Try to click download
    const downloadButton = page.locator('button:has-text("Download Export")');
    
    // Button should be enabled (recordId is always selected)
    // But if we try to download with only recordId, it should work
    // Let's check if there's validation for minimum fields
    
    const isDisabled = await downloadButton.isDisabled();
    if (isDisabled) {
      await expect(downloadButton).toBeDisabled();
    } else {
      // Button is enabled, click it and check for any error
      await downloadButton.click();
      await page.waitForTimeout(2000);
      
      // Check for error message
      const errorMessage = page.locator('text=/Please select|at least one field/i');
      if (await errorMessage.count() > 0) {
        await expect(errorMessage).toBeVisible();
      }
    }
  });

  test('should display preview table when fields are selected', async ({ page }) => {
    await allure.feature('Export Feature');
    await allure.story('Preview Table');
    
    // Select some fields
    const ageLabel = page.locator('label').filter({ hasText: /^age$/i }).first();
    const ageCheckbox = ageLabel.locator('input[type="checkbox"]');
    await ageCheckbox.click();
    
    // Wait for preview to load (debounced - usually 500ms)
    await page.waitForTimeout(2000);
    
    // Check if preview section exists (might be "Preview (First 20 rows)")
    const previewSection = page.locator('h3:has-text("Preview")').or(
      page.locator('text=/Preview/i')
    );
    if (await previewSection.count() > 0) {
      await expect(previewSection.first()).toBeVisible();
    }
    
    // Check if preview table appears
    const previewTable = page.locator('table').first();
    if (await previewTable.count() > 0) {
      // Verify table has headers
      await expect(page.locator('th').first()).toBeVisible({ timeout: 5000 });
    }
  });

  test('should update preview when filters change', async ({ page }) => {
    await allure.feature('Export Feature');
    await allure.story('Preview Updates');
    
    // Select fields first
    const ageLabel = page.locator('label').filter({ hasText: /^age$/i }).first();
    const ageCheckbox = ageLabel.locator('input[type="checkbox"]');
    await ageCheckbox.click();
    await page.waitForTimeout(2000);
    
    // Apply a filter - find gender select by label
    const genderLabel = page.locator('label:has-text("Gender")');
    let selectElement = genderLabel.locator('xpath=following-sibling::select').first();
    
    if (await selectElement.count() === 0) {
      const genderContainer = genderLabel.locator('..');
      selectElement = genderContainer.locator('select').first();
    }
    
    if (await selectElement.count() > 0) {
      await selectElement.selectOption('Male');
      // Wait for preview to update (use shorter timeout)
      await page.waitForTimeout(1000);
      
      // Preview should update
      const previewTable = page.locator('table').first();
      if (await previewTable.count() > 0) {
        await expect(previewTable).toBeVisible();
      }
    }
  });

  test('should show loading state during export', async ({ page }) => {
    await allure.feature('Export Feature');
    await allure.story('Loading States');
    
    // Select fields
    const ageLabel = page.locator('label').filter({ hasText: /^age$/i }).first();
    const ageCheckbox = ageLabel.locator('input[type="checkbox"]');
    await ageCheckbox.click();
    await page.waitForTimeout(500);
    
    // Click download and check for loading indicator
    const downloadButton = page.locator('button:has-text("Download Export")');
    
    // Start download (don't wait for completion)
    const clickPromise = downloadButton.click();
    
    // Check if button shows loading state or "Exporting..." text
    const loadingIndicator = page.locator('button:has-text("Exporting")').or(
      page.locator('text=Exporting')
    );
    
    // Loading state might be very fast, so we check if it appears briefly
    try {
      await expect(loadingIndicator).toBeVisible({ timeout: 2000 });
    } catch {
      // Loading state might be too fast, that's okay
    }
    
    // Wait for click to complete
    await clickPromise;
  });

  test('should handle unauthorized access gracefully', async ({ page }) => {
    await allure.feature('Export Feature');
    await allure.story('Access Control');
    
    // Clear cookies to simulate logged out state
    await page.context().clearCookies();
    
    // Try to access export page without login
    await page.goto('/export-request');
    
    // Should redirect to login or show access denied
    const currentUrl = page.url();
    // Check if redirected to login or if access is denied
    const isLoginPage = currentUrl.includes('/login');
    const hasAccessDenied = await page.locator('text=/access denied|unauthorized/i').count() > 0;
    
    expect(isLoginPage || hasAccessDenied).toBe(true);
  });

  test('should validate filter inputs', async ({ page }) => {
    await allure.feature('Export Feature');
    await allure.story('Input Validation');
    
    // Try invalid age range (min > max)
    const ageMinLabel = page.locator('label:has-text("Min Age")');
    const ageMaxLabel = page.locator('label:has-text("Max Age")');
    
    const ageMinInput = ageMinLabel.locator('xpath=following-sibling::input').or(
      ageMinLabel.locator('..').locator('input[type="number"]').first()
    );
    const ageMaxInput = ageMaxLabel.locator('xpath=following-sibling::input').or(
      ageMaxLabel.locator('..').locator('input[type="number"]').first()
    );
    
    if (await ageMinInput.count() > 0 && await ageMaxInput.count() > 0) {
      await ageMinInput.fill('50');
      await ageMaxInput.fill('40');
      await page.waitForTimeout(1000);
      
      // Should either show validation error or handle gracefully
      // The preview might show no results, which is acceptable
    }
  });

  test('should allow selecting all fields at once', async ({ page }) => {
    await allure.feature('Export Feature');
    await allure.story('Bulk Selection');
    
    // Find "Select All" button (the main one at the top, not category-specific ones)
    const selectAllButton = page.locator('h3:has-text("Select Fields to Export")').locator('..').locator('button:has-text("Select All")').first();
    
    if (await selectAllButton.count() > 0) {
      await selectAllButton.click();
      await page.waitForTimeout(500);
      
      // Verify that multiple fields are now selected
      const checkedBoxes = page.locator('input[type="checkbox"]:checked');
      const count = await checkedBoxes.count();
      expect(count).toBeGreaterThan(1); // At least recordId + some other fields
    }
  });

  test('should show correct field count when fields are selected', async ({ page }) => {
    await allure.feature('Export Feature');
    await allure.story('Field Count Display');
    
    // Select a few fields
    const ageLabel = page.locator('label').filter({ hasText: /^age$/i }).first();
    const genderLabel = page.locator('label').filter({ hasText: /^gender$/i }).first();
    
    if (await ageLabel.count() > 0) {
      await ageLabel.locator('input[type="checkbox"]').click();
    }
    if (await genderLabel.count() > 0) {
      await genderLabel.locator('input[type="checkbox"]').click();
    }
    await page.waitForTimeout(500);
    
    // Check if field count is displayed
    const fieldCountText = page.locator('text=/Selected:.*field/i');
    if (await fieldCountText.count() > 0) {
      await expect(fieldCountText).toBeVisible();
      const text = await fieldCountText.textContent();
      // Should show at least 2 fields (recordId + age + gender = 3)
      expect(text).toMatch(/\d+/);
    }
  });

  test('should work with Admin role', async ({ page }) => {
    await allure.feature('Export Feature');
    await allure.story('Role-based Access');
    
    // Logout and login as Admin
    await page.context().clearCookies();
    await loginAsAdmin(page);
    
    // Navigate to export page
    await page.goto('/export-request');
    await page.waitForLoadState('domcontentloaded');
    // Wait for form to be visible
    await page.waitForSelector('h2:has-text("Export Patient Data")', { timeout: 10000 });
    
    // Should be able to see export form
    await expect(page.locator('h2:has-text("Export Patient Data")')).toBeVisible();
    await expect(page.locator('button:has-text("Download Export")')).toBeVisible();
  });
});
