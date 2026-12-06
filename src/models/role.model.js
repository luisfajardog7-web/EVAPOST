import { query } from '../config/mysql.js';

const baseSelect = `
  SELECT id, name, description,
         created_at AS createdAt, updated_at AS updatedAt
  FROM roles
`;

export const findAll = async () =>
  query(`${baseSelect} ORDER BY id ASC`);

export const findById = async (id) => {
  const rows = await query(`${baseSelect} WHERE id = ? LIMIT 1`, [id]);
  return rows[0] ?? null;
};

export const findByName = async (name) => {
  const rows = await query(`${baseSelect} WHERE name = ? LIMIT 1`, [name]);
  return rows[0] ?? null;
};

export const create = async ({ name, description = null }) => {
  const result = await query(
    'INSERT INTO roles (name, description) VALUES (?, ?)',
    [name, description],
  );
  return findById(result.insertId);
};

export const update = async (id, { name, description = null }) => {
  await query('UPDATE roles SET name = ?, description = ? WHERE id = ?', [
    name,
    description,
    id,
  ]);
  return findById(id);
};

export const remove = async (id) => {
  const result = await query('DELETE FROM roles WHERE id = ?', [id]);
  return result.affectedRows > 0;
};