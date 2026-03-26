const { defineConfig } = require('cypress');

module.exports = defineConfig({
  video: false,
  env: {
    apiUrl: 'https://serverest.dev'
  },
  e2e: {
    baseUrl: 'https://front.serverest.dev',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js'
  }
});
