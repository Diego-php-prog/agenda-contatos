
# Agenda-contatos
## Sobre o projeto

O Agenda de Contatos é uma aplicação desenvolvida com o objetivo de facilitar o cadastro e o gerenciamento de contatos. O projeto permite organizar informações pessoais, como nome, telefone, e-mail e endereço, mantendo os dados estruturados em um banco de dados.

A aplicação utiliza o Node.js para o desenvolvimento do ambiente de execução no servidor e o MySQL, por meio do TiDB Cloud, para o armazenamento das informações.

## Tecnologias utilizadas

As seguintes tecnologias e ferramentas são utilizadas no projeto:

- HTML5: estruturação das páginas da aplicação.
- CSS3: estilização e organização visual da interface.
- JavaScript: implementação da lógica e das funcionalidades da aplicação.
- Node.js: execução do JavaScript no servidor.
- MySQL: linguagem e tecnologia de gerenciamento de banco de dados relacional.
- TiDB Cloud: serviço de banco de dados utilizado para armazenar as informações na nuvem.
- mysql2: biblioteca utilizada para conectar o Node.js ao banco de dados.
- dotenv: biblioteca responsável por carregar variáveis de ambiente a partir do arquivo `.env`.
- Git e GitHub: ferramentas utilizadas para versionamento e hospedagem do código-fonte.

## Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/), caso deseje clonar o repositório.
- Acesso ao banco de dados TiDB Cloud ou a uma instância MySQL compatível.

## Como executar o projeto localmente

### 1. Clonar o repositório

Abra o terminal e execute:

```bash
git clone https://github.com/Diego-php-prog/agenda-contatos
```

Entre na pasta do projeto:

```bash
cd agenda-contatos
```

Substitua `https://github.com/Diego-php-prog/agenda-contatos` pelo endereço real do repositório no GitHub.

### 2. Instalar as dependências

Execute o seguinte comando no terminal:

```bash
npm install
```

Caso as dependências ainda não estejam registradas no projeto, instale também:

```bash
npm install mysql2 dotenv
```

### 3. Configurar as variáveis de ambiente

Crie um arquivo chamado `.env` na raiz do projeto e configure os dados de conexão com o banco de dados:

```dotenv
DB_HOST=gateway01.sa-east-1.prod.aws.tidbcloud.com
DB_USER=2XZTcQu33YR6CgB.root
DB_PASSWORD=I37nwuy4eCFcXEre
DB_NAME=agenda_contatos
DB_PORT=4000
PORT=3000
```

### 4. Configuração do banco de dados

- `id`: identificador do contato;
- `nome`: nome do contato;
- `telefone`: telefone;
- `email`: endereço de e-mail;
- `endereco`: endereço residencial;
- `observacoes`: informações adicionais

O desenvolvimento contribui para a compreensão prática da organização de aplicações, do armazenamento de dados e da configuração de ambientes de desenvolvimento locais.

## Estrutura do projeto

Uma possível organização dos principais arquivos é:

```text
agenda-contatos/
├── public/
│   ├── css/
│   ├── js/
│   └── index.html
├── database.js
├── server.js
├── test-db.js
├── .env
├── .gitignore
├── package.json
└── README.md
```

A estrutura acima é ilustrativa e deve ser ajustada conforme os arquivos realmente existentes no projeto. O arquivo `test-db.js`, se utilizado apenas para testes, pode ser mantido como ferramenta de desenvolvimento.

## Segurança

As credenciais do banco de dados devem ser armazenadas em variáveis de ambiente, evitando sua exposição no código-fonte. O arquivo `.env` não deve ser enviado ao repositório público.

## Objetivo acadêmico

Este projeto tem como finalidade aplicar conhecimentos de desenvolvimento web, programação em JavaScript, integração entre servidor e banco de dados e utilização de ferramentas de versionamento de código.

### 5. Executar a aplicação

Após instalar as dependências e configurar o banco de dados, execute o comando correspondente ao arquivo principal do projeto.

Se o arquivo de entrada for `server.js`, utilize:

```bash
node server.js
```

Se o projeto estiver configurado para iniciar por meio de um script no `package.json`, utilize o comando definido nesse arquivo, como `npm start`.

### 6. Acessar a aplicação

Se o servidor estiver configurado para utilizar a porta `3000`, acesse no navegador:

```text
https://agenda-contatos-38fi.onrender.com/
```

O endereço poderá variar conforme a configuração do servidor.
