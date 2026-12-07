# Quiz API

API REST desenvolvida com Node.js, Express.js e MongoDB para gerenciamento de quizzes, perguntas, alternativas, tentativas e respostas, com correção automática e sistema de ranking.

## Tecnologias utilizadas

- Node.js
- Express.js 5
- MongoDB 8
- MongoDB Node.js Driver 7
- dotenv
- Docker

## Funcionalidades

- Cadastro, consulta, atualização e exclusão de usuários.
- Cadastro, consulta, atualização e exclusão de quizzes.
- Gerenciamento de perguntas vinculadas aos quizzes.
- Gerenciamento de alternativas vinculadas às perguntas.
- Criação e consulta de tentativas.
- Registro e consulta de respostas.
- Correção automática das respostas no servidor.
- Cálculo automático da pontuação.
- Ranking geral e ranking por quiz.

## Regras de negócio

- Cada usuário pode realizar no máximo três tentativas por quiz.
- Cada pergunta deve possuir no mínimo duas e no máximo quatro alternativas.
- Uma pergunta não pode ser respondida mais de uma vez na mesma tentativa.
- Uma resposta deve utilizar uma alternativa pertencente à pergunta correspondente.
- A pergunta respondida deve pertencer ao quiz da tentativa.
- A pontuação começa em zero e é atualizada pelo servidor conforme as respostas corretas.
- O gabarito não é enviado nas consultas de alternativas.

## Organização do projeto

O projeto utiliza uma arquitetura em camadas:

- **config:** configuração e conexão com o banco de dados.
- **routes:** definição das rotas da API.
- **controllers:** recebimento das requisições e envio das respostas HTTP.
- **services:** regras de negócio e validações.
- **models:** operações de acesso ao MongoDB.

## Requisitos para executar

- Node.js 20.19 ou superior.
- Docker instalado e em execução.
- npm.

## Instalação

Clone o repositório e entre na pasta do projeto.

Instale as dependências:

```bash
npm install
```

Crie o arquivo `.env` a partir do exemplo:

```bash
cp .env.example .env
```

O arquivo `.env` deve conter as variáveis de conexão com o MongoDB:

```env
MONGODB_URI=mongodb://127.0.0.1:27017
MONGODB_DB_NAME=quiz_db
```

O arquivo `.env.example` serve como modelo de configuração. O arquivo `.env` contém as configurações locais e não deve ser enviado ao repositório.

## Executando o projeto

Para iniciar o MongoDB e executar a API em modo de desenvolvimento:

```bash
npm run dev
```

O comando inicia o container MongoDB e executa o servidor com reinicialização automática durante alterações nos arquivos.

A API utiliza a porta 3000.

## Comandos disponíveis

| Comando | Função |
|---|---|
| `npm run dev` | Inicia o banco e a API em desenvolvimento |
| `npm start` | Inicia a API |
| `npm run db:up` | Inicia o MongoDB |
| `npm run db:down` | Para o MongoDB |
| `npm run db:logs` | Exibe os logs do MongoDB |
| `npm run db:reset` | Remove o container e os dados do banco |

**Atenção:** `npm run db:reset` apaga o volume de dados do MongoDB. Utilize somente quando realmente quiser reiniciar o banco do zero.

## Rotas da API

### Usuários

| Método | Rota | Função |
|---|---|---|
| GET | `/usuarios` | Listar usuários |
| GET | `/usuarios/:id` | Buscar usuário |
| POST | `/usuarios` | Cadastrar usuário |
| PUT | `/usuarios/:id` | Atualizar usuário |
| DELETE | `/usuarios/:id` | Excluir usuário |

### Quizzes

| Método | Rota | Função |
|---|---|---|
| GET | `/quizzes` | Listar quizzes |
| GET | `/quizzes/:id` | Buscar quiz |
| POST | `/quizzes` | Cadastrar quiz |
| PUT | `/quizzes/:id` | Atualizar quiz |
| DELETE | `/quizzes/:id` | Excluir quiz |
| GET | `/ranking` | Consultar ranking geral |
| GET | `/quizzes/:quiz_id/ranking` | Consultar ranking do quiz |

### Perguntas

As perguntas são vinculadas a um quiz.

| Método | Rota | Função |
|---|---|---|
| GET | `/quizzes/:quiz_id/perguntas` | Listar perguntas |
| GET | `/quizzes/:quiz_id/perguntas/:id` | Buscar pergunta |
| POST | `/quizzes/:quiz_id/perguntas` | Cadastrar pergunta |
| PUT | `/quizzes/:quiz_id/perguntas/:id` | Atualizar pergunta |
| DELETE | `/quizzes/:quiz_id/perguntas/:id` | Excluir pergunta |

### Alternativas

As alternativas são vinculadas a uma pergunta.

| Método | Rota | Função |
|---|---|---|
| GET | `/quizzes/:quiz_id/perguntas/:pergunta_id/alternativas` | Listar alternativas |
| GET | `/quizzes/:quiz_id/perguntas/:pergunta_id/alternativas/:id` | Buscar alternativa |
| POST | `/quizzes/:quiz_id/perguntas/:pergunta_id/alternativas` | Cadastrar alternativa |
| PUT | `/quizzes/:quiz_id/perguntas/:pergunta_id/alternativas/:id` | Atualizar alternativa |
| DELETE | `/quizzes/:quiz_id/perguntas/:pergunta_id/alternativas/:id` | Excluir alternativa |

### Tentativas

| Método | Rota | Função |
|---|---|---|
| GET | `/tentativas` | Listar tentativas |
| GET | `/tentativas/:id` | Buscar tentativa |
| POST | `/tentativas` | Criar tentativa |

### Respostas

| Método | Rota | Função |
|---|---|---|
| GET | `/respostas` | Listar respostas |
| GET | `/respostas/:id` | Buscar resposta |
| POST | `/respostas` | Registrar resposta |

## Exemplos de requisições

As requisições de cadastro e atualização utilizam JSON no corpo da mensagem.

### Cadastrar usuário

`POST /usuarios`

```json
{
  "nome": "Jogador Teste"
}
```

### Cadastrar quiz

`POST /quizzes`

```json
{
  "titulo": "Quiz de JavaScript"
}
```

### Cadastrar pergunta

`POST /quizzes/:quiz_id/perguntas`

```json
{
  "texto": "O que é JavaScript?"
}
```

### Cadastrar alternativa

`POST /quizzes/:quiz_id/perguntas/:pergunta_id/alternativas`

```json
{
  "texto": "Uma linguagem de programação",
  "correta": true
}
```

### Criar tentativa

`POST /tentativas`

```json
{
  "usuario_id": "ID_DO_USUARIO",
  "quiz_id": "ID_DO_QUIZ"
}
```

A pontuação da tentativa é iniciada automaticamente em zero.

### Registrar resposta

`POST /respostas`

```json
{
  "tentativa_id": "ID_DA_TENTATIVA",
  "pergunta_id": "ID_DA_PERGUNTA",
  "alternativa_id": "ID_DA_ALTERNATIVA"
}
```

A correção é realizada pelo servidor. O cliente não envia a pontuação nem recebe a indicação de alternativa correta na consulta das alternativas.

## Testes realizados

Durante a validação da API, foram testados os seguintes comportamentos:

| Teste | Resultado obtido |
|---|---|
| Busca por ID inválido | `400` |
| Busca por ID válido, mas inexistente | `404` |
| Busca por recurso existente | `200` |
| Busca de perguntas com ID de quiz inválido | `400` |
| Busca de alternativas com IDs de relacionamento inválidos | `400` |
| Consulta ao ranking geral | `200` |
| Consulta ao ranking de quiz existente | `200` |
| Consulta ao ranking com ID de quiz inválido | `400` |
| Consulta ao ranking de quiz inexistente | `404` |
| Tentativa acima do limite permitido | `400` |
| Exclusão de alternativa que deixaria a pergunta com menos de duas alternativas | `400` |

## Tratamento de erros

A API utiliza códigos HTTP para indicar o resultado das operações:

- `200`: requisição realizada com sucesso.
- `201`: recurso criado com sucesso.
- `400`: dados inválidos ou regra de negócio não atendida.
- `404`: recurso não encontrado.
- `500`: erro interno do servidor.