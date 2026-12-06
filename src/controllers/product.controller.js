import * as productService from '../services/product.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const list = asyncHandler(async (req, res) => {
  const { items, meta } = productService.listProducts(req.validated.query);

  res.status(200).json({
    success: true,
    data: items,
    meta,
  });
});

export const getById = asyncHandler(async (req, res) => {
  const product = productService.getProduct(req.validated.params.id);

  res.status(200).json({
    success: true,
    data: product,
  });
});

export const create = asyncHandler(async (req, res) => {
  const product = productService.createProduct(req.validated.body);

  res.status(201).json({
    success: true,
    message: 'Producto creado correctamente',
    data: product,
  });
});

export const update = asyncHandler(async (req, res) => {
  const product = productService.updateProduct(
    req.validated.params.id,
    req.validated.body,
  );

  res.status(200).json({
    success: true,
    message: 'Producto actualizado correctamente',
    data: product,
  });
});

export const remove = asyncHandler(async (req, res) => {
  productService.removeProduct(req.validated.params.id);

  res.status(200).json({
    success: true,
    message: 'Producto eliminado correctamente',
  });
});