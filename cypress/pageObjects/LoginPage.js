class LoginPage {
  selectors = {
    emailInput: 'input[data-testid="email"], input[name="email"], input[type="email"]',
    passwordInput: 'input[data-testid="senha"], input[data-testid="password"], input[name="senha"], input[name="password"], input[type="password"]',
    submitButton: 'button[data-testid="entrar"], button[type="submit"]'
  };

  visit() {
    cy.visit('/login');
  }

  fillEmail(email) {
    cy.get(this.selectors.emailInput).first().clear().type(email);
  }

  fillPassword(password) {
    cy.get(this.selectors.passwordInput).first().clear().type(password, { log: false });
  }

  submit() {
    cy.get('body').then(($body) => {
      if ($body.find(this.selectors.submitButton).length > 0) {
        cy.get(this.selectors.submitButton).contains(/entrar/i).click();
        return;
      }

      cy.contains('button', /entrar/i).click();
    });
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
    cy.get(this.selectors.emailInput).should('be.visible');
    cy.get(this.selectors.passwordInput).should('be.visible');
  }
}

export default new LoginPage();
