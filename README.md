# Gefina

Sistema de gestão de contas a receber.

O Gefina registra os clientes de uma organização e as faturas emitidas contra esses clientes, e apresenta a visão consolidada da situação financeira que desses registros decorre.

## Funcionalidades

- Cadastro e manutenção de clientes
- Emissão e manutenção de faturas
- Listagens com busca, ordenação e paginação
- Painel de indicadores consolidados
- Acesso autenticado e administração de contas

## Fora do escopo

- Cadastro público de usuários
- Recuperação de senha
- Envio de arquivo de imagem
- Representação gráfica de séries temporais

## Estrutura

```text
api/
├── routes/
│   └── invoice.route.ts
├── services/
│   └── invoice.service.ts
└── server.ts

web/src/
├── components/
├── pages/
├── types/
├── App.tsx
├── main.tsx
└── utils.ts
```

## Verificações locais

```bash
npm run check
npm run check --prefix api
npm run check --prefix web
npm run build --prefix web
```

## Publicação no Render

O repositório contém um Blueprint em `render.yaml`.

- Serviço: `gefina-fs41-caiolindox10`
- Branch: `main`
- Build: `npm ci --prefix api && npm ci --prefix web && npm run build --prefix web`
- Start: `npm start --prefix api`
- Health check: `/api/health`

O serviço ainda precisa ser criado no painel do Render. O endereço público será adicionado aqui depois que o primeiro deploy for concluído e validado.
