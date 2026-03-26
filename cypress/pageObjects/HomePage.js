class HomePage {
  selectors = {
    addToCartButton: 'button[data-testid="adicionarNaLista"], button[data-testid="adicionar"], button.btn.btn-primary',
    shoppingListLink: '[data-testid="lista-de-compras"], a[href*="minhaListaDeProdutos"], a[data-testid="lista-de-compras"]',
    productName: '.card-title, h5.card-title, [data-testid="product-detail-name"]',
    shoppingListToCartButton: 'button[data-testid="adicionar carrinho"], button[data-testid="adicionarCarrinho"], button[data-testid="checkout-products"]',
    cartPageHeading: 'h1',
    emptyCartMessage: '[data-testid="shopping-cart-empty-message"]'
  };

  assertLoggedIn() {
    cy.url().should('include', '/home');
    cy.contains(/home|lista de compras|logout/i).should('be.visible');
  }

  addFirstProductToCart() {
    cy.get(this.selectors.productName)
      .first()
      .invoke('text')
      .then((productName) => {
        cy.wrap(productName.trim()).as('selectedProductName');
      });

    cy.get(this.selectors.addToCartButton)
      .contains(/adicionar/i)
      .first()
      .click({ force: true });
  }

  addSameFirstProductTwice() {
    cy.get(this.selectors.productName)
      .first()
      .invoke('text')
      .then((productName) => {
        cy.wrap(productName.trim()).as('selectedProductName');
      });

    cy.get(this.selectors.addToCartButton)
      .filter((_, element) => /adicionar/i.test(element.innerText))
      .first()
      .click({ force: true });

    cy.get(this.selectors.addToCartButton)
      .filter((_, element) => /adicionar/i.test(element.innerText))
      .first()
      .click({ force: true });
  }

  addProductToCartByIndex(index) {
    cy.get(this.selectors.addToCartButton)
      .filter((_, element) => /adicionar/i.test(element.innerText))
      .eq(index)
      .click({ force: true });
  }

  openCart() {
    cy.get('body').then(($body) => {
      if ($body.find(this.selectors.shoppingListLink).length > 0) {
        cy.get(this.selectors.shoppingListLink).first().click({ force: true });
        return;
      }

      cy.contains('a,button', /lista de compras|carrinho/i).first().click({ force: true });
    });
  }

  assertProductAdded() {
    cy.url().should('include', '/minhaListaDeProdutos');
    cy.get('@selectedProductName').then((productName) => {
      if (productName) {
        cy.contains(String(productName)).should('be.visible');
      }
    });
    cy.contains(/lista de compras|adicionar no carrinho|limpar lista|excluir/i).should('be.visible');
  }

  assertCartHasItems() {
    cy.url().should('include', '/minhaListaDeProdutos');
    cy.contains(/lista de compras|minha lista|produto|total/i).should('be.visible');
    cy.get('@selectedProductName').then((productName) => {
      if (productName) {
        cy.contains(String(productName)).should('be.visible');
      }
    });
  }

  sendShoppingListToCart() {
    cy.get(this.selectors.shoppingListToCartButton)
      .first()
      .click({ force: true });
  }

  assertCartPage() {
    cy.url().should('include', '/carrinho');
    cy.get(this.selectors.cartPageHeading)
      .should('be.visible')
      .invoke('text')
      .then((headingText) => {
        const normalizedHeading = headingText
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase()
          .trim();

        expect(normalizedHeading).to.include('em construcao aguarde');
      });
  }
}

export default new HomePage();
