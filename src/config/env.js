import dotenv from 'dotenv';

dotenv.config();

const toInt = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const toBool = (value, fallback) => {
  if (value === undefined || value === '') return fallback;
  return ['1', 'true', 'yes', 'on'].includes(String(value).toLowerCase());
};

const nodeEnv = process.env.NODE_ENV ?? 'development';
const jwtSecret = process.env.JWT_SECRET ?? '';

if (nodeEnv === 'production' && (!jwtSecret || jwtSecret.startsWith('dev-'))) {
  throw new Error('JWT_SECRET es obligatorio y debe ser seguro en produccion.');
}

export const env = Object.freeze({
  nodeEnv,
  isProduction: nodeEnv === 'production',
  port: toInt(process.env.PORT, 3000),
  corsOrigin: process.env.CORS_ORIGIN ?? '*',
  db: Object.freeze({
    host: process.env.DB_HOST ?? '127.0.0.1',
    port: toInt(process.env.DB_PORT, 3306),
    user: process.env.DB_USER ?? 'root',
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_NAME ?? 'evapost_auth',
    autoInit: toBool(process.env.DB_AUTO_INIT, true),
  }),
  sqliteFile: process.env.SQLITE_FILE ?? './database/sqlite/evapost.db',
  jwt: Object.freeze({
    secret: jwtSecret || 'dev-only-insecure-secret',
    issuer: process.env.JWT_ISSUER ?? 'evapost-api',
    audience: process.env.JWT_AUDIENCE ?? 'evapost-client',
    expiresInSeconds: toInt(process.env.JWT_EXPIRES_IN_SECONDS, 60),
  }),
  bcryptRounds: toInt(process.env.BCRYPT_ROUNDS, 10),
  seedAdmin: Object.freeze({
    name: process.env.SEED_ADMIN_NAME ?? 'Administrador',
    email: process.env.SEED_ADMIN_EMAIL ?? 'admin@evapost.local',
    password: process.env.SEED_ADMIN_PASSWORD ?? 'Admin123!',
  }),
});