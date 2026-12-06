import * as catalogService from '../services/catalog.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listRoles = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: await catalogService.listRoles(),
  });
});

export const getRole = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: await catalogService.getRole(req.validated.params.id),
  });
});

export const createRole = asyncHandler(async (req, res) => {
  res.status(201).json({
    success: true,
    message: 'Rol creado correctamente',
    data: await catalogService.createRole(req.validated.body),
  });
});

export const updateRole = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Rol actualizado correctamente',
    data: await catalogService.updateRole(
      req.validated.params.id,
      req.validated.body,
    ),
  });
});

export const removeRole = asyncHandler(async (req, res) => {
  await catalogService.removeRole(req.validated.params.id);

  res.status(200).json({
    success: true,
    message: 'Rol eliminado correctamente',
  });
});

export const listStatuses = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: await catalogService.listStatuses(),
  });
});

export const getStatus = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: await catalogService.getStatus(req.validated.params.id),
  });
});

export const createStatus = asyncHandler(async (req, res) => {
  res.status(201).json({
    success: true,
    message: 'Estado creado correctamente',
    data: await catalogService.createStatus(req.validated.body),
  });
});

export const updateStatus = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Estado actualizado correctamente',
    data: await catalogService.updateStatus(
      req.validated.params.id,
      req.validated.body,
    ),
  });
});

export const removeStatus = asyncHandler(async (req, res) => {
  await catalogService.removeStatus(req.validated.params.id);

  res.status(200).json({
    success: true,
    message: 'Estado eliminado correctamente',
  });
});