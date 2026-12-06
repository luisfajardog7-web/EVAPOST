import { sqlite } from '../config/sqlite.js';

const baseSelect = `
  SELECT id, name, description, sku, price, stock, status,
         created_at AS createdAt, updated_at AS updatedAt
  FROM products
`;

const buildFilters = ({ search, status }) => {
  const conditions = [];
  const params = [];

  if (search) {
    conditions.push('(name LIKE ? OR sku LIKE ?)');
    params.push(`%${search}%`, `%${search}%`);
  }
  if (status) {
    conditions.push('status = ?');
    params.push(status);
  }

  return {
    where: conditions.length ? `WHERE ${conditions.join(' AND ')}` : '',
    params,
  };
};

export const findAll = ({ search, status, limit = 10, offset = 0 } = {}) => {
  const { where, params } = buildFilters({ search, status });
  return sqlite
    .prepare(`${baseSelect} ${where} ORDER BY id DESC LIMIT ? OFFSET ?`)
    .all(...params, limit, offset);
};

export const countAll = ({ search, status } = {}) => {
  const { where, params } = buildFilters({ search, status });
  const row = sqlite
    .prepare(`SELECT COUNT(*) AS total FROM products ${where}`)
    .get(...params);
  return Number(row?.total ?? 0);
};

export const findById = (id) => {
  const row = sqlite
    .prepare(`${baseSelect} WHERE id = ? LIMIT 1`)
    .get(id);
  return row ?? null;
};

export const findBySku = (sku) => {
  const row = sqlite
    .prepare(`${baseSelect} WHERE sku = ? LIMIT 1`)
    .get(sku);
  return row ?? null;
};

export const create = ({ name, description = null, sku, price, stock, status }) => {
  const result = sqlite
    .prepare(
      `INSERT INTO products (name, description, sku, price, stock, status)
       VALUES (?, ?, ?, ?, ?, ?)`,
    )
    .run(name, description, sku, price, stock, status);

  return findById(Number(result.lastInsertRowid));
};

export const update = (id, data) => {
  const allowed = ['name', 'description', 'sku', 'price', 'stock', 'status'];
  const entries = Object.entries(data).filter(
    ([key, value]) => allowed.includes(key) && value !== undefined,
  );

  if (entries.length === 0) return findById(id);

  const setSql = entries.map(([key]) => `${key} = ?`).join(', ');
  const result = sqlite
    .prepare(
      `UPDATE products
       SET ${setSql}, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
       WHERE id = ?`,
    )
    .run(...entries.map(([, value]) => value), id);

  return result.changes > 0 ? findById(id) : null;
};

export const remove = (id) => {
  const result = sqlite.prepare('DELETE FROM products WHERE id = ?').run(id);
  return result.changes > 0;
};