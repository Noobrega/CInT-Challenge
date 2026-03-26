# Desafio QA CI&T - ServeRest com Cypress

[![Badge ServeRest](https://img.shields.io/badge/API-ServeRest-green)](https://github.com/ServeRest/ServeRest/)

Projeto de automacao de testes criado com Cypress e JavaScript para validar o frontend e a API da aplicacao ServeRest.

## Tecnologias e padroes utilizados

- Cypress
- JavaScript
- Page Objects para os cenarios E2E
- Factories para massa de teste dinamica
- Custom Commands para reutilizacao de chamadas de API

## Cenarios implementados

### Frontend E2E

1. Cadastro de novo usuario com sucesso
2. Login com usuario valido
3. Adicao de produto na lista de compras

### API

1. Login com retorno de token
2. Cadastro e consulta de produto por ID
3. Criacao de carrinho com produto valido

## Estrutura do projeto

```text
cypress
|-- e2e
|   |-- api
|   `-- frontend
|-- fixtures
|   `-- factories
|-- pageObjects
`-- support
```

## Como executar

### 1. Instalar dependencias

```bash
npm install
```

### 2. Executar em modo interativo

```bash
npm run cy:open
```

### 3. Executar todos os testes em modo headless

```bash
npm run test:all
```

### 4. Executar apenas os cenarios de frontend

```bash
npm run test:e2e
```

### 5. Executar apenas os cenarios de API

```bash
npm run test:api
```

## Observacoes

- O projeto usa dados dinamicos para evitar colisao entre execucoes.
- Como o ambiente online do ServeRest e compartilhado, ocasionalmente podem existir variacoes de dados e disponibilidade.
- Os seletores do frontend foram organizados para facilitar manutencao via Page Objects.

## Publicacao no GitHub

1. Inicialize o repositorio com `git init`
2. Faça commits pequenos e descritivos
3. Crie um repositorio publico no GitHub
4. Adicione o remoto e publique com `git push -u origin main`

## Links alvo

- Frontend: https://front.serverest.dev/
- Swagger/API: https://serverest.dev/
