import LoginPage from '../../pageObjects/LoginPage';
import HomePage from '../../pageObjects/HomePage';

describe('Frontend - Checkout handoff flow', () => {
  it('should move a selected product from the shopping list to the cart page', { tags: ['@frontend', '@checkout', '@positive'] }, () => {
    cy.apiCreateUser({ administrador: 'false' }).then(({ response, user }) => {
      expect(response.status).to.eq(201);

      LoginPage.visit();
      LoginPage.assertLoginPage();
      LoginPage.login(user);
      HomePage.assertLoggedIn();
      HomePage.addFirstProductToCart();
      HomePage.openCart();
      HomePage.assertProductAdded();
      HomePage.sendShoppingListToCart();
      HomePage.assertCartPage();
    });
  });
});
