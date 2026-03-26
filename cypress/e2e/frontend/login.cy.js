import LoginPage from '../../pageObjects/LoginPage';
import HomePage from '../../pageObjects/HomePage';

describe('Frontend - Login', () => {
  it('deve realizar login com um usuario valido', () => {
    cy.apiCreateUser({ administrador: 'true' }).then(({ response, user }) => {
      expect(response.status).to.eq(201);

      LoginPage.visit();
      LoginPage.assertLoginPage();
      LoginPage.login(user);

      cy.contains(/login realizado com sucesso/i).should('be.visible');
      HomePage.assertLoggedIn();
    });
  });
});
