import { selectors } from '../support/selectors';

class LoginPage {
  visit() {
    cy.visit('/login');
  }

  fillEmail(email) {
    cy.get(selectors.login.emailInput).first().clear().type(email);
  }

  fillPassword(password) {
    cy.get(selectors.login.passwordInput).first().clear().type(password, { log: false });
  }

  submit() {
    cy.contains('button', /^entrar$/i).click();
  }

  goToRegistration() {
    cy.contains('a', /cadastre-se/i).click();
  }

  login(credentials) {
    this.fillEmail(credentials.email);
    this.fillPassword(credentials.password);
    this.submit();
  }

  assertLoginPage() {
    cy.url().should('include', '/login');
    cy.contains(/login|entrar/i).should('be.visible');
  }
}

export default new LoginPage();
