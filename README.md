# API Express - Arquitetura em Camadas

API RESTful desenvolvida em Node.js com Express para fins didáticos e aplicação de boas práticas de mercado. O projeto utiliza arquitetura em camadas (Layered Architecture), integração híbrida com PostgreSQL e Firebase, controle de taxa de requisições e documentação via Swagger.

## Arquitetura do Projeto

O sistema segue o padrão de separação de responsabilidades (Separation of Concerns), dividindo o fluxo da aplicação nas seguintes camadas:

```text
├── src/
│   ├── config/                  # Configurações e conexões externas (PostgreSQL e Firebase)
│   │   ├── firebase.js
│   │   └── postgres.js
│   ├── controllers/             # Recebem as requisições HTTP, validam entradas e retornam respostas
│   │   └── userController.js
│   ├── middlewares/             # Interceptadores de requisições (rate limit, autenticação, erros)
│   │   └── rateLimiter.js
│   ├── repositories/            # Camada de acesso a dados isolada por tecnologia
│   │   ├── firebase/
│   │   │   └── authRepository.js
│   │   └── postgres/
│   │       └── userRepository.js
│   ├── routes/                  # Definição dos endpoints e agrupamento de rotas
│   │   ├── index.js
│   │   └── userRouter.js
│   ├── services/                # Regras de negócio e orquestração entre repositórios
│   │   └── userService.js
│   ├── app.js                   # Configuração da instância do Express e middlewares globais
│   └── server.js                # Ponto de entrada e inicialização do servidor
├── .env                         # Variáveis de ambiente (não versionado)
├── .gitignore                   # Arquivos e pastas ignorados pelo Git
├── package.json                 # Dependências e scripts da aplicação
└── README.md                    # Documentação do projeto
```

## Fluxo de Execução

1. **Routes:** Recebe a chamada da URL e direciona para o controlador responsável.
2. **Middlewares:** Aplica regras intermediárias (como o limite de requisições) antes de chegar ao controlador.
3. **Controllers:** Extrai dados da requisição (`req`), aciona a camada de serviço e devolve o status HTTP (`res`).
4. **Services:** Executa a regra de negócio da aplicação, integrando dados do Firebase e do PostgreSQL quando necessário.
5. **Repositories:** Realiza a comunicação direta com os bancos de dados e serviços externos.

## Tecnologias Utilizadas

- **Node.js** (ES Modules)
- **Express** (`^5.2.1`) - Framework web
- **PostgreSQL** - Banco de dados relacional
- **Firebase** - Autenticação e serviços em nuvem
- **Express Rate Limit** (`^8.7.5`) - Proteção contra excesso de requisições
- **Swagger JSDoc & Swagger UI Express** - Documentação interativa da API
- **Dotenv** (`^18.0.10`) - Gerenciamento de variáveis de ambiente
- **Nodemon** - Reinicialização automática em ambiente de desenvolvimento

## Como Executar o Projeto

1. **Instale as dependências:**

   ```bash
   npm install
   ```

2. **Configure as variáveis de ambiente:**
   Crie um arquivo `.env` na raiz do projeto com as credenciais do PostgreSQL, Firebase e a porta do servidor.

3. **Inicie o servidor em modo de desenvolvimento:**
   ```bash
   npm run dev
   ```
