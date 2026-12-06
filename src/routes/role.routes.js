import { Router } from 'express';
import * as catalogController from '../controllers/catalog.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/authorize.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import {
  createRoleSchema,
  updateRoleSchema,
} from '../validators/catalog.validator.js';
import { idParamSchema } from '../validators/common.validator.js';

const router = Router();

router.use(authenticate, authorize('admin'));

router.get('/', catalogController.listRoles);
router.get(
  '/:id',
  validate({ params: idParamSchema }),
  catalogController.getRole,
);
router.post(
  '/',
  validate({ body: createRoleSchema }),
  catalogController.createRole,
);
router.put(
  '/:id',
  validate({ params: idParamSchema, body: updateRoleSchema }),
  catalogController.updateRole,
);
router.delete(
  '/:id',
  validate({ params: idParamSchema }),
  catalogController.removeRole,
);

export default router;