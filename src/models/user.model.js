import { query } from '../config/mysql.js';

const baseSelect = `
  SELECT u.id, u.name, u.email,
         u.role_id AS roleId, u.status_id AS statusId,
         r.name AS role, s.name AS status,
         u.last_login_at AS lastLoginAt,
         u.created_at AS createdAt, u.updated_at AS updatedAt
  FROM users u
  INNER JOIN roles r ON r.id = u.role_id
  INNER JOIN statuses s ON s.id = u.status_id
`;

const buildFilters = ({ search, roleId, statusId }) => {
  const conditions = [];
  const params = [];

  if (search) {
    conditions.push('(u.name LIKE ? OR u.email LIKE ?)');
    params.push(`%${search}%`, `%${search}%`);
  }
  if (roleId) {
    conditions.push('u.role_id = ?');
    params.push(roleId);
  }
  if (statusId) {
    conditions.push('u.status_id = ?');
    params.push(statusId);
  }

  return {
    where: conditions.length ? `WHERE ${conditions.join(' AND ')}` : '',
    params,
  };
};

export const findAll = async ({
  search,
  roleId,
  statusId,
  limit = 10,
  offset = 0,
} = {}) => {
  const { where, params } = buildFilters({ search, roleId, statusId });

  return query(
    `${baseSelect} ${where} ORDER BY u.id DESC LIMIT ? OFFSET ?`,
    [...params, limit, offset],
  );
};

export const countAll = async ({ search, roleId, statusId } = {}) => {
  const { where, params } = buildFilters({ search, roleId, statusId });
  const rows = await query(
    `SELECT COUNT(*) AS total
     FROM users u
     INNER JOIN roles r ON r.id = u.role_id
     INNER JOIN statuses s ON s.id = u.status_id
     ${where}`,
    params,
  );
  return Number(rows[0]?.total ?? 0);
};

export const findById = async (id) => {
  const rows = await query(`${baseSelect} WHERE u.id = ? LIMIT 1`, [id]);
  return rows[0] ?? null;
};

export const findByEmail = async (email) => {
  const rows = await query(
    `SELECT u.id, u.name, u.email,
            u.password_hash AS passwordHash,
            u.role_id AS roleId, u.status_id AS statusId,
            r.name AS role, s.name AS status,
            u.last_login_at AS lastLoginAt,
            u.created_at AS createdAt, u.updated_at AS updatedAt
     FROM users u
     INNER JOIN roles r ON r.id = u.role_id
     INNER JOIN statuses s ON s.id = u.status_id
     WHERE u.email = ?
     LIMIT 1`,
    [email],
  );
  return rows[0] ?? null;
};

export const create = async ({
  name,
  email,
  passwordHash,
  roleId,
  statusId,
}) => {
  const result = await query(
    `INSERT INTO users (name, email, password_hash, role_id, status_id)
     VALUES (?, ?, ?, ?, ?)`,
    [name, email, passwordHash, roleId, statusId],
  );
  return findById(result.insertId);
};

export const update = async (id, { name, email, roleId, statusId }) => {
  await query(
    `UPDATE users
     SET name = ?, email = ?, role_id = ?, status_id = ?
     WHERE id = ?`,
    [name, email, roleId, statusId, id],
  );
  return findById(id);
};

export const updateLastLogin = async (id) => {
  await query('UPDATE users SET last_login_at = NOW() WHERE id = ?', [id]);
};

export const remove = async (id) => {
  const result = await query('DELETE FROM users WHERE id = ?', [id]);
  return result.affectedRows > 0;
};