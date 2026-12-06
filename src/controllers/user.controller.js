import * as userService from '../services/user.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const list = asyncHandler(async (req, res) => {
  const { items, meta } = await userService.listUsers(req.validated.query);

  res.status(200).json({
    success: true,
    data: items,
    meta,
  });
});

export const getById = asyncHandler(async (req, res) => {
  const user = await userService.getUser(req.validated.params.id);

  res.status(200).json({
    success: true,
    data: user,
  });
});

export const create = asyncHandler(async (req, res) => {
  const user = await userService.createUser(req.validated.body);

  res.status(201).json({
    success: true,
    message: 'Usuario creado correctamente',
    data: user,
  });
});

export const update = asyncHandler(async (req, res) => {
  const user = await userService.updateUser(
    req.validated.params.id,
    req.validated.body,
  );

  res.status(200).json({
    success: true,
    message: 'Usuario actualizado correctamente',
    data: user,
  });
});

export const remove = asyncHandler(async (req, res) => {
  await userService.removeUser(req.validated.params.id, req.user.id);

  res.status(200).json({
    success: true,
    message: 'Usuario eliminado correctamente',
  });
});
