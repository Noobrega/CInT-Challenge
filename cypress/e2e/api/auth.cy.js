describe('API - Authentication', () => {
  it('should log in successfully and return an authorization token', { tags: ['@api', '@auth', '@positive'] }, () => {
    cy.apiCreateUser({ administrador: 'true' }).then(({ response, user }) => {
      expect(response.status).to.eq(201);

      cy.apiLogin(user).then((loginResponse) => {
        expect(loginResponse.status).to.eq(200);
        expect(loginResponse.body.message).to.eq('Login realizado com sucesso');
        expect(loginResponse.body.authorization).to.be.a('string').and.not.be.empty;
      });
    });
  });

  it('should authenticate a regular user successfully', { tags: ['@api', '@auth', '@alternative'] }, () => {
    cy.apiCreateUser({ administrador: 'false' }).then(({ response, user }) => {
      expect(response.status).to.eq(201);

      cy.apiLogin(user).then((loginResponse) => {
        expect(loginResponse.status).to.eq(200);
        expect(loginResponse.body.message).to.eq('Login realizado com sucesso');
        expect(loginResponse.body.authorization).to.match(/^Bearer\s.+/);
      });
    });
  });

  it('should return an error for an invalid password', { tags: ['@api', '@auth', '@negative'] }, () => {
    cy.apiCreateUser({ administrador: 'true' }).then(({ response, user }) => {
      expect(response.status).to.eq(201);

      cy.request({
        method: 'POST',
        url: `${Cypress.env('apiUrl')}/login`,
        failOnStatusCode: false,
        body: {
          email: user.email,
          password: 'invalid-password'
        }
      }).then((loginResponse) => {
        expect(loginResponse.status).to.eq(401);
        expect(loginResponse.body.message).to.include('Email e/ou senha');
      });
    });
  });
});
