import LoginPage from '../../pageObjects/LoginPage';
import HomePage from '../../pageObjects/HomePage';

describe('Frontend - Lista de compras', () => {
  it('deve adicionar um produto a lista de compras', () => {
    cy.apiCreateUser({ administrador: 'false' }).then(({ response, user }) => {
      expect(response.status).to.eq(201);

      LoginPage.visit();
      LoginPage.login(user);
      HomePage.assertLoggedIn();
      HomePage.addFirstProductToCart();
      HomePage.openCart();
      HomePage.assertProductAdded();
    });
  });
});
