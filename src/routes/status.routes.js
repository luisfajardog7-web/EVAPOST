import { Router } from 'express';
import * as catalogController from '../controllers/catalog.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/authorize.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import {
  createStatusSchema,
  updateStatusSchema,
} from '../validators/catalog.validator.js';
import { idParamSchema } from '../validators/common.validator.js';

const router = Router();

router.use(authenticate, authorize('admin'));

router.get('/', catalogController.listStatuses);
router.get(
  '/:id',
  validate({ params: idParamSchema }),
  catalogController.getStatus,
);
router.post(
  '/',
  validate({ body: createStatusSchema }),
  catalogController.createStatus,
);
router.put(
  '/:id',
  validate({ params: idParamSchema, body: updateStatusSchema }),
  catalogController.updateStatus,
);
router.delete(
  '/:id',
  validate({ params: idParamSchema }),
  catalogController.removeStatus,
);

export default router;