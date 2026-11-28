# Santozs — PortfolioMais

Aplicação web desenvolvida para centralizar o acesso aos portfólios escolares e registros acadêmicos das áreas do **SESI** (Ensino Médio) e do **SENAI** (Curso Técnico em Informática para Internet).

---

## Funcionalidades

- **Autenticação:** Tela de login com validação via API, senha criptografada (`bcrypt`) e controle de sessão com token JWT.
- **Seleção de Portais:** Escolha entre os ambientes **SESI** e **SENAI**.
- **Navegação por Matérias:**
  - **SESI:** Matemática, Linguagens, Naturezas e Humanas.
  - **SENAI:** Teste de Back-end, Interação com APIs, Projeto Front-end, Projeto de Back-end, Desenvolvimento de APIs, Banco de Dados, Codificação para Front-end e Codificação para Back-end.
- **Portfólio Digital:** Exibição organizada de identificação do estudante, reflexões anuais, fundamentos bimestrais, participação em sala e projetos desenvolvidos.

---

## Tecnologias Utilizadas

- **Frontend:** React, Vite, HTML5 e CSS3.
- **Backend:** Node.js, Express, Sequelize ORM e JWT (`jsonwebtoken`).
- **Banco de Dados:** MySQL (com suporte alternativo a SQLite).

---

## Estrutura do Projeto

```text
santozs/
├── backend/       # API REST, modelos do banco de dados e autenticação
├── frontend/      # Interface em React, páginas dos portfólios e estilos
└── package.json   # Scripts unificados para rodar frontend e backend juntos
```

---

## Como Executar

### Pré-requisitos
- Node.js (versão 18 ou superior)
- MySQL ativo (ou configurado para SQLite no arquivo `backend/.env`)

### Passo a passo

1. **Instale todas as dependências do projeto:**
   ```bash
   npm run install:all
   ```

2. **Inicie o servidor (API + Interface):**
   ```bash
   npm run dev
   ```

3. **Acesse no navegador:**
   Abra `http://localhost:5173` e utilize o usuário e senha configurados no arquivo `backend/src/server.js`.

### Outros Comandos Úteis

- `npm run build` — Gera a versão de produção do frontend.
- `npm run start` — Compila o frontend e inicia o servidor em produção na porta `3000`.
- `npm run test` — Executa os testes automatizados do projeto.