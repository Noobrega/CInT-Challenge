describe('API - Carts', () => {
  it('should create a cart with a valid product', { tags: ['@api', '@carts', '@positive'] }, () => {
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

  it('should create a cart with more than one unit of the same product', { tags: ['@api', '@carts', '@alternative'] }, () => {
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
                  quantidade: 2
                }
              ]
            }
          }).then((createCartResponse) => {
            expect(createCartResponse.status).to.eq(201);
            expect(createCartResponse.body.message).to.eq('Cadastro realizado com sucesso');
          });
        });
      });
    });
  });

  it('should return an error when creating a cart with an invalid product id', { tags: ['@api', '@carts', '@negative'] }, () => {
    cy.apiCreateUser({ administrador: 'true' }).then(({ response, user }) => {
      expect(response.status).to.eq(201);

      cy.apiLogin(user).then((loginResponse) => {
        cy.request({
          method: 'POST',
          url: `${Cypress.env('apiUrl')}/carrinhos`,
          headers: {
            Authorization: loginResponse.body.authorization
          },
          failOnStatusCode: false,
          body: {
            produtos: [
              {
                idProduto: 'produto-invalido',
                quantidade: 1
              }
            ]
          }
        }).then((createCartResponse) => {
          expect(createCartResponse.status).to.eq(400);
          expect(createCartResponse.body.message).to.include('Produto');
        });
      });
    });
  });
});
