import 'cypress-mochawesome-reporter/register';
import './commands';

const grepTags = Cypress.env('grepTags');

if (grepTags) {
  const requestedTags = String(grepTags)
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);

  beforeEach(function () {
    const testConfig = this.currentTest && this.currentTest._testConfig;
    const unverifiedConfig = testConfig && testConfig.unverifiedTestConfig;
    const testTags = Array.isArray(unverifiedConfig && unverifiedConfig.tags)
      ? unverifiedConfig.tags
      : [];

    const hasRequestedTags = requestedTags.every((tag) => testTags.includes(tag));

    if (!hasRequestedTags) {
      this.skip();
    }
  });
}
