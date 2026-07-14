# GateKeeper - Project Context

## Objetivo

Construir uma plataforma de portaria remota utilizando NestJS, com foco
em aprendizado prático e criação de um projeto de portfólio alinhado aos
requisitos de vagas backend Node.js.

## Tecnologias

- Node.js 22
- NestJS 10
- TypeScript
- pnpm
- Docker / Docker Compose
- PostgreSQL 16
- Redis 7
- RabbitMQ 4
- Prisma
- GraphQL (Apollo)
- Git + GitHub

## Ambiente

- Sistema: macOS
- Hardware: MacBook Pro M2 Max
- Gerenciador de pacotes: pnpm
- Docker funcionando

## Repositório

GitHub: https://github.com/knunes76/gatekeeper

Branches:

- main → produção
- development → integração
- feature/\* → desenvolvimento

Fluxo:

feature -\> development -\> main

## Infraestrutura pronta

- Docker Compose
- PostgreSQL
- Redis
- RabbitMQ
- pgAdmin
- Makefile
- NestJS inicializado

## Estrutura planejada

```text
src/
├── common/
├── config/
├── modules/
│   ├── auth/
│   ├── users/
│   ├── buildings/
│   ├── apartments/
│   ├── residents/
│   ├── visitors/
│   ├── access-control/
│   └── devices/
├── shared/
├── app.module.ts
└── main.ts
```

## Roadmap

### Sprint 1

- Configurar ConfigModule
- Configurar Prisma
- Criar schema.prisma
- Primeira migration
- PrismaService

### Sprint 2

- GraphQL + Apollo
- Primeiro Resolver

### Sprint 3

- Autenticação JWT
- Usuários
- Roles e Guards

### Sprint 4

- Redis
- Cache
- Pub/Sub

### Sprint 5

- RabbitMQ
- Eventos
- Filas

### Sprint 6

- WebSocket

### Sprint 7

- Domínio da Portaria Remota

## Status atual

Concluído: - Ambiente de desenvolvimento - Git Flow - Docker -
PostgreSQL - Redis - RabbitMQ - NestJS - Prisma instalado - GraphQL
instalado

Próxima tarefa: - Executar a primeira migration e iniciar a configuração do GraphQL.
