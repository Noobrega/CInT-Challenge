import LoginPage from '../../pageObjects/LoginPage';
import RegisterPage from '../../pageObjects/RegisterPage';
import HomePage from '../../pageObjects/HomePage';

describe('Frontend - User registration', () => {
  it('should register a new user successfully', { tags: ['@frontend', '@register', '@positive'] }, () => {
    cy.generateUser({ administrador: 'true' }).then((user) => {
      LoginPage.visit();
      LoginPage.goToRegistration();
      RegisterPage.assertRegisterPage();
      RegisterPage.register(user);

      cy.contains(/cadastro realizado com sucesso/i).should('be.visible');
      HomePage.assertLoggedIn();
    });
  });

  it('should register a regular user successfully', { tags: ['@frontend', '@register', '@alternative'] }, () => {
    cy.generateUser({ administrador: 'false' }).then((user) => {
      LoginPage.visit();
      LoginPage.goToRegistration();
      RegisterPage.assertRegisterPage();
      RegisterPage.register(user);

      cy.contains(/cadastro realizado com sucesso/i).should('be.visible');
      HomePage.assertLoggedIn();
    });
  });

  it('should show an error when trying to register with an existing email', { tags: ['@frontend', '@register', '@negative'] }, () => {
    cy.apiCreateUser({ administrador: 'true' }).then(({ response, user }) => {
      expect(response.status).to.eq(201);

      LoginPage.visit();
      LoginPage.goToRegistration();
      RegisterPage.assertRegisterPage();
      RegisterPage.register(user);

      RegisterPage.assertValidationMessage(/email/i);
      cy.url().should('include', '/cadastrarusuarios');
    });
  });
});
