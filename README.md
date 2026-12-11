# API Express - Arquitetura em Camadas

API RESTful desenvolvida em Node.js com Express para fins didáticos e aplicação de boas práticas de mercado. O projeto utiliza arquitetura em camadas (Layered Architecture), persistência de dados com PostgreSQL via Prisma ORM e autenticação baseada em tokens JWT.

## Arquitetura do Projeto

O sistema segue o padrão de separação de responsabilidades (Separation of Concerns), dividindo o fluxo da aplicação nas seguintes camadas:

```text
├── prisma/                      # Esquema do banco de dados e migrações do Prisma
├── src/
│   ├── controllers/             # Recebem as requisições HTTP, validam entradas e retornam respostas
│   │   └── loginController.js
│   ├── database/                # Instância e configuração de conexão com o Prisma
│   │   └── connection.js
│   ├── generated/               # Cliente Prisma gerado automaticamente
│   │   └── prisma/
│   ├── routes/                  # Definição dos endpoints e agrupamento de rotas
│   │   ├── contactRouter.js
│   │   ├── index.js
│   │   └── loginRouter.js
│   ├── services/                # Regras de negócio e comunicação com o banco via Prisma
│   │   ├── authService.js
│   │   └── userService.js
│   ├── app.js                   # Configuração da instância do Express e middlewares globais
│   └── server.js                # Ponto de entrada e inicialização do servidor
├── .env                         # Variáveis de ambiente (não versionado)
├── .gitignore                   # Arquivos e pastas ignorados pelo Git
├── package.json                 # Dependências e scripts da aplicação
├── package-lock.json            # Controle exato das versões instaladas
├── prisma7.config.ts            # Configurações do Prisma 7
└── README.md                    # Documentação do projeto
```

## Fluxo de Execução

1. **Routes:** Recebe a chamada da URL e direciona para o controlador responsável (`loginRouter` ou `contactRouter`).
2. **Controllers:** Extrai dados da requisição (`req`), aciona a camada de serviço e devolve o status HTTP (`res`).
3. **Services:** Executa a regra de negócio da aplicação, realiza criptografia de senhas, valida tokens e consulta o banco de dados.
4. **Database / Prisma:** Gerencia a comunicação direta e tipada com o banco de dados PostgreSQL.

## Tecnologias Utilizadas

- **Node.js** - Ambiente de execução JavaScript
- **Express** - Framework web para construção das rotas e middlewares
- **PostgreSQL** - Banco de dados relacional
- **Prisma ORM (v7)** - Mapeamento objeto-relacional, migrações e cliente de banco de dados
- **JSON Web Token (JWT)** - Autenticação e geração de tokens de acesso
- **Bcrypt.js** - Criptografia e validação de senhas
- **CORS** - Controle de acesso entre origens
- **Dotenv** - Gerenciamento de variáveis de ambiente

## Como Executar o Projeto

1. **Instale as dependências:**

   ```bash
   npm install
   ```

2. **Configure as variáveis de ambiente:**
   Crie um arquivo `.env` na raiz do projeto com a URL de conexão do PostgreSQL, o segredo do JWT e a porta do servidor:

   ```env
   DATABASE_URL="postgresql://usuario:senha@localhost:5432/nome_do_banco?schema=public"
   JWT_SECRET="sua_chave_secreta"
   PORT=3000
   ```

3. **Execute as migrações e gere o cliente do Prisma:**

   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

4. **Inicie o servidor:**

   ```bash
   npm run dev
   ```
