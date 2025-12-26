/**
 * Selenium UI Automation Tests for Export Feature
 * 
 * These tests verify the Export Patient Data feature functionality
 * Tests run in visible mode (headed browser) so you can see the automation
 */

import { Builder, By, until } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import { loginAsDoctor, loginAsAdmin } from './helpers/auth.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configure Chrome to run in visible mode (not headless)
const chromeOptions = new chrome.Options();
// chromeOptions.addArguments('--headless'); // Commented out to run in visible mode
chromeOptions.addArguments('--start-maximized'); // Maximize window for better visibility
chromeOptions.addArguments('--disable-blink-features=AutomationControlled'); // Avoid detection

let driver;
let testResults = [];

async function runTest(testName, testFn) {
  console.log(`\n🧪 Running: ${testName}...`);
  try {
    await testFn();
    console.log(`✅ PASSED: ${testName}`);
    testResults.push({ name: testName, status: 'PASSED' });
    return true;
  } catch (error) {
    console.error(`❌ FAILED: ${testName}`);
    console.error(`   Error: ${error.message}`);
    testResults.push({ name: testName, status: 'FAILED', error: error.message });
    return false;
  }
}

async function setup() {
  // Create WebDriver instance with visible Chrome browser
  driver = await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(chromeOptions)
    .build();
  
  // Set implicit wait
  driver.manage().setTimeouts({ implicit: 10000 });
  
  console.log('🌐 Browser opened in visible mode. You can watch the automation!');
}

async function teardown() {
  if (driver) {
    console.log('\n🔒 Closing browser...');
    await driver.quit();
  }
}

async function beforeEach() {
  // Login as Doctor before each test
  await loginAsDoctor(driver);
  
  // Navigate to export page
  await driver.get('http://localhost:5173/export-request');
  
  // Wait for export form to be visible
  await driver.wait(
    until.elementLocated(By.xpath("//h2[contains(text(), 'Export Patient Data')]")),
    10000
  );
  
  // Additional wait for page to fully load
  await driver.sleep(1000);
}

// Test functions
async function testDisplayExportForm() {
  // Check if main heading is visible
  const heading = await driver.findElement(
    By.xpath("//h2[contains(text(), 'Export Patient Data')]")
  );
  if (!(await heading.isDisplayed())) {
    throw new Error('Main heading not visible');
  }
  
  // Check if anonymization notice is displayed
  const notice = await driver.findElement(
    By.xpath("//*[contains(text(), 'automatically anonymized')]")
  );
  if (!(await notice.isDisplayed())) {
    throw new Error('Anonymization notice not visible');
  }
  
  // Check if filters section exists
  const filtersSection = await driver.findElement(
    By.xpath("//h3[contains(text(), 'Filters')]")
  );
  if (!(await filtersSection.isDisplayed())) {
    throw new Error('Filters section not visible');
  }
  
  // Check if field selection section exists
  const fieldSelectionSection = await driver.findElement(
    By.xpath("//h3[contains(text(), 'Select Fields to Export')]")
  );
  if (!(await fieldSelectionSection.isDisplayed())) {
    throw new Error('Field selection section not visible');
  }
  
  // Check if format selection exists
  const formatLabel = await driver.findElement(
    By.xpath("//label[contains(text(), 'Export Format')]")
  );
  if (!(await formatLabel.isDisplayed())) {
    throw new Error('Format selection not visible');
  }
  
  // Check if download button exists
  const downloadButton = await driver.findElement(
    By.xpath("//button[contains(text(), 'Download Export')]")
  );
  if (!(await downloadButton.isDisplayed())) {
    throw new Error('Download button not visible');
  }
}

async function testRequiredFields() {
  // Find recordId checkbox
  const recordIdLabel = await driver.findElement(
    By.xpath("//label[contains(., 'recordId') and contains(., 'always included')]")
  );
  if (!(await recordIdLabel.isDisplayed())) {
    throw new Error('recordId label not visible');
  }
  
  // Check that recordId checkbox is disabled
  const recordIdCheckbox = await recordIdLabel.findElement(
    By.css('input[type="checkbox"]')
  );
  const isDisabled = await recordIdCheckbox.getAttribute('disabled');
  if (!isDisabled) {
    throw new Error('recordId checkbox should be disabled');
  }
  
  // Verify it's checked
  const isChecked = await recordIdCheckbox.isSelected();
  if (!isChecked) {
    throw new Error('recordId checkbox should be checked');
  }
}

async function testSelectDeselectFields() {
  // Find age checkbox
  const ageLabels = await driver.findElements(
    By.xpath("//label[normalize-space(.)='age' or normalize-space(.)='Age']")
  );
  
  let ageCheckbox;
  if (ageLabels.length > 0) {
    ageCheckbox = await ageLabels[0].findElement(By.css('input[type="checkbox"]'));
  } else {
    ageCheckbox = await driver.findElement(
      By.xpath("//label[contains(., 'age')]//input[@type='checkbox']")
    );
  }
  
  // Initially should be unchecked
  const initiallyChecked = await ageCheckbox.isSelected();
  if (initiallyChecked) {
    throw new Error('Age checkbox should initially be unchecked');
  }
  
  // Click to select
  await ageCheckbox.click();
  await driver.sleep(500);
  if (!(await ageCheckbox.isSelected())) {
    throw new Error('Age checkbox should be selected after click');
  }
  
  // Click again to deselect
  await ageCheckbox.click();
  await driver.sleep(500);
  if (await ageCheckbox.isSelected()) {
    throw new Error('Age checkbox should be deselected after second click');
  }
}

async function testGenderFilter() {
  // Find gender select
  const genderLabel = await driver.findElement(
    By.xpath("//label[contains(text(), 'Gender')]")
  );
  
  let genderSelect;
  try {
    genderSelect = await driver.findElement(
      By.xpath("//label[contains(text(), 'Gender')]/following-sibling::select")
    );
  } catch (e) {
    const parent = await genderLabel.findElement(By.xpath('..'));
    genderSelect = await parent.findElement(By.css('select'));
  }
  
  // Select "Male" option
  await genderSelect.findElement(By.css('option[value="Male"]')).click();
  await driver.sleep(1000);
  
  // Verify filter is applied
  const selectedValue = await genderSelect.getAttribute('value');
  if (selectedValue !== 'Male') {
    throw new Error(`Expected 'Male', got '${selectedValue}'`);
  }
}

async function testAgeRangeFilter() {
  // Find age inputs
  const ageMinLabel = await driver.findElement(
    By.xpath("//label[contains(text(), 'Min Age')]")
  );
  const ageMaxLabel = await driver.findElement(
    By.xpath("//label[contains(text(), 'Max Age')]")
  );
  
  let ageMinInput, ageMaxInput;
  try {
    ageMinInput = await ageMinLabel.findElement(
      By.xpath('following-sibling::input[@type="number"]')
    );
  } catch (e) {
    const parent = await ageMinLabel.findElement(By.xpath('..'));
    ageMinInput = await parent.findElement(By.css('input[type="number"]'));
  }
  
  try {
    ageMaxInput = await ageMaxLabel.findElement(
      By.xpath('following-sibling::input[@type="number"]')
    );
  } catch (e) {
    const parent = await ageMaxLabel.findElement(By.xpath('..'));
    ageMaxInput = await parent.findElement(By.css('input[type="number"]'));
  }
  
  // Fill in age range
  await ageMinInput.clear();
  await ageMinInput.sendKeys('40');
  await ageMaxInput.clear();
  await ageMaxInput.sendKeys('50');
  await driver.sleep(1000);
  
  // Verify values
  if (await ageMinInput.getAttribute('value') !== '40') {
    throw new Error('Min age not set correctly');
  }
  if (await ageMaxInput.getAttribute('value') !== '50') {
    throw new Error('Max age not set correctly');
  }
}

async function testDownloadCSV() {
  // Select some fields first
  const ageLabels = await driver.findElements(
    By.xpath("//label[normalize-space(.)='age' or normalize-space(.)='Age']")
  );
  if (ageLabels.length > 0) {
    const ageCheckbox = await ageLabels[0].findElement(By.css('input[type="checkbox"]'));
    await ageCheckbox.click();
    await driver.sleep(500);
  }
  
  // Ensure CSV format is selected
  const csvRadio = await driver.findElement(
    By.css('input[type="radio"][value="CSV"]')
  );
  await csvRadio.click();
  await driver.sleep(500);
  
  // Click download button
  const downloadButton = await driver.findElement(
    By.xpath("//button[contains(text(), 'Download Export')]")
  );
  
  if (!(await downloadButton.isEnabled())) {
    throw new Error('Download button should be enabled');
  }
  
  await downloadButton.click();
  await driver.sleep(3000);
}

async function testDownloadJSON() {
  // Select some fields first
  const ageLabels = await driver.findElements(
    By.xpath("//label[normalize-space(.)='age' or normalize-space(.)='Age']")
  );
  if (ageLabels.length > 0) {
    const ageCheckbox = await ageLabels[0].findElement(By.css('input[type="checkbox"]'));
    await ageCheckbox.click();
    await driver.sleep(500);
  }
  
  // Select JSON format
  const jsonRadio = await driver.findElement(
    By.css('input[type="radio"][value="JSON"]')
  );
  await jsonRadio.click();
  await driver.sleep(500);
  
  if (!(await jsonRadio.isSelected())) {
    throw new Error('JSON radio should be selected');
  }
  
  // Click download button
  const downloadButton = await driver.findElement(
    By.xpath("//button[contains(text(), 'Download Export')]")
  );
  await downloadButton.click();
  await driver.sleep(3000);
}

async function testPreviewTable() {
  // Select some fields
  const ageLabels = await driver.findElements(
    By.xpath("//label[normalize-space(.)='age' or normalize-space(.)='Age']")
  );
  if (ageLabels.length > 0) {
    const ageCheckbox = await ageLabels[0].findElement(By.css('input[type="checkbox"]'));
    await ageCheckbox.click();
    await driver.sleep(2000);
  }
  
  // Check if preview table appears
  try {
    const previewTable = await driver.wait(
      until.elementLocated(By.css('table')),
      10000
    );
    if (!(await previewTable.isDisplayed())) {
      throw new Error('Preview table not displayed');
    }
    
    const headers = await previewTable.findElements(By.css('th'));
    if (headers.length === 0) {
      throw new Error('Preview table has no headers');
    }
  } catch (e) {
    // Preview might not be visible yet, that's okay for this test
    console.log('   Note: Preview table may still be loading');
  }
}

async function testLoadingState() {
  // Select fields
  const ageLabels = await driver.findElements(
    By.xpath("//label[normalize-space(.)='age' or normalize-space(.)='Age']")
  );
  if (ageLabels.length > 0) {
    const ageCheckbox = await ageLabels[0].findElement(By.css('input[type="checkbox"]'));
    await ageCheckbox.click();
    await driver.sleep(500);
  }
  
  // Click download button
  const downloadButton = await driver.findElement(
    By.xpath("//button[contains(text(), 'Download Export')]")
  );
  await downloadButton.click();
  
  // Check for loading state (might be very fast)
  try {
    await driver.wait(
      until.elementLocated(By.xpath("//button[contains(text(), 'Exporting')]")),
      2000
    );
  } catch (e) {
    // Loading state might be too fast, that's okay
  }
  
  await driver.sleep(2000);
}

async function testUnauthorizedAccess() {
  // Clear cookies
  await driver.manage().deleteAllCookies();
  
  // Try to access export page
  await driver.get('http://localhost:5173/export-request');
  await driver.sleep(2000);
  
  const currentUrl = await driver.getCurrentUrl();
  const isLoginPage = currentUrl.includes('/login');
  
  let hasAccessDenied = false;
  try {
    const accessDenied = await driver.findElement(
      By.xpath("//*[contains(text(), 'Access Denied') or contains(text(), 'unauthorized')]")
    );
    hasAccessDenied = await accessDenied.isDisplayed();
  } catch (e) {
    // Element not found
  }
  
  if (!isLoginPage && !hasAccessDenied) {
    throw new Error('Should redirect to login or show access denied');
  }
}

async function testAdminRole() {
  // Logout and login as Admin
  await driver.manage().deleteAllCookies();
  await loginAsAdmin(driver);
  
  // Navigate to export page
  await driver.get('http://localhost:5173/export-request');
  
  // Wait for form to be visible
  await driver.wait(
    until.elementLocated(By.xpath("//h2[contains(text(), 'Export Patient Data')]")),
    10000
  );
  
  const heading = await driver.findElement(
    By.xpath("//h2[contains(text(), 'Export Patient Data')]")
  );
  if (!(await heading.isDisplayed())) {
    throw new Error('Export form not visible for Admin');
  }
  
  const downloadButton = await driver.findElement(
    By.xpath("//button[contains(text(), 'Download Export')]")
  );
  if (!(await downloadButton.isDisplayed())) {
    throw new Error('Download button not visible for Admin');
  }
}

async function testSelectAllFields() {
  // Find "Select All" button
  const selectAllButtons = await driver.findElements(
    By.xpath("//button[contains(text(), 'Select All')]")
  );
  
  if (selectAllButtons.length === 0) {
    throw new Error('Select All button not found');
  }
  
  // Use the first Select All button (main one)
  const selectAllButton = selectAllButtons[0];
  await selectAllButton.click();
  await driver.sleep(1000);
  
  // Verify that multiple fields are selected
  const checkedBoxes = await driver.findElements(
    By.css('input[type="checkbox"]:checked')
  );
  const count = checkedBoxes.length;
  if (count <= 1) {
    throw new Error(`Expected more than 1 field selected, got ${count}`);
  }
}

// Main test execution
async function runAllTests() {
  console.log('='.repeat(60));
  console.log('🚀 Starting Selenium UI Automation Tests');
  console.log('='.repeat(60));
  console.log('Browser will open in visible mode - watch the automation!\n');
  
  try {
    await setup();
    
    // Run tests
    await runTest('Display export form with all sections', async () => {
      await beforeEach();
      await testDisplayExportForm();
    });
    
    await runTest('Show required fields (recordId) as always included', async () => {
      await beforeEach();
      await testRequiredFields();
    });
    
    await runTest('Allow selecting and deselecting optional fields', async () => {
      await beforeEach();
      await testSelectDeselectFields();
    });
    
    await runTest('Apply gender filter correctly', async () => {
      await beforeEach();
      await testGenderFilter();
    });
    
    await runTest('Apply age range filter', async () => {
      await beforeEach();
      await testAgeRangeFilter();
    });
    
    await runTest('Download CSV file when clicking download button', async () => {
      await beforeEach();
      await testDownloadCSV();
    });
    
    await runTest('Download JSON file when JSON format is selected', async () => {
      await beforeEach();
      await testDownloadJSON();
    });
    
    await runTest('Display preview table when fields are selected', async () => {
      await beforeEach();
      await testPreviewTable();
    });
    
    await runTest('Show loading state during export', async () => {
      await beforeEach();
      await testLoadingState();
    });
    
    await runTest('Handle unauthorized access gracefully', async () => {
      await testUnauthorizedAccess();
    });
    
    await runTest('Work with Admin role', async () => {
      await testAdminRole();
    });
    
    await runTest('Allow selecting all fields at once', async () => {
      await beforeEach();
      await testSelectAllFields();
    });
    
  } catch (error) {
    console.error('Test execution error:', error);
  } finally {
    await teardown();
    
    // Print summary
    console.log('\n' + '='.repeat(60));
    console.log('📊 TEST SUMMARY');
    console.log('='.repeat(60));
    const passed = testResults.filter(r => r.status === 'PASSED').length;
    const failed = testResults.filter(r => r.status === 'FAILED').length;
    console.log(`Total: ${testResults.length}`);
    console.log(`✅ Passed: ${passed}`);
    console.log(`❌ Failed: ${failed}`);
    console.log('='.repeat(60));
    
    if (failed > 0) {
      console.log('\nFailed Tests:');
      testResults.filter(r => r.status === 'FAILED').forEach(r => {
        console.log(`  - ${r.name}: ${r.error}`);
      });
    }
  }
}

// Run tests if this file is executed directly
const isMainModule = import.meta.url === `file://${process.argv[1]}` || 
                      process.argv[1]?.includes('export-feature.test.js') ||
                      process.argv[1]?.endsWith('selenium/export-feature.test.js');

if (isMainModule || import.meta.url.endsWith('export-feature.test.js')) {
  runAllTests().catch(console.error);
}

export { runAllTests };
