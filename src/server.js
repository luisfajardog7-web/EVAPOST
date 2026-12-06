import app from './app.js';
import { env } from './config/env.js';
import { closeMySql, verifyMySqlConnection } from './config/mysql.js';
import { closeSqlite, verifySqliteConnection } from './config/sqlite.js';
import { ensureDatabases } from './database/init.js';

async function start() {
  if (env.db.autoInit) {
    const result = await ensureDatabases();
    console.log('MySQL listo:', result.mysql);
    console.log('SQLite listo:', result.sqlite);
  }

  const mysqlOk = await verifyMySqlConnection();
  const sqliteOk = verifySqliteConnection();

  if (!mysqlOk || !sqliteOk) {
    throw new Error('No se pudieron verificar las conexiones a las bases de datos');
  }

  const server = app.listen(env.port, () => {
    console.log(`API evapost corriendo en http://localhost:${env.port}/api`);
  });

  const shutdown = (signal) => {
    console.log(`${signal} recibido, cerrando servidor...`);
    server.close(async () => {
      await closeMySql().catch(() => {});
      closeSqlite();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

start().catch((error) => {
  console.error('Error iniciando la API:', error.message);
  process.exit(1);
});