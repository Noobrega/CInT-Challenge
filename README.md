# CI&T QA Challenge - ServeRest with Cypress

[![Badge ServeRest](https://img.shields.io/badge/API-ServeRest-green)](https://github.com/ServeRest/ServeRest/)

Test automation project built with Cypress and JavaScript to validate the ServeRest frontend and API.

## Tech stack and patterns

- Cypress
- JavaScript
- Page Objects for E2E scenarios
- Factories for dynamic test data
- Custom Commands for reusable API calls

## Implemented scenarios

### Frontend E2E

1. Successful new user registration
2. Login with a valid user
3. Add product to shopping list
4. Alternative and negative frontend scenarios identified with tags

### API

1. Login returning an authorization token
2. Product creation and retrieval by ID
3. Cart creation with a valid product
4. Alternative and negative API scenarios identified with tags

## Project structure

```text
cypress
|-- e2e
|   |-- api
|   `-- frontend
|-- fixtures
|   `-- factories
|-- pageObjects
`-- support
```

## How to run

### 1. Install dependencies

```bash
npm install
```

### 2. Open Cypress

```bash
npm run cy:open
```

### 3. Install or verify the Cypress binary if needed

```bash
npm run cy:install
npm run cy:verify
```

### 4. Run all tests

```bash
npm test
```

### 5. Run only frontend tests

```bash
npm run test:frontend
```

### 6. Run only API tests

```bash
npm run test:api
```

### 7. Run the main tag groups

```bash
npm run test:tag:positive
npm run test:tag:alternative
npm run test:tag:negative
```

### 8. Run custom filters manually

By spec:

```bash
npx cypress run --spec cypress/e2e/api/auth.cy.js
npx cypress run --spec cypress/e2e/frontend/add-product-to-cart.cy.js
```

By tag:

```bash
npx cypress run --env grepTags=@auth
npx cypress run --env grepTags=@frontend
npx cypress run --env grepTags=@cart-ui
```

Tag format used in the project:

```js
it('should login', { tags: ['@smoke', '@regression'] }, () => {
  // test body
});
```

### 9. Generate the HTML report

```bash
npm run test:report
```

### 10. Open the generated HTML report

```bash
npm run report:open
```

## GitHub Actions schedule

The repository includes a workflow at `.github/workflows/daily-test-report.yml`.

- It runs `npm run test:report` every day at `09:00 UTC`
- In Sao Paulo (`America/Sao_Paulo`), that is `06:00`
- It can also be triggered manually through `workflow_dispatch`
- The workflow uploads the HTML report, videos, and screenshots as GitHub Actions artifacts

## Notes

- The project uses dynamic data to avoid collisions between test executions.
- Since the online ServeRest environment is shared, data and availability may occasionally vary.
- Frontend selectors were organized to simplify maintenance through Page Objects.
- HTML reports are generated in `cypress/reports`.
- Execution videos are saved in `cypress/videos`.
- Failure screenshots are saved in `cypress/screenshots`.
- Test tags are configured using the Cypress test config object and filtered through `grepTags`.

## GitHub publishing

1. Initialize the repository with `git init`
2. Create small and descriptive commits
3. Create a public repository on GitHub
4. Add the remote and push with `git push -u origin main`

## Target links

- Frontend: https://front.serverest.dev/
- Swagger/API: https://serverest.dev/
