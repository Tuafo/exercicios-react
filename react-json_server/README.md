# Cadastro de Produtos (React + JSON Server)

Aplicação React que consome uma API fake com JSON Server para cadastro e listagem de produtos.

## Como rodar

Terminal 1 — JSON Server (API):
```bash
npm install
npm run dev:server
```

Terminal 2 — React (Vite):
```bash
npm run dev
```

A API roda em `http://localhost:3001` e o React em `http://localhost:5173`.

## Funcionalidades

- Listagem de produtos consumindo API com `fetch`
- Formulário com 3 campos (nome, preço, categoria)
- Cadastro de novos produtos via `POST`
- Atualização automática da lista após cadastro
- Interface limpa e organizada

## Tecnologias

- React + Vite
- JSON Server
- `useState` e `useEffect`