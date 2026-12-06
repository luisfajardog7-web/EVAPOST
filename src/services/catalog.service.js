import * as roleModel from '../models/role.model.js';
import * as statusModel from '../models/status.model.js';
import { ApiError } from '../utils/ApiError.js';

const ensureUniqueName = async (model, name, currentId = null) => {
  const found = await model.findByName(name);
  if (found && found.id !== currentId) {
    throw ApiError.conflict('Ya existe un registro con ese nombre');
  }
};

export const listRoles = () => roleModel.findAll();

export const getRole = async (id) => {
  const role = await roleModel.findById(id);
  if (!role) throw ApiError.notFound('Rol no encontrado');
  return role;
};

export const createRole = async ({ name, description }) => {
  await ensureUniqueName(roleModel, name);
  return roleModel.create({ name, description });
};

export const updateRole = async (id, data) => {
  const existing = await getRole(id);
  const name = data.name ?? existing.name;

  await ensureUniqueName(roleModel, name, id);

  return roleModel.update(id, {
    name,
    description: data.description ?? existing.description,
  });
};

export const removeRole = async (id) => {
  await getRole(id);
  await roleModel.remove(id);
};

export const listStatuses = () => statusModel.findAll();

export const getStatus = async (id) => {
  const status = await statusModel.findById(id);
  if (!status) throw ApiError.notFound('Estado no encontrado');
  return status;
};

export const createStatus = async ({ name, description }) => {
  await ensureUniqueName(statusModel, name);
  return statusModel.create({ name, description });
};

export const updateStatus = async (id, data) => {
  const existing = await getStatus(id);
  const name = data.name ?? existing.name;

  await ensureUniqueName(statusModel, name, id);

  return statusModel.update(id, {
    name,
    description: data.description ?? existing.description,
  });
};

export const removeStatus = async (id) => {
  await getStatus(id);
  await statusModel.remove(id);
};