# Cypress Automation Framework

An enterprise-style test automation framework built with **Cypress, JavaScript and Cucumber**, demonstrating UI automation, API testing, reusable test architecture, test reporting and CI/CD integration.

## Project Overview

This project demonstrates a modular approach to automated software testing using an e-commerce application as the example.

It covers:
- End-to-end UI testing using Cypress and SauceDemo.
- API testing using Cypress and DummyJSON.
- Page Object Model (POM) and Application Actions architecture.
- Behaviour-Driven Development (BDD) using Cucumber and Gherkin.
- Reusable API request helpers and response validators.
- HTML test reporting using Mochawesome.
- Continuous Integration using GitHub Actions.

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript | Test automation programming language |
| Cypress | UI and API automation |
| Cucumber / Gherkin | Behaviour-Driven Development |
| Page Object Model | Page-level abstraction and maintainability |
| Mochawesome | HTML test reporting |
| Git / GitHub | Version control and source management |
| GitHub Actions | Continuous Integration |
| Node.js / npm | Runtime and dependency management |

## Framework Architecture

The framework uses a layered architecture to separate test scenarios, business actions and page interactions.

```text
Test Specifications / Feature Files
              |
              v
       Application Actions
              |
              v
          Page Objects
              |
              v
        Cypress Browser
```

This separation improves maintainability, reusability and readability. Changes to page selectors or interactions can be handled within the relevant Page Object rather than duplicated across test specifications.

## Project Structure

```text
cypress/
├── e2e/
│   ├── complete-purchase.cy.js
│   ├── complete-purchase.feature
│   ├── login.cy.js
│   └── step_definitions/
│       └── purchaseSteps.js
│
├── actions/
│   ├── registrationActions.js
│   ├── loginActions.js
│   ├── productActions.js
│   ├── cartActions.js
│   └── checkoutActions.js
│
├── pages/
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
│
├── fixtures/
│   ├── users.json
│   └── products.json
│
├── api/
│   ├── products-api.cy.js
│   └── utils/
│       ├── apiHelper.js
│       ├── apiEndpoints.js
│       └── apiValidators.js
│
├── support/
│   ├── commands.js
│   └── e2e.js
│
├── reports/
└── screenshots/

.github/
└── workflows/
    └── cypress.yml

cypress.config.js
package.json
package-lock.json
```

## Automated Test Coverage

### UI Testing – SauceDemo

The UI automation suite covers:

- Successful login with valid credentials.
- Login failure with invalid credentials.
- Locked-out user validation.
- Empty username and password validation.
- Complete e-commerce purchase journey.
- Product selection and cart operations.
- Checkout and order confirmation.

The purchase journey verifies that a user can log in, select a product, add it to the cart, complete checkout and receive an order confirmation.

### API Testing – DummyJSON

The API suite covers:

- GET – Retrieve existing and non-existing products.
- POST – Create a product.
- PUT – Update a product.
- PATCH – Partially update a product.
- DELETE – Delete a product.
- Product search and category filtering.
- Pagination using query parameters.
- Successful and unsuccessful authentication.
- Authenticated and unauthenticated access to protected endpoints.
- Response status, headers, response time and schema validation.

Reusable API utilities centralise request handling, endpoint definitions and response validation.

**Note:** DummyJSON is a test API. Write operations are suitable for demonstrating request and response validation; they should not be assumed to persist data like a production database.

## Behaviour-Driven Development

The project includes Cucumber integration with Gherkin feature files.

This allows test scenarios to be expressed in business-readable language and connected to reusable JavaScript step definitions.

Example:

```gherkin
Feature: E-commerce purchase

  Scenario: Complete a successful purchase
    Given the user is logged in
    When the user selects a product
    And adds the product to the cart
    And completes the checkout
    Then the order confirmation should be displayed
```

## Test Reporting

Mochawesome is used to generate HTML test reports.

The test command:
1. Cleans previous reports.
2. Executes the Cypress test suite.
3. Merges the generated JSON reports.
4. Generates an HTML report.

Generated reports are stored under:

```text
cypress/reports/html/
```

## Continuous Integration – GitHub Actions

The project uses GitHub Actions to automate test execution.

The workflow is configured to run when:
- Code is pushed to the `main` branch.
- A pull request targets the `main` branch.

The pipeline:
1. Checks out the repository.
2. Sets up Node.js 24.
3. Installs dependencies using `npm ci`.
4. Runs the Cypress tests and generates the Mochawesome report using `npm test`.

The workflow runs on a GitHub-hosted Ubuntu environment, providing a consistent execution environment independent of a developer's local machine.

## Getting Started

### Prerequisites

- Node.js 24 recommended.
- npm.
- Google Chrome for the configured Chrome test command.
- Git.

### Clone the repository

```bash
git clone https://github.com/Olaminiyi/cypress-automation-framework.git
cd cypress-automation-framework
```

### Install dependencies

```bash
npm ci
```

### Run the complete test suite

```bash
npm test
```

This executes the configured Cypress Chrome test suite and generates the Mochawesome HTML report.

### Open Cypress Test Runner

```bash
npm run cy:open
```

### Run Cypress in headless mode

```bash
npm run cy:run
```

### Run tests in Chrome

```bash
npm run cy:chrome
```

## Future Improvements

Potential enhancements include:
- Expanded UI and API regression coverage.
- API and UI test-data integration.
- Environment-specific execution configuration.
- Improved test-data management.
- Publishing HTML reports as CI workflow artifacts.
- Additional test execution and quality gates in the CI pipeline.

## Repository

[GitHub – Cypress Automation Framework](https://github.com/Olaminiyi/cypress-automation-framework)