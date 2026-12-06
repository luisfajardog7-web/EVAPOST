import * as roleModel from '../models/role.model.js';
import * as statusModel from '../models/status.model.js';
import * as userModel from '../models/user.model.js';
import { ApiError } from '../utils/ApiError.js';
import { buildPaginationMeta, getOffset } from '../utils/pagination.js';
import { hashPassword } from '../utils/password.js';

const assertRoleExists = async (roleId) => {
  const role = await roleModel.findById(roleId);
  if (!role) throw ApiError.badRequest('El rol indicado no existe');
  return role;
};

const assertStatusExists = async (statusId) => {
  const status = await statusModel.findById(statusId);
  if (!status) throw ApiError.badRequest('El estado indicado no existe');
  return status;
};

export const listUsers = async (query) => {
  const page = query.page ?? 1;
  const limit = query.limit ?? 10;
  const total = await userModel.countAll(query);
  const items = await userModel.findAll({
    ...query,
    limit,
    offset: getOffset(page, limit),
  });

  return { items, meta: buildPaginationMeta(total, page, limit) };
};

export const getUser = async (id) => {
  const user = await userModel.findById(id);
  if (!user) throw ApiError.notFound('Usuario no encontrado');
  return user;
};

export const createUser = async ({ name, email, password, roleId, statusId }) => {
  const existing = await userModel.findByEmail(email);
  if (existing) throw ApiError.conflict('Ya existe un usuario con ese email');

  await assertRoleExists(roleId);
  await assertStatusExists(statusId);

  const passwordHash = await hashPassword(password);

  return userModel.create({ name, email, passwordHash, roleId, statusId });
};

export const updateUser = async (id, data) => {
  const existing = await userModel.findById(id);
  if (!existing) throw ApiError.notFound('Usuario no encontrado');

  if (data.email && data.email !== existing.email) {
    const byEmail = await userModel.findByEmail(data.email);
    if (byEmail) throw ApiError.conflict('Ya existe un usuario con ese email');
  }

  if (data.roleId !== undefined) await assertRoleExists(data.roleId);
  if (data.statusId !== undefined) await assertStatusExists(data.statusId);

  return userModel.update(id, {
    name: data.name ?? existing.name,
    email: data.email ?? existing.email,
    roleId: data.roleId ?? existing.roleId,
    statusId: data.statusId ?? existing.statusId,
  });
};

export const removeUser = async (id, currentUserId) => {
  if (id === currentUserId) {
    throw ApiError.badRequest('No puedes eliminar tu propio usuario');
  }

  const existing = await userModel.findById(id);
  if (!existing) throw ApiError.notFound('Usuario no encontrado');

  await userModel.remove(id);
};