import { z } from 'zod';
import { paginationQuerySchema } from './common.validator.js';

const emailSchema = z.string().trim().toLowerCase().email('Email invalido');

const passwordSchema = z
  .string()
  .min(8, 'La contrasena debe tener al menos 8 caracteres')
  .max(100)
  .regex(/[A-Z]/, 'Debe incluir al menos una mayuscula')
  .regex(/[a-z]/, 'Debe incluir al menos una minuscula')
  .regex(/[0-9]/, 'Debe incluir al menos un numero');

const optionalPositiveInt = z.preprocess(
  (value) => (value === '' || value === undefined ? undefined : value),
  z.coerce.number().int().positive().optional(),
);

export const createUserSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: emailSchema,
  password: passwordSchema,
  roleId: z.coerce.number().int().positive('El rol es obligatorio'),
  statusId: z.coerce.number().int().positive('El estado es obligatorio'),
});

export const updateUserSchema = z
  .object({
    name: z.string().trim().min(2).max(120).optional(),
    email: emailSchema.optional(),
    roleId: optionalPositiveInt,
    statusId: optionalPositiveInt,
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Debe enviar al menos un campo para actualizar',
  });

export const listUsersQuerySchema = paginationQuerySchema.extend({
  search: z.string().trim().max(120).optional(),
  roleId: optionalPositiveInt,
  statusId: optionalPositiveInt,
});
