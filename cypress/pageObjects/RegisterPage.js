class RegisterPage {
  selectors = {
    nameInput: 'input[data-testid="nome"], input[name="nome"]',
    emailInput: 'input[data-testid="email"], input[name="email"], input[type="email"]',
    passwordInput: 'input[data-testid="password"], input[name="password"], input[type="password"]',
    adminCheckbox: 'input[data-testid="checkbox"], input[name="administrador"], input[type="checkbox"]'
  };

  assertRegisterPage() {
    cy.url().should('include', '/cadastrarusuarios');
    cy.contains(/cadastro|cadastrar/i).should('be.visible');
  }

  fillName(name) {
    cy.get(this.selectors.nameInput).first().clear().type(name);
  }

  fillEmail(email) {
    cy.get(this.selectors.emailInput).first().clear().type(email);
  }

  fillPassword(password) {
    cy.get(this.selectors.passwordInput).first().clear().type(password, { log: false });
  }

  checkAdmin() {
    cy.get('body').then(($body) => {
      if ($body.find(this.selectors.adminCheckbox).length > 0) {
        cy.get(this.selectors.adminCheckbox).first().check({ force: true });
      }
    });
  }

  submit() {
    cy.contains('button', /^cadastrar$/i).click();
  }

  assertValidationMessage(message) {
    cy.contains(message).should('be.visible');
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
