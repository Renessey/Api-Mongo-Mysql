# 🚀 API Dual-Banco — Node.js + MySQL + MongoDB

Aplicação backend desenvolvida em **Node.js** com **arquitetura em camadas**, capaz de subir dois bancos de dados simultaneamente via **Docker Compose**: MySQL (relacional) e MongoDB (não-relacional). Cada banco possui um CRUD completo com validações, paginação e tratamento de erros padronizado.

---

## 📋 Índice

- [Tecnologias](#-tecnologias)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação e Execução](#-instalação-e-execução)
- [Populando os Bancos](#-populando-os-bancos)
- [Endpoints da API](#-endpoints-da-api)
- [Variáveis de Ambiente](#-variáveis-de-ambiente)

---

## 🛠 Tecnologias

| Camada           | Tecnologia                  |
|------------------|-----------------------------|
| Runtime          | Node.js 20                  |
| Framework HTTP   | Express 4                   |
| ORM (MySQL)      | Sequelize 6                 |
| ODM (MongoDB)    | Mongoose 8                  |
| Banco Relacional | MySQL 8.0                   |
| Banco NoSQL      | MongoDB 7.0                 |
| Orquestração     | Docker Compose              |
| Variáveis de Env | dotenv                      |

---

## 🗂 Estrutura do Projeto

```
projeto-node/
├── docker-compose.yml
├── Dockerfile
├── .env
├── .env.example
├── package.json
├── scripts/
│   └── popular-banco.js          # Seed de dados de exemplo
└── src/
    ├── servidor.js               # Ponto de entrada
    ├── app.js                    # Configuração do Express
    ├── configuracao/
    │   ├── mysql.js              # Conexão Sequelize
    │   └── mongodb.js            # Conexão Mongoose
    ├── middlewares/
    │   ├── logger.js             # Log de requisições
    │   └── tratador-erros.js     # Tratamento global de erros
    ├── utilitarios/
    │   ├── erro-aplicacao.js     # Classe de erro customizada
    │   └── resposta.js           # Helpers de resposta
    └── modulos/
        ├── clientes/             # CRUD MySQL
        │   ├── modelo.js
        │   ├── repositorio/
        │   ├── servico/
        │   ├── controlador/
        │   └── rotas/
        └── produtos/             # CRUD MongoDB
            ├── modelo.js
            ├── repositorio/
            ├── servico/
            ├── controlador/
            └── rotas/
```

---

## ✅ Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Docker](https://docs.docker.com/get-docker/) — versão 24+
- [Docker Compose](https://docs.docker.com/compose/install/) — versão 2.20+
- [Node.js](https://nodejs.org/) — versão 20+ *(apenas se quiser rodar sem Docker)*

---

## ⚡ Instalação e Execução

### Opção 1 — Com Docker (recomendado)

```bash
# 1. Clone o repositório
git clone <url-do-repositorio>
cd projeto-node

# 2. Copie o arquivo de variáveis de ambiente
cp .env.example .env

# 3. Suba todos os serviços (app + MySQL + MongoDB)
docker compose up --build

# Para rodar em segundo plano:
docker compose up --build -d

# 4. Acompanhe os logs
docker compose logs -f app
```

A API estará disponível em: **http://localhost:3000**

---

### Opção 2 — Sem Docker (apenas a aplicação)

> Os bancos de dados precisam estar rodando localmente ou via Docker.

```bash
# 1. Suba apenas os bancos via Docker
docker compose up mysql mongodb -d

# 2. Instale as dependências do Node.js
npm install

# 3. Copie e ajuste o .env (aponte MYSQL_HOST e MONGO_HOST para localhost)
cp .env.example .env

# 4. Inicie a aplicação
npm run dev       # modo desenvolvimento (nodemon)
# ou
npm run iniciar   # modo produção
```

---

## 🌱 Populando os Bancos

Para inserir dados de exemplo nos dois bancos:

```bash
# Com Docker:
docker compose exec app npm run seed

# Sem Docker (localmente):
npm run seed
```

Isso irá inserir **5 clientes** no MySQL e **5 produtos** no MongoDB.

---

## 🔌 Endpoints da API

### Status

| Método | Rota     | Descrição            |
|--------|----------|----------------------|
| GET    | /saude   | Verifica se a API está no ar |

---

### Clientes — MySQL

| Método | Rota              | Descrição                        |
|--------|-------------------|----------------------------------|
| GET    | /clientes         | Lista clientes (paginado)        |
| GET    | /clientes/:id     | Busca cliente por ID             |
| POST   | /clientes         | Cria novo cliente                |
| PUT    | /clientes/:id     | Atualiza cliente                 |
| DELETE | /clientes/:id     | Remove cliente                   |

**Query params para listagem:**
- `pagina` — número da página (padrão: 1)
- `limite` — registros por página (padrão: 10)
- `busca` — filtra por nome ou e-mail

**Exemplo de body para criar cliente:**
```json
{
  "nome": "Maria Souza",
  "email": "maria@email.com",
  "cpf": "123.456.789-00",
  "telefone": "(11) 91234-5678"
}
```

---

### Produtos — MongoDB

| Método | Rota                   | Descrição                        |
|--------|------------------------|----------------------------------|
| GET    | /produtos              | Lista produtos (paginado)        |
| GET    | /produtos/categorias   | Lista categorias únicas          |
| GET    | /produtos/:id          | Busca produto por ID             |
| POST   | /produtos              | Cria novo produto                |
| PUT    | /produtos/:id          | Atualiza produto                 |
| DELETE | /produtos/:id          | Remove produto                   |

**Query params para listagem:**
- `pagina` — número da página (padrão: 1)
- `limite` — registros por página (padrão: 10)
- `busca` — busca textual em nome, descrição e categoria
- `categoria` — filtra por categoria

**Exemplo de body para criar produto:**
```json
{
  "nome": "Tênis Running Pro",
  "descricao": "Tênis para corrida com amortecimento avançado.",
  "preco": 349.90,
  "estoque": 50,
  "categoria": "Calçados",
  "sku": "TEN-001",
  "atributos": {
    "cor": "Preto",
    "tamanho": "42"
  }
}
```

---

## 🔧 Variáveis de Ambiente

| Variável          | Descrição                    | Padrão             |
|-------------------|------------------------------|--------------------|
| PORTA_APP         | Porta da aplicação           | 3000               |
| AMBIENTE          | Ambiente de execução         | desenvolvimento    |
| MYSQL_HOST        | Host do MySQL                | mysql              |
| MYSQL_PORTA       | Porta do MySQL               | 3306               |
| MYSQL_BANCO       | Nome do banco MySQL          | loja_db            |
| MYSQL_USUARIO     | Usuário do MySQL             | usuario_app        |
| MYSQL_SENHA       | Senha do MySQL               | —                  |
| MYSQL_ROOT_SENHA  | Senha root do MySQL          | —                  |
| MONGO_HOST        | Host do MongoDB              | mongodb            |
| MONGO_PORTA       | Porta do MongoDB             | 27017              |
| MONGO_BANCO       | Nome do banco MongoDB        | catalogo_db        |
| MONGO_USUARIO     | Usuário do MongoDB           | usuario_mongo      |
| MONGO_SENHA       | Senha do MongoDB             | —                  |

---

## 🛑 Encerrando os Serviços

```bash
# Para todos os containers
docker compose down

# Para e remove volumes (apaga dados dos bancos)
docker compose down -v
```

---

## 📐 Arquitetura em Camadas

```
Requisição HTTP
      ↓
   Rotas          → define os endpoints e chama o controlador
      ↓
 Controlador      → recebe req/res, delega para o serviço
      ↓
   Serviço        → regras de negócio, validações de domínio
      ↓
 Repositório      → acesso ao banco de dados (Sequelize / Mongoose)
      ↓
   Modelo         → definição da entidade (tabela / schema)
```
