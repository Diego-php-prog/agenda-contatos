# Agenda de Contatos

## Sobre o projeto

O Agenda de Contatos é uma aplicação web desenvolvida para facilitar o cadastro, a organização, a consulta, a edição e a exclusão de contatos pessoais.

O sistema permite armazenar informações importantes, como nome, telefone, e-mail, endereço e observações sobre cada contato.

O projeto foi desenvolvido como atividade individual da disciplina de Desenvolvimento Web Full Stack.

## Tecnologias utilizadas

Front-end
- HTML5
- CSS3
- JavaScript
- Fetch API

Back-end
- Node.js
- Express
- CORS

Banco de dados
- MySQL
- MySQL2

Testes e desenvolvimento
- Visual Studio Code
- Insomnia
- Git e GitHub

## Funcionalidades

- Cadastrar contatos.
- Listar contatos cadastrados.
- Pesquisar contatos.
- Editar informações de contatos.
- Excluir contatos.
- Validar campos obrigatórios.
- Interface responsiva para computadores e celulares.
- Integração com API REST.
- Armazenamento persistente no banco de dados MySQL.

## Como executar localmente

1. Clone o repositório:

```bash
git clone https://github.com/Diego-php-prog/agenda-contatos.git
```

2. Entre na pasta:

```bash
cd agenda-contatos
```

3. Instale as dependências:

```bash
npm install
```

4. Configure o arquivo `.env`:

Crie um arquivo `.env` na raiz do projeto e configure as credenciais do seu banco MySQL:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=agenda_contatos
DB_PORT=3306
PORT=3000
```

Substitua os valores pelas configurações do seu banco de dados.

5. Inicie o projeto:

```bash
npm run dev
```

6. Acesse a aplicação:
```bash
clone http://localhost:3000


## Testes da API

Os testes das operações CRUD foram realizados utilizando o Insomnia, verificando o funcionamento das requisições HTTP e a integração com o banco de dados.

## Banco de dados

O sistema utiliza MySQL para armazenar os registros de contatos, garantindo a persistência das informações.

## Autor
Aluno: Antonio Diego Benicio Pinto
Projeto acadêmico individual desenvolvido para a disciplina de Desenvolvimento Web.