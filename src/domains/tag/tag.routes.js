import express from 'express';
import {
  createTag,
  getAllTags,
  getTag,
  updateTag,
  deleteTag,
} from './tag.controller.js';
import { protect } from '../auth/auth.middlewares.js';
import { createTagSchema, updateTagSchema } from './tag.schemas.js';
import validate from '../../shared/validator.js';
const router = express.Router();

router.use(protect);

router.route('/').get(getAllTags).post(validate(createTagSchema), createTag);

router
  .route('/:id')
  .get(getTag)
  .patch(validate(updateTagSchema), updateTag)
  .delete(deleteTag);

export default router;
