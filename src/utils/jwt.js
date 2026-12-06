import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const signAccessToken = (user) =>
  jwt.sign(
    {
      sub: String(user.id),
      role: user.role,
      type: 'access',
    },
    env.jwt.secret,
    {
      expiresIn: env.jwt.expiresInSeconds,
      issuer: env.jwt.issuer,
      audience: env.jwt.audience,
    },
  );

export const verifyAccessToken = (token) => {
  const payload = jwt.verify(token, env.jwt.secret, {
    issuer: env.jwt.issuer,
    audience: env.jwt.audience,
  });

  if (payload.type !== 'access') {
    throw new jwt.JsonWebTokenError('Tipo de token invalido');
  }

  return payload;
};