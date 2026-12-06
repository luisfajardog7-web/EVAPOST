import * as productModel from '../models/product.model.js';
import { ApiError } from '../utils/ApiError.js';
import { buildPaginationMeta, getOffset } from '../utils/pagination.js';

export const listProducts = (query) => {
  const page = query.page ?? 1;
  const limit = query.limit ?? 10;
  const total = productModel.countAll(query);
  const items = productModel.findAll({
    ...query,
    limit,
    offset: getOffset(page, limit),
  });

  return { items, meta: buildPaginationMeta(total, page, limit) };
};

export const getProduct = (id) => {
  const product = productModel.findById(id);
  if (!product) throw ApiError.notFound('Producto no encontrado');
  return product;
};

export const createProduct = (data) => {
  if (productModel.findBySku(data.sku)) {
    throw ApiError.conflict('Ya existe un producto con ese SKU');
  }

  return productModel.create({
    ...data,
    status: data.status ?? 'active',
  });
};

export const updateProduct = (id, data) => {
  const existing = getProduct(id);

  if (data.sku && data.sku !== existing.sku && productModel.findBySku(data.sku)) {
    throw ApiError.conflict('Ya existe un producto con ese SKU');
  }

  return productModel.update(id, data);
};

export const removeProduct = (id) => {
  getProduct(id);
  productModel.remove(id);
};