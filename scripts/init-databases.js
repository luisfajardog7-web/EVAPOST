import { closeDatabases, ensureDatabases } from '../src/database/init.js';
import { verifyMySqlConnection } from '../src/config/mysql.js';
import { verifySqliteConnection } from '../src/config/sqlite.js';

async function main() {
  const result = await ensureDatabases();

  if (!(await verifyMySqlConnection())) {
    throw new Error('No se pudo verificar la conexion MySQL.');
  }
  if (!verifySqliteConnection()) {
    throw new Error('No se pudo verificar la conexion SQLite.');
  }

  console.log('MySQL listo:', result.mysql);
  console.log('SQLite listo:', result.sqlite);
  console.log(
    result.admin.created
      ? `Usuario admin creado: ${result.admin.email}`
      : `Usuario admin ya existente: ${result.admin.email}`,
  );

  await closeDatabases();
}

main().catch(async (error) => {
  console.error('Error inicializando las bases de datos:', error.message);
  await closeDatabases().catch(() => {});
  process.exitCode = 1;
});