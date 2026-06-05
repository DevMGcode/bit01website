# PaseaPerros

Marketplace de paseadores de perros con geolocalización en vivo, sistema de reservas, chat en tiempo real entre dueño y paseador, y rating de servicios.

## Estructura del monorepo

```
.
├── web/      Landing y sitio público (HTML/CSS/JS estático)
├── api/      Backend Express + TypeScript + MongoDB
└── mobile/   App React Native con Expo (iOS + Android)
```

## Stack

- **Web:** HTML, CSS, JavaScript vanilla
- **API:** Node.js 20, Express, TypeScript, MongoDB (Mongoose), Zod, JWT, Socket.io, Pino, Vitest
- **Mobile:** Expo SDK 52, TypeScript, Expo Router, Zustand, TanStack Query, react-native-maps, expo-location, socket.io-client, expo-notifications

## Funcionalidades planificadas

1. App React Native (iOS + Android)
2. Mapa con geolocalización en vivo (Google Maps SDK)
3. Chat en tiempo real con Socket.io
4. Backend Express + MongoDB
5. Sistema de reservas con calendario
6. Notificaciones push (Firebase Cloud Messaging)
7. Rating y reviews de paseadores

## Desarrollo

Cada workspace tiene su propio README con instrucciones específicas.

```bash
npm run dev:web      # sirve la landing
npm run dev:api      # corre el backend en modo dev
npm run dev:mobile   # arranca Expo
```

## Estado

En desarrollo activo. Roadmap por fases en este README y en las ramas `feat/*` del repositorio.
