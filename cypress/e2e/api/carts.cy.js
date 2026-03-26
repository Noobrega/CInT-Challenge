describe('API - Carrinhos', () => {
  it('deve criar um carrinho com um produto valido', () => {
    cy.apiCreateUser({ administrador: 'true' }).then(({ response, user }) => {
      expect(response.status).to.eq(201);

      cy.apiLogin(user).then((loginResponse) => {
        const token = loginResponse.body.authorization;

        cy.apiCreateProduct({ token }).then(({ response: createProductResponse }) => {
          expect(createProductResponse.status).to.eq(201);

          cy.request({
            method: 'POST',
            url: `${Cypress.env('apiUrl')}/carrinhos`,
            headers: {
              Authorization: token
            },
            body: {
              produtos: [
                {
                  idProduto: createProductResponse.body._id,
                  quantidade: 1
                }
              ]
            }
          }).then((createCartResponse) => {
            expect(createCartResponse.status).to.eq(201);
            expect(createCartResponse.body.message).to.eq('Cadastro realizado com sucesso');

            cy.request({
              method: 'GET',
              url: `${Cypress.env('apiUrl')}/carrinhos`
            }).then((listCartsResponse) => {
              expect(listCartsResponse.status).to.eq(200);
              expect(listCartsResponse.body.quantidade).to.be.greaterThan(0);
            });
          });
        });
      });
    });
  });
});
