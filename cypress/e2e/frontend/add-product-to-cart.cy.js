import LoginPage from '../../pageObjects/LoginPage';
import HomePage from '../../pageObjects/HomePage';

describe('Frontend - Shopping list', () => {
  it('should add a product to the shopping list', { tags: ['@frontend', '@cart-ui', '@positive'] }, () => {
    cy.apiCreateUser({ administrador: 'false' }).then(({ response, user }) => {
      expect(response.status).to.eq(201);

      LoginPage.visit();
      LoginPage.assertLoginPage();
      LoginPage.login(user);
      HomePage.assertLoggedIn();
      HomePage.addFirstProductToCart();
      HomePage.openCart();
      HomePage.assertProductAdded();
    });
  });

  it('should add more than one product to the shopping list', { tags: ['@frontend', '@cart-ui', '@alternative'] }, () => {
    cy.apiCreateUser({ administrador: 'false' }).then(({ response, user }) => {
      expect(response.status).to.eq(201);

      LoginPage.visit();
      LoginPage.assertLoginPage();
      LoginPage.login(user);
      HomePage.assertLoggedIn();
      HomePage.addSameFirstProductTwice();
      HomePage.openCart();
      HomePage.assertCartHasItems();
    });
  });

  it('should prevent access to the shopping list without authentication', { tags: ['@frontend', '@cart-ui', '@negative'] }, () => {
    cy.visit('/minhaListaDeProdutos');

    cy.url().should('include', '/login');
    cy.contains(/login|entrar/i).should('be.visible');
  });
});
