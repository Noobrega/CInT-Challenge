import LoginPage from '../../pageObjects/LoginPage';
import HomePage from '../../pageObjects/HomePage';

describe('Frontend - Login', () => {
  it('should log in with a valid user', { tags: ['@frontend', '@login-ui', '@positive'] }, () => {
    cy.apiCreateUser({ administrador: 'true' }).then(({ response, user }) => {
      expect(response.status).to.eq(201);

      LoginPage.visit();
      LoginPage.assertLoginPage();
      LoginPage.login(user);

      HomePage.assertLoggedIn();
    });
  });

  it('should log in with a regular user', { tags: ['@frontend', '@login-ui', '@alternative'] }, () => {
    cy.apiCreateUser({ administrador: 'false' }).then(({ response, user }) => {
      expect(response.status).to.eq(201);

      LoginPage.visit();
      LoginPage.assertLoginPage();
      LoginPage.login(user);

      HomePage.assertLoggedIn();
    });
  });

  it('should show an error with invalid credentials', { tags: ['@frontend', '@login-ui', '@negative'] }, () => {
    LoginPage.visit();
    LoginPage.assertLoginPage();
    LoginPage.login({
      email: 'invalid-user@mail.com',
      password: 'invalid-password'
    });

    cy.contains(/email e\/ou senha|problemas com o login/i).should('be.visible');
    cy.url().should('include', '/login');
  });
});
