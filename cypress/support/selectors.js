export const selectors = {
  login: {
    emailInput: 'input[data-testid="email"], input[name="email"], input[type="email"]',
    passwordInput: 'input[data-testid="senha"], input[name="password"], input[type="password"]'
  },
  register: {
    nameInput: 'input[data-testid="nome"], input[name="nome"]',
    emailInput: 'input[data-testid="email"], input[name="email"], input[type="email"]',
    passwordInput: 'input[data-testid="password"], input[name="password"], input[type="password"]',
    adminCheckbox: 'input[data-testid="checkbox"], input[name="administrador"], input[type="checkbox"]'
  }
};
