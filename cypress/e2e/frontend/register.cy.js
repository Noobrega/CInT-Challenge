import LoginPage from '../../pageObjects/LoginPage';
import RegisterPage from '../../pageObjects/RegisterPage';
import HomePage from '../../pageObjects/HomePage';

describe('Frontend - Cadastro de usuario', () => {
  it('deve cadastrar um novo usuario com sucesso', () => {
    cy.generateUser({ administrador: 'true' }).then((user) => {
      LoginPage.visit();
      LoginPage.goToRegistration();
      RegisterPage.assertRegisterPage();
      RegisterPage.register(user);

      cy.contains(/cadastro realizado com sucesso/i).should('be.visible');
      HomePage.assertLoggedIn();
    });
  });
});
