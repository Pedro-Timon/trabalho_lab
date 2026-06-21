# API CRUD com Node.js, Express, PostgreSQL e MongoDB

## Descrição

Este projeto consiste em uma API REST desenvolvida com Node.js e Express. O objetivo foi implementar dois contextos distintos de persistência de dados, utilizando PostgreSQL para gerenciamento de usuários e MongoDB para gerenciamento dos recursos carro, moto e marca de roupa.

## Arquitetura

A aplicação foi organizada utilizando uma arquitetura baseada em separação de responsabilidades, dividida em controllers, models, routes, middlewares e configurações de banco de dados. Essa abordagem facilita a manutenção e a escalabilidade do sistema.

## Tecnologias Utilizadas

* Node.js
* Express
* PostgreSQL
* Prisma ORM
* MongoDB
* Mongoose
* JWT (JSON Web Token)
* Bcrypt
* Swagger
* Jest
* Supertest
* Docker
* Docker Compose

## Segurança

Foram aplicadas práticas alinhadas à OWASP Top 10, incluindo autenticação com JWT, criptografia de senhas utilizando Bcrypt, proteção de rotas, controle de acesso por perfil de usuário, limitação de requisições com Rate Limit e utilização de variáveis de ambiente para informações sensíveis.

## Testes

Os endpoints foram validados através de testes de integração utilizando Jest e Supertest, cobrindo autenticação, usuários, carros, motos e marcas de roupa.

## Containerização

Toda a aplicação foi conteinerizada utilizando Docker. A execução ocorre por meio do Docker Compose, que orquestra os serviços da API, PostgreSQL e MongoDB.

## Execução

docker compose up --build

## Documentação

A documentação da API pode ser acessada em:

http://localhost:3000/api-docs

import swaggerJsdoc from 'swagger-jsdoc';

const options = {
definition: {
openapi: '3.0.0',
info: {
title: 'API CRUD Node.js',
version: '1.0.0',
description: 'API desenvolvida para avaliação acadêmica utilizando Express, PostgreSQL, MongoDB, JWT e Docker.'
},
servers: [
{
url: 'http://localhost:3000'
}
]
},

apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;

/**
 * @swagger
 * /cars:
 *   get:
 *     summary: Lista todos os carros
 *     tags: [Cars]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de carros
 */
router.get('/', auth, getCars);

1. Copie o arquivo .env.example para .env
2. Ajuste as variáveis conforme necessário
3. Execute docker compose up --build