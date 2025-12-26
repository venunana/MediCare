import { jest } from '@jest/globals';

// Allure setup for Jest
if (typeof global.allure === 'undefined') {
  global.allure = {
    step: (name, body) => body(),
    label: () => {},
    link: () => {},
    parameter: () => {},
    attachment: () => {},
    testCaseId: () => {},
    historyId: () => {},
    description: () => {},
    descriptionHtml: () => {},
    severity: () => {},
    epic: () => {},
    feature: () => {},
    story: () => {},
    suite: () => {},
    parentSuite: () => {},
    subSuite: () => {},
    owner: () => {},
    tag: () => {},
    writeEnvironmentInfo: () => {},
    writeExecutorInfo: () => {},
  };
}
