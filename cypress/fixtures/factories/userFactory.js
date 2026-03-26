const randomId = () => `${Date.now()}${Cypress._.random(1000, 9999)}`;

export const buildUserPayload = (overrides = {}) => {
  const id = randomId();

  return {
    nome: `QA User ${id}`,
    email: `qa.user.${id}@mail.com`,
    password: 'Teste@123',
    administrador: 'true',
    ...overrides
  };
};
