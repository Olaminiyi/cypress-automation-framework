
const { defineConfig } = require('cypress');
const webpack = require('@cypress/webpack-preprocessor');
const {
  addCucumberPreprocessorPlugin,
} = require('@badeball/cypress-cucumber-preprocessor');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',

    expose: {
    apiUrl: 'https://dummyjson.com'
},

    screenshotOnRunFailure: true,

    reporter: 'mochawesome',

reporterOptions: {
    reportDir: 'cypress/reports',
    overwrite: false,
    html: false,
    json: true,
},
   specPattern: [
    'cypress/e2e/**/*.cy.js',
    'cypress/e2e/**/*.feature',
    'cypress/api/**/*.cy.js',
],

    supportFile: 'cypress/support/e2e.js',

    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);

      on(
        'file:preprocessor',
        webpack({
          webpackOptions: {
            resolve: {
              extensions: ['.js'],
            },
            module: {
              rules: [
                {
                  test: /\.feature$/,
                  use: [
                    {
                      loader: '@badeball/cypress-cucumber-preprocessor/webpack',
                      options: config,
                    },
                  ],
                },
              ],
            },
          },
        })
      );

      return config;
    },
  },
});
