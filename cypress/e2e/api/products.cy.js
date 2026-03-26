describe('API - Products', () => {
  it('should create a product with an authenticated admin user', { tags: ['@api', '@products', '@positive'] }, () => {
    cy.apiCreateUser({ administrador: 'true' }).then(({ response, user }) => {
      expect(response.status).to.eq(201);

      cy.apiLogin(user).then((loginResponse) => {
        cy.apiCreateProduct({
          token: loginResponse.body.authorization
        }).then(({ response: createProductResponse, product }) => {
          expect(createProductResponse.status).to.eq(201);
          expect(createProductResponse.body.message).to.eq('Cadastro realizado com sucesso');
          expect(createProductResponse.body._id).to.be.a('string');

          cy.request({
            method: 'GET',
            url: `${Cypress.env('apiUrl')}/produtos/${createProductResponse.body._id}`
          }).then((getProductResponse) => {
            expect(getProductResponse.status).to.eq(200);
            expect(getProductResponse.body.nome).to.eq(product.nome);
            expect(getProductResponse.body.descricao).to.eq(product.descricao);
          });
        });
      });
    });
  });

  it('should create a product with a custom payload and validate it by id', { tags: ['@api', '@products', '@alternative'] }, () => {
    cy.apiCreateUser({ administrador: 'true' }).then(({ response, user }) => {
      expect(response.status).to.eq(201);

      cy.apiLogin(user).then((loginResponse) => {
        cy.apiCreateProduct({
          token: loginResponse.body.authorization,
          product: {
            preco: 150,
            quantidade: 8
          }
        }).then(({ response: createProductResponse, product }) => {
          expect(createProductResponse.status).to.eq(201);

          cy.request({
            method: 'GET',
            url: `${Cypress.env('apiUrl')}/produtos/${createProductResponse.body._id}`
          }).then((getProductResponse) => {
            expect(getProductResponse.status).to.eq(200);
            expect(getProductResponse.body.nome).to.eq(product.nome);
            expect(getProductResponse.body.preco).to.eq(product.preco);
            expect(getProductResponse.body.quantidade).to.eq(product.quantidade);
          });
        });
      });
    });
  });

  it('should return an error when creating a product without authorization', { tags: ['@api', '@products', '@negative'] }, () => {
    cy.generateProduct().then((product) => {
      cy.request({
        method: 'POST',
        url: `${Cypress.env('apiUrl')}/produtos`,
        failOnStatusCode: false,
        body: product
      }).then((createProductResponse) => {
        expect(createProductResponse.status).to.eq(401);
        expect(createProductResponse.body.message).to.include('Token de acesso ausente');
      });
    });
  });
});
