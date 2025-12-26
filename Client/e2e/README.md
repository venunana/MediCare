# E2E Testing with Playwright

This directory contains end-to-end (E2E) tests for the Medicare Surgery App, specifically focusing on the Export Feature UI/UX testing.

## Prerequisites

1. **Backend Server**: The backend server must be running on `http://localhost:5000`
2. **Frontend Server**: The frontend server will be automatically started by Playwright (or should be running on `http://localhost:5173`)
3. **Test Users**: Ensure test users exist in the database:
   - `doctor@medicare.com` / `doctor123`
   - `admin@medicare.com` / `admin123`

## Installation

Dependencies are already installed. If you need to reinstall:

```bash
npm install --save-dev @playwright/test playwright allure-playwright
npx playwright install chromium
```

## Running Tests

### Run all tests
```bash
npm run test:e2e
```

### Run tests in UI mode (interactive)
```bash
npm run test:e2e:ui
```

### Run tests in headed mode (see browser)
```bash
npm run test:e2e:headed
```

### Run tests in debug mode
```bash
npm run test:e2e:debug
```

### Run a specific test file
```bash
npx playwright test export-feature.spec.js
```

### Run a specific test
```bash
npx playwright test export-feature.spec.js -g "should display export form"
```

### View HTML report
```bash
npm run test:e2e:report
```

## Test Coverage

The E2E tests cover the following aspects of the Export Feature:

1. **Form Display**: Verifies all sections of the export form are visible
2. **Required Fields**: Ensures recordId is always included and cannot be deselected
3. **Field Selection**: Tests selecting/deselecting optional fields
4. **Filtering**: Tests gender, age range, and other filters
5. **File Downloads**: Tests CSV and JSON download functionality
6. **Error Handling**: Tests error messages and validation
7. **Preview Table**: Tests preview table display and updates
8. **Loading States**: Tests loading indicators during export
9. **Access Control**: Tests unauthorized access handling
10. **Input Validation**: Tests filter input validation
11. **Bulk Selection**: Tests "Select All" functionality
12. **Field Count**: Tests field count display
13. **Role-based Access**: Tests Admin and Doctor role access

## Test Structure

- `export-feature.spec.js`: Main test file for export feature
- `helpers/auth.js`: Authentication helper functions

## Integration with Allure

The tests are configured to output results to `../Server/allure-results`, which can be combined with backend test results for a comprehensive Allure report.

To generate combined Allure report:

```bash
cd ../Server
npm run allure:generate
npm run allure:open
```

## Troubleshooting

### Tests fail with "Navigation timeout"
- Ensure the backend server is running on port 5000
- Check that test users exist in the database
- Verify database connection

### Tests fail with "Element not found"
- The UI might have changed - update selectors in test files
- Check browser console for JavaScript errors
- Ensure the frontend is properly built and running

### Download tests fail
- Ensure backend export endpoint is working
- Check that patient data exists in the database
- Verify file download permissions

## Best Practices

1. **Isolation**: Each test should be independent and not rely on other tests
2. **Selectors**: Use stable selectors (data-testid attributes are preferred)
3. **Waits**: Use proper wait strategies instead of fixed timeouts
4. **Cleanup**: Tests should clean up after themselves (logout, clear state)
5. **Assertions**: Use meaningful assertions that clearly indicate what failed






