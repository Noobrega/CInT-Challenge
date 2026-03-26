import { buildUserPayload } from '../fixtures/factories/userFactory';
import { buildProductPayload } from '../fixtures/factories/productFactory';

Cypress.Commands.add('generateUser', (overrides = {}) => {
  return cy.wrap(buildUserPayload(overrides), { log: false });
});

Cypress.Commands.add('generateProduct', (overrides = {}) => {
  return cy.wrap(buildProductPayload(overrides), { log: false });
});

Cypress.Commands.add('apiCreateUser', (user = {}) => {
  const payload = buildUserPayload(user);

  return cy.request({
    method: 'POST',
    url: `${Cypress.env('apiUrl')}/usuarios`,
    body: payload,
    failOnStatusCode: false
  }).then((response) => ({
    response,
    user: payload
  }));
});

Cypress.Commands.add('apiLogin', ({ email, password }) => {
  return cy.request({
    method: 'POST',
    url: `${Cypress.env('apiUrl')}/login`,
    body: {
      email,
      password
    }
  });
});

Cypress.Commands.add('apiCreateProduct', ({ token, product = {} }) => {
  const payload = buildProductPayload(product);

  return cy.request({
    method: 'POST',
    url: `${Cypress.env('apiUrl')}/produtos`,
    headers: {
      Authorization: token
    },
    body: payload,
    failOnStatusCode: false
  }).then((response) => ({
    response,
    product: payload
  }));
});
