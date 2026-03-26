const randomId = () => `${Date.now()}${Cypress._.random(1000, 9999)}`;

export const buildProductPayload = (overrides = {}) => {
  const id = randomId();

  return {
    nome: `Produto QA ${id}`,
    preco: 99,
    descricao: `Produto criado automaticamente ${id}`,
    quantidade: 5,
    ...overrides
  };
};
