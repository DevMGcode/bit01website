import http from 'http';
import dns from 'node:dns';
import { createApp } from './app';
import { env } from './config/env';
import { logger } from './shared/logger';
import { connectDB, disconnectDB } from './shared/db';

// Forzar DNS público para resolver registros SRV de MongoDB Atlas
// (algunos ISPs / routers bloquean o filtran SRV)
dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);

async function main(): Promise<void> {
  await connectDB();

  const app = createApp();
  const server = http.createServer(app);

  server.listen(env.PORT, () => {
    logger.info(`API escuchando en http://localhost:${env.PORT}`);
  });

  const shutdown = async (signal: string): Promise<void> => {
    logger.info(`Recibido ${signal}, cerrando...`);
    server.close(() => logger.info('HTTP cerrado'));
    await disconnectDB();
    process.exit(0);
  };

  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
}

main().catch((err) => {
  logger.error({ err }, 'Fallo al iniciar el servidor');
  process.exit(1);
});
