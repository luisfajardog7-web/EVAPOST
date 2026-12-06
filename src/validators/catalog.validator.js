import { z } from 'zod';

const nameSchema = z
  .string()
  .trim()
  .min(2)
  .max(50)
  .regex(/^[a-zA-Z0-9_-]+$/, 'Solo letras, numeros, guion y guion bajo');

const descriptionSchema = z.string().trim().max(255).optional().nullable();

export const createRoleSchema = z.object({
  name: nameSchema,
  description: descriptionSchema,
});

export const updateRoleSchema = z
  .object({
    name: nameSchema.optional(),
    description: descriptionSchema,
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Debe enviar al menos un campo para actualizar',
  });

export const createStatusSchema = z.object({
  name: nameSchema,
  description: descriptionSchema,
});

export const updateStatusSchema = z
  .object({
    name: nameSchema.optional(),
    description: descriptionSchema,
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Debe enviar al menos un campo para actualizar',
  });