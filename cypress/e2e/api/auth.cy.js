describe('API - Autenticacao', () => {
  it('deve realizar login com sucesso e retornar um token', () => {
    cy.apiCreateUser({ administrador: 'true' }).then(({ response, user }) => {
      expect(response.status).to.eq(201);

      cy.apiLogin(user).then((loginResponse) => {
        expect(loginResponse.status).to.eq(200);
        expect(loginResponse.body.message).to.eq('Login realizado com sucesso');
        expect(loginResponse.body.authorization).to.be.a('string').and.not.be.empty;
      });
    });
  });
});
