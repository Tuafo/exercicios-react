# Exercícios React

Repositório com 3 projetos React independentes para exercícios práticos.

## Projetos

| Pasta | Tema | Descrição |
|-------|------|-----------|
| [`react-calculadora`](./react-calculadora) | Calculadora | 5 operações matemáticas com interface estilizada |
| [`react-fundamentos`](./react-fundamentos) | Fundamentos | Componentes com ternário, condicional e renderização |
| [`react-json_server`](./react-json_server) | JSON Server | CRUD de produtos com API fake |

## Como usar

Cada pasta é um projeto Vite + React independente. Para rodar:

```bash
cd <nome-da-pasta>
npm install
npm run dev
```

O `react-json_server` também precisa do JSON Server rodando:

```bash
npm run dev:server    # Terminal 1
npm run dev           # Terminal 2
```