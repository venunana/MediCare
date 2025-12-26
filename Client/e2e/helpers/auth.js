/**
 * Authentication helper functions for E2E tests
 */

export async function loginAsDoctor(page) {
  await page.goto('/login');
  await page.fill('input[name="email"]', 'doctor@medicare.com');
  await page.fill('input[name="password"]', 'doctor123');
  await page.click('button[type="submit"]');
  await page.waitForURL('**/', { timeout: 10000 });
  // Wait for navigation to complete
  await page.waitForLoadState('networkidle');
}

export async function loginAsAdmin(page) {
  await page.goto('/login');
  await page.fill('input[name="email"]', 'admin@medicare.com');
  await page.fill('input[name="password"]', 'admin123');
  await page.click('button[type="submit"]');
  await page.waitForURL('**/', { timeout: 10000 });
  // Wait for navigation to complete
  await page.waitForLoadState('networkidle');
}

export async function logout(page) {
  // Navigate to a page that might have logout functionality
  // Or clear cookies/session
  await page.context().clearCookies();
  await page.goto('/login');
}
