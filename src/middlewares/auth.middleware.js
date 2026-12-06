import { findById } from '../models/user.model.js';
import { ApiError } from '../utils/ApiError.js';
import { verifyAccessToken } from '../utils/jwt.js';

const extractBearerToken = (authorizationHeader) => {
  if (!authorizationHeader || !authorizationHeader.startsWith('Bearer ')) {
    return null;
  }
  return authorizationHeader.slice(7).trim() || null;
};

export const authenticate = async (req, res, next) => {
  try {
    const token = extractBearerToken(req.headers.authorization);

    if (!token) {
      throw ApiError.unauthorized('Token no proporcionado');
    }

    let payload;

    try {
      payload = verifyAccessToken(token);
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw ApiError.unauthorized('Token expirado');
      }
      throw ApiError.unauthorized('Token invalido');
    }

    const user = await findById(Number(payload.sub));

    if (!user) {
      throw ApiError.unauthorized('Usuario no encontrado');
    }

    if (user.status !== 'active') {
      throw ApiError.forbidden('Usuario no activo');
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};