export default {
  testEnvironment: 'jest-allure2-reporter/environment-node',
  transform: {},
  moduleFileExtensions: ['js', 'json'],
  testMatch: ['**/__tests__/**/*.test.js'],
  collectCoverageFrom: [
    'api/**/*.js',
    '!api/config/**',
    '!api/db/**',
    '!api/routes/**',
  ],
  coverageDirectory: 'coverage',
  verbose: true,
  reporters: [
    'default',
    'jest-allure2-reporter',
    [
      'jest-html-reporters',
      {
        publicPath: './test-report',
        filename: 'test-report.html',
        expand: true,
        hideIcon: false,
        pageTitle: 'Medicare Surgery App - Test Report',
        openReport: false,
        inlineSource: true,
      },
    ],
  ],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testTimeout: 10000,
};

