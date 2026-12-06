import { ZodError } from 'zod';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

export const notFound = (req, res, next) => {
  next(ApiError.notFound(`Ruta no encontrada: ${req.method} ${req.originalUrl}`));
};

export const errorHandler = (error, req, res, next) => {
  if (res.headersSent) return next(error);

  if (error instanceof ZodError) {
    return res.status(422).json({
      success: false,
      message: 'Datos de entrada invalidos',
      errors: error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      })),
    });
  }

  if (error instanceof ApiError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
      ...(error.details ? { details: error.details } : {}),
    });
  }

  if (error.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({
      success: false,
      message: 'Ya existe un registro con esos datos',
    });
  }

  if (
    error.code === 'ER_ROW_IS_REFERENCED_2' ||
    error.code === 'ER_ROW_IS_REFERENCED'
  ) {
    return res.status(409).json({
      success: false,
      message: 'No se puede eliminar porque tiene registros relacionados',
    });
  }

  if (
    error.code === 'ER_NO_REFERENCED_ROW_2' ||
    error.code === 'ER_NO_REFERENCED_ROW'
  ) {
    return res.status(400).json({
      success: false,
      message: 'La referencia indicada no existe',
    });
  }

  if (
    error.code === 'ERR_SQLITE_ERROR' &&
    /UNIQUE constraint failed/i.test(error.message)
  ) {
    return res.status(409).json({
      success: false,
      message: 'Ya existe un registro con esos datos',
    });
  }

  console.error('Error no controlado:', error);

  return res.status(500).json({
    success: false,
    message: 'Error interno del servidor',
    ...(env.isProduction ? {} : { detail: error.message }),
  });
};