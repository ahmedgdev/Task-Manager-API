import express from 'express';
import { protect } from '../auth/auth.middlewares.js';
import { deleteUser, getUser, updateUser } from './user.controller.js';
import setMeParam from './user.middleware.js';
import validate from '../../shared/validator.js';
import { updateMeSchema } from './user.schemas.js';
const router = express.Router();

router.use(protect);

router.get('/me', setMeParam, getUser);
router.delete('/me', setMeParam, deleteUser);
router.patch('/me', validate(updateMeSchema), setMeParam, updateUser);

export default router;
