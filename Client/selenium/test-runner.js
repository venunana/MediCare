/**
 * Custom test runner for Selenium tests
 * This allows running tests without Jest framework
 */

const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

// Import test file
const testFile = require('./export-feature.test.js');

async function runTests() {
  console.log('Starting Selenium UI Automation Tests...');
  console.log('Browser will open in visible mode - you can watch the automation!\n');
  
  // Configure Chrome to run in visible mode
  const chromeOptions = new chrome.Options();
  chromeOptions.addArguments('--start-maximized');
  chromeOptions.addArguments('--disable-blink-features=AutomationControlled');
  
  let driver;
  let passed = 0;
  let failed = 0;
  const results = [];
  
  try {
    // Create WebDriver instance
    driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(chromeOptions)
      .build();
    
    driver.manage().setTimeouts({ implicit: 10000 });
    
    // Import and run tests
    const { loginAsDoctor, loginAsAdmin } = require('./helpers/auth');
    const { By, until } = require('selenium-webdriver');
    
    // Run each test
    const tests = [
      {
        name: 'Display export form with all sections',
        fn: async () => {
          await loginAsDoctor(driver);
          await driver.get('http://localhost:5173/export-request');
          await driver.wait(until.elementLocated(By.xpath("//h2[contains(text(), 'Export Patient Data')]")), 10000);
          await driver.sleep(1000);
          
          const heading = await driver.findElement(By.xpath("//h2[contains(text(), 'Export Patient Data')]"));
          if (!(await heading.isDisplayed())) throw new Error('Heading not visible');
          
          const notice = await driver.findElement(By.xpath("//*[contains(text(), 'automatically anonymized')]"));
          if (!(await notice.isDisplayed())) throw new Error('Notice not visible');
        }
      },
      // Add more tests as needed
    ];
    
    for (const test of tests) {
      try {
        console.log(`Running: ${test.name}...`);
        await test.fn();
        console.log(`✓ PASSED: ${test.name}\n`);
        passed++;
        results.push({ name: test.name, status: 'PASSED' });
      } catch (error) {
        console.error(`✗ FAILED: ${test.name}`);
        console.error(`  Error: ${error.message}\n`);
        failed++;
        results.push({ name: test.name, status: 'FAILED', error: error.message });
      }
    }
    
  } catch (error) {
    console.error('Test runner error:', error);
  } finally {
    if (driver) {
      console.log('\nClosing browser...');
      await driver.quit();
    }
    
    // Print summary
    console.log('\n' + '='.repeat(50));
    console.log('TEST SUMMARY');
    console.log('='.repeat(50));
    console.log(`Total: ${passed + failed}`);
    console.log(`Passed: ${passed}`);
    console.log(`Failed: ${failed}`);
    console.log('='.repeat(50));
  }
}

module.exports = { runTests };




