/**
 * Authentication helper functions for Selenium E2E tests
 */

import { By, until } from 'selenium-webdriver';

/**
 * Login as Doctor user
 * @param {WebDriver} driver - Selenium WebDriver instance
 */
async function loginAsDoctor(driver) {
  await driver.get('http://localhost:5173/login');
  
  // Wait for email input
  const emailInput = await driver.wait(
    until.elementLocated(By.name('email')),
    10000
  );
  await emailInput.clear();
  await emailInput.sendKeys('doctor@medicare.com');
  
  // Wait for password input
  const passwordInput = await driver.wait(
    until.elementLocated(By.name('password')),
    10000
  );
  await passwordInput.clear();
  await passwordInput.sendKeys('doctor123');
  
  // Click submit button
  const submitButton = await driver.wait(
    until.elementLocated(By.css('button[type="submit"]')),
    10000
  );
  await submitButton.click();
  
  // Wait for navigation to complete (wait for URL to change or home page to load)
  await driver.wait(async () => {
    const currentUrl = await driver.getCurrentUrl();
    return !currentUrl.includes('/login');
  }, 10000);
  
  // Additional wait for page to be fully loaded
  await driver.sleep(2000);
}

/**
 * Login as Admin user
 * @param {WebDriver} driver - Selenium WebDriver instance
 */
async function loginAsAdmin(driver) {
  await driver.get('http://localhost:5173/login');
  
  // Wait for email input
  const emailInput = await driver.wait(
    until.elementLocated(By.name('email')),
    10000
  );
  await emailInput.clear();
  await emailInput.sendKeys('admin@medicare.com');
  
  // Wait for password input
  const passwordInput = await driver.wait(
    until.elementLocated(By.name('password')),
    10000
  );
  await passwordInput.clear();
  await passwordInput.sendKeys('admin123');
  
  // Click submit button
  const submitButton = await driver.wait(
    until.elementLocated(By.css('button[type="submit"]')),
    10000
  );
  await submitButton.click();
  
  // Wait for navigation to complete
  await driver.wait(async () => {
    const currentUrl = await driver.getCurrentUrl();
    return !currentUrl.includes('/login');
  }, 10000);
  
  // Additional wait for page to be fully loaded
  await driver.sleep(2000);
}

/**
 * Logout by clearing cookies
 * @param {WebDriver} driver - Selenium WebDriver instance
 */
async function logout(driver) {
  await driver.manage().deleteAllCookies();
  await driver.get('http://localhost:5173/login');
  await driver.sleep(1000);
}

export {
  loginAsDoctor,
  loginAsAdmin,
  logout
};

