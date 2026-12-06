import { z } from 'zod';
import { paginationQuerySchema } from './common.validator.js';

const statusSchema = z.enum(['active', 'inactive']);

const productFields = {
  name: z.string().trim().min(2).max(150),
  description: z.string().trim().max(500).optional().nullable(),
  sku: z
    .string()
    .trim()
    .min(2)
    .max(50)
    .regex(/^[a-zA-Z0-9_-]+$/, 'El SKU solo admite letras, numeros, guion y guion bajo'),
  price: z.coerce.number().finite().nonnegative('El precio no puede ser negativo'),
  stock: z.coerce.number().int().nonnegative('El stock no puede ser negativo'),
  status: statusSchema,
};

export const createProductSchema = z.object({
  ...productFields,
  stock: productFields.stock.default(0),
  status: productFields.status.default('active'),
});

export const updateProductSchema = z
  .object({
    name: productFields.name.optional(),
    description: productFields.description,
    sku: productFields.sku.optional(),
    price: productFields.price.optional(),
    stock: productFields.stock.optional(),
    status: productFields.status.optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Debe enviar al menos un campo para actualizar',
  });

export const listProductsQuerySchema = paginationQuerySchema.extend({
  search: z.string().trim().max(120).optional(),
  status: statusSchema.optional(),
});