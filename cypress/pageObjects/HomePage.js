class HomePage {
  assertLoggedIn() {
    cy.url().should('not.include', '/login');
    cy.contains(/logout|home|lista de compras|carrinho/i).should('be.visible');
  }

  addFirstProductToCart() {
    cy.contains('button', /adicionar na lista|adicionar no carrinho/i)
      .first()
      .click();
  }

  openCart() {
    cy.contains('a,button', /lista de compras|carrinho/i).first().click();
  }

  assertProductAdded() {
    cy.contains(/produto adicionado|lista de compras|carrinho/i).should('be.visible');
  }
}

export default new HomePage();
