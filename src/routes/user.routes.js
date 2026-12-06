import { Router } from 'express';
import * as userController from '../controllers/user.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/authorize.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { idParamSchema } from '../validators/common.validator.js';
import {
  createUserSchema,
  listUsersQuerySchema,
  updateUserSchema,
} from '../validators/user.validator.js';

const router = Router();

router.use(authenticate, authorize('admin'));

router.get(
  '/',
  validate({ query: listUsersQuerySchema }),
  userController.list,
);
router.get(
  '/:id',
  validate({ params: idParamSchema }),
  userController.getById,
);
router.post('/', validate({ body: createUserSchema }), userController.create);
router.put(
  '/:id',
  validate({ params: idParamSchema, body: updateUserSchema }),
  userController.update,
);
router.delete(
  '/:id',
  validate({ params: idParamSchema }),
  userController.remove,
);

export default router;