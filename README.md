# post-comment-API
## 🚀 Tecnologias Utilizadas
- Node.js (Runtime)
- Express (Framework Web)
- Sequelize (ORM)
- PostgreSQL (Banco de Dados)
- JWT (Autenticação)
- Zod (Validação de Dados)
- Jest & Supertest (Testes de Integração)
## ⚙️ Pré-requisitos
Para executar o projeto é necessária a instalação do <a href="https://nodejs.org/pt/download" target="_blank">Node</a> e <a href="https://www.postgresql.org/download/" target="_blank">PostgreSQL</a>
## 🔧 Configuração do Ambiente
### Passo a Passo<br>
1. Clone o repositório:<br>
```
git clone https://github.com/iamandreribeiro/post-comment-API.git
```
2. Instale as dependências:<br>
```
npm install
```
3. Crie seu arquivo `.env` na pasta raiz do projeto com as seguintes variáveis de ambiente:<br>
```
PORT: Porta onde o servidor local irá rodar (Ex: "3000")
DATABASE_URL: URL de Conexão com o PostgreSQL (Ex: "postgres://user:password@host:port/dbname")
SECRET: Chave secreta usada para assinar e validar tokens JWT (Ex: "mySuperSecretKey123!")
```
4. Certifique-se que banco de dados utilizado na variável DATABASE_URL existe, e então execute:
```
npx sequelize-cli db:migrate
```
5. Execute o servidor:<br>
```
node --env-file .\.env src/server.js
```
## 🧪 Testes
O projeto possui testes de integração que cobrem os fluxos principais de utilizador e autenticação. <br>
Para executar os testes:
```
npm test
```
## 📚 Documentação da API
### POST /users <br>
Registrar um novo usuário.<br>
Body:<br>
```
{
    "name": "John Doe",
    "username": "JDoe",
    "password": "123456789"
}
```
Response:<br>
```
{
    "id": 1,
    "name": "John Doe",
    "username": "JDoe",
    "updatedAt": "2025-12-13T18:14:00.929Z",
    "createdAt": "2025-12-13T18:14:00.929Z"
}
```
### POST /auth/login <br>
Realizar o login de um usuário já cadastrado e retorna um token JWT válido por uma hora.<br>
Body:<br>
```
{
    "username": "JDoe",
    "password": "123456789"
}
```
Response:<br>
```
{
    "token": "eyJhb...",
    "user": {
        "id": 1,
        "username": "JDoe",
        "name": "John Doe"
    }
}
```
## Todas as demais rotas são autenticação via token JWT
### POST /posts <br>
Criar um novo post.
Body:<br>
```
{
    "body": "Texto do novo post 1"
}
```
Response:<br>
```
{
    "id": 1,
    "body": "Texto do novo post 1",
    "user_id": 1,
    "updatedAt": "2025-12-13T18:22:02.453Z",
    "createdAt": "2025-12-13T18:22:02.453Z"
}
```
### GET /posts <br>
Retornar uma lista de todos os posts.<br>
Response:<br>
```
[
    {
        "id": 1,
        "body": "Texto do post 1",
        "user_id": 1,
        "createdAt": "2025-12-13T18:22:02.453Z",
        "updatedAt": "2025-12-13T18:22:02.453Z",
        "Comments": [
            {
                "id": 1,
                "body": "Comentário 1 do post 1",
                "user_id": 1,
                "post_id": 1,
                "createdAt": "2025-12-13T18:26:49.919Z",
                "updatedAt": "2025-12-13T18:26:49.919Z"
            }, {
                ...
            }, ...
        ]
    },
    {
        "id": 2,
        "body": "Texto do post 2",
        "user_id": 1,
        "createdAt": "2025-12-13T18:22:02.453Z",
        "updatedAt": "2025-12-13T18:22:02.453Z",
        "Comments": []
    },
    {
        "id": 3,
        "body": "Texto do post 3",
        "user_id": 2, ...
    }, ...
]
```
### GET /posts/:userId <br>
Retornar uma lista de todos os posts de um usuário específico.
```
[
    {
        "id": 1,
        "body": "Texto do post 1",
        "user_id": 1,
        "createdAt": "2025-12-13T18:22:02.453Z",
        "updatedAt": "2025-12-13T18:22:02.453Z",
        "Comments": [
            {
                "id": 1,
                "body": "Comentário 1 do post 1",
                "user_id": 1,
                "post_id": 1,
                "createdAt": "2025-12-13T18:26:49.919Z",
                "updatedAt": "2025-12-13T18:26:49.919Z"
            }, {
                ...
            }, ...
        ]
    },
    {
        "id": 2,
        "body": "Texto do post 2",
        "user_id": 1,
        "createdAt": "2025-12-13T18:22:02.453Z",
        "updatedAt": "2025-12-13T18:22:02.453Z",
        "Comments": []
    }
]
```

### PATCH /posts/:id <br>
Editar o conteúdo de um post existente (apenas o dono pode editar).<br>
Body:<br>
```
{
    "body": "Novo texto do post 1"
}
```
Response:<br>
```
{
    "id": 1,
    "body": "Novo texto do post 1",
    "user_id": 1,
    "createdAt": "2025-12-13T18:22:02.453Z",
    "updatedAt": "2025-12-13T18:32:06.746Z"
}
```
### DELETE /posts/:id <br>
Remover um post (apenas o dono pode remover).<br>
Response:<br>
```
{
    "message": "Post deleted successfully."
}
```

### POST /comments <br>
Inserir um novo comentário associado a um post específico.<br>
Body:<br>
```
{
    "postId": "1",
    "body": "Comentário 1 do post 1"
}
```
Response:<br>
```
{
    "id": 1,
    "body": "Comentário 1 do post 1",
    "post_id": 1,
    "user_id": 1,
    "updatedAt": "2025-12-13T18:26:49.919Z",
    "createdAt": "2025-12-13T18:26:49.919Z"
}
```

### DELETE /comments /:id<br>
Remover um comentário específico de um post (apenas o dono pode remover).<br>
Response:<br>
```
{
    "message": "Comment deleted successfully."
}
```

## 📂 Estrutura de Pastas
```
src/
├── controllers/    # Lógica de controle das requisições
├── database/       # Configuração do banco e migrações
├── middlewares/    # Middlewares para validação de token JWT
├── models/         # Modelos do Sequelize ORM (User, Post, Comment)
├── routes/         # Definição das rotas da API
├── validators/     # Schemas de validação Zod
├── app.js          # Arquivo principal da aplicação, um container que agrupa todos os módulos do sistema
└── server.js       # Módulo que é responsável pelo servidor web
```
