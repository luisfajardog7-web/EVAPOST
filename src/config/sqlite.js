import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { env } from './env.js';
import { resolveFromRoot } from './paths.js';

const databasePath = resolveFromRoot(env.sqliteFile);

if (databasePath !== ':memory:') {
  mkdirSync(dirname(databasePath), { recursive: true });
}

export const sqlite = new DatabaseSync(databasePath);

sqlite.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
  PRAGMA busy_timeout = 5000;
`);

export const sqlitePath = databasePath;

export function verifySqliteConnection() {
  const row = sqlite.prepare('SELECT 1 AS ok').get();
  return row?.ok === 1;
}

export function closeSqlite() {
  sqlite.close();
}
