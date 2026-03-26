describe('API - Produtos', () => {
  it('deve cadastrar um produto com usuario administrador autenticado', () => {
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
});
