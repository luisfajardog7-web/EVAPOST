import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import mysql from 'mysql2/promise';
import { env } from '../config/env.js';
import { pool, query } from '../config/mysql.js';
import { ROOT_DIR } from '../config/paths.js';
import { sqlite } from '../config/sqlite.js';
import { hashPassword } from '../utils/password.js';

const readSql = (...segments) =>
  readFileSync(join(ROOT_DIR, ...segments), 'utf8');

async function ensureMySqlSchema() {
  if (!/^[A-Za-z0-9_]+$/.test(env.db.database)) {
    throw new Error(`Nombre de base de datos invalido: ${env.db.database}`);
  }

  const connection = await mysql.createConnection({
    host: env.db.host,
    port: env.db.port,
    user: env.db.user,
    password: env.db.password,
     allowPublicKeyRetrieval: true,
    multipleStatements: true,
  });

  try {
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${env.db.database}\`
       CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
    );
    await connection.query(`USE \`${env.db.database}\``);
    await connection.query(readSql('database', 'mysql', 'schema.sql'));
    await connection.query(readSql('database', 'mysql', 'seed.sql'));
  } finally {
    await connection.end();
  }
}

async function ensureAdminUser() {
  const [role] = await query('SELECT id FROM roles WHERE name = ? LIMIT 1', ['admin']);
  const [status] = await query(
    'SELECT id FROM statuses WHERE name = ? LIMIT 1',
    ['active'],
  );

  if (!role || !status) {
    throw new Error('No se encontraron los roles/estados base.');
  }

  const [existing] = await query('SELECT id FROM users WHERE email = ? LIMIT 1', [
    env.seedAdmin.email,
  ]);

  if (existing) {
    return { created: false, email: env.seedAdmin.email };
  }

  const passwordHash = await hashPassword(env.seedAdmin.password);

  await query(
    `INSERT INTO users (name, email, password_hash, role_id, status_id)
     VALUES (?, ?, ?, ?, ?)`,
    [
      env.seedAdmin.name,
      env.seedAdmin.email,
      passwordHash,
      role.id,
      status.id,
    ],
  );

  return { created: true, email: env.seedAdmin.email };
}

async function ensureSqliteSchema() {
  sqlite.exec(readSql('database', 'sqlite', 'schema.sql'));
  sqlite.exec(readSql('database', 'sqlite', 'seed.sql'));
}

export async function ensureDatabases() {
  await ensureMySqlSchema();
  await ensureSqliteSchema();
  const admin = await ensureAdminUser();

  return {
    mysql: env.db.database,
    sqlite: env.sqliteFile,
    admin,
  };
}

export async function closeDatabases() {
  await pool.end();
  sqlite.close();
}