import { env } from '../config/env.js';
import { findByEmail, updateLastLogin } from '../models/user.model.js';
import { ApiError } from '../utils/ApiError.js';
import { signAccessToken } from '../utils/jwt.js';
import { verifyPassword } from '../utils/password.js';

export const login = async ({ email, password }) => {
  const user = await findByEmail(email);

  if (!user) {
    throw ApiError.unauthorized('Credenciales invalidas');
  }

  const passwordIsValid = await verifyPassword(password, user.passwordHash);

  if (!passwordIsValid) {
    throw ApiError.unauthorized('Credenciales invalidas');
  }

  if (user.status !== 'active') {
    throw ApiError.forbidden(`Usuario ${user.status}. Contacte al administrador.`);
  }

  await updateLastLogin(user.id);

  const accessToken = signAccessToken({ id: user.id, role: user.role });
  const { passwordHash, ...safeUser } = user;

  return {
    accessToken,
    tokenType: 'Bearer',
    expiresIn: env.jwt.expiresInSeconds,
    user: safeUser,
  };
};