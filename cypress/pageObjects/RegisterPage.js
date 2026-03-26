import { selectors } from '../support/selectors';

class RegisterPage {
  assertRegisterPage() {
    cy.url().should('include', '/cadastrarusuarios');
    cy.contains(/cadastro|cadastrar/i).should('be.visible');
  }

  fillName(name) {
    cy.get(selectors.register.nameInput).first().clear().type(name);
  }

  fillEmail(email) {
    cy.get(selectors.register.emailInput).first().clear().type(email);
  }

  fillPassword(password) {
    cy.get(selectors.register.passwordInput).first().clear().type(password, { log: false });
  }

  checkAdmin() {
    cy.get('body').then(($body) => {
      if ($body.find(selectors.register.adminCheckbox).length > 0) {
        cy.get(selectors.register.adminCheckbox).first().check({ force: true });
      }
    });
  }

  submit() {
    cy.contains('button', /^cadastrar$/i).click();
  }

  register(user) {
    this.fillName(user.nome);
    this.fillEmail(user.email);
    this.fillPassword(user.password);
    this.checkAdmin();
    this.submit();
  }
}

export default new RegisterPage();
