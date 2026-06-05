# PaseaPerros API

Backend Express + TypeScript + MongoDB.

## Requisitos

- Node.js 20+
- MongoDB local en `mongodb://localhost:27017` o una URI de MongoDB Atlas

## Setup

```bash
cd api
cp .env.example .env
# editar .env con tu MONGODB_URI y un JWT_SECRET largo
npm install
npm run dev
```

API en `http://localhost:4000`.

## Endpoints actuales

- `GET  /health` — chequeo
- `POST /api/auth/register` — body: `{ email, password, name, phone?, role? }`
- `POST /api/auth/login` — body: `{ email, password }`
- `GET  /api/auth/me` — header: `Authorization: Bearer <token>`

## Estructura

```
src/
├── config/env.ts          variables validadas con Zod
├── shared/
│   ├── db.ts              conexión Mongoose
│   ├── logger.ts          Pino
│   ├── errors.ts          AppError + subclases
│   └── middlewares/       errorHandler, auth (JWT)
├── features/
│   ├── auth/              registro, login, /me
│   ├── walkers/           modelo Walker
│   ├── dogs/              modelo Dog
│   ├── bookings/          modelo Booking + máquina de estados (próximo)
│   ├── chat/              modelo Message (próximo: Socket.io)
│   └── ratings/           modelo Rating (Fase 7)
├── app.ts                 Express app
└── server.ts              entrypoint
```

## Scripts

- `npm run dev` — modo desarrollo con recarga (tsx watch)
- `npm run build` — compila a `dist/`
- `npm start` — corre `dist/server.js`
- `npm test` — Vitest
