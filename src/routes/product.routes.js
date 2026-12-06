import { Router } from 'express';
import * as productController from '../controllers/product.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/authorize.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { idParamSchema } from '../validators/common.validator.js';
import {
  createProductSchema,
  listProductsQuerySchema,
  updateProductSchema,
} from '../validators/product.validator.js';

const router = Router();

router.use(authenticate);

router.get(
  '/',
  validate({ query: listProductsQuerySchema }),
  productController.list,
);
router.get(
  '/:id',
  validate({ params: idParamSchema }),
  productController.getById,
);

router.post(
  '/',
  authorize('admin'),
  validate({ body: createProductSchema }),
  productController.create,
);
router.put(
  '/:id',
  authorize('admin'),
  validate({ params: idParamSchema, body: updateProductSchema }),
  productController.update,
);
router.delete(
  '/:id',
  authorize('admin'),
  validate({ params: idParamSchema }),
  productController.remove,
);

export default router;