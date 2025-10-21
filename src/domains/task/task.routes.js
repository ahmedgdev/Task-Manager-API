// routes/taskRoutes.js
import express from 'express';
import { protect } from '../auth/auth.middlewares.js';
import {
  createTaskSchema,
  getTaskSummarySchem,
  updateTaskSchema,
} from './task.schemas.js';
import validate from '../../shared/validator.js';
import {
  getAllTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  getTaskSummary,
} from './task.controller.js';
import { setProjectId } from '../../middlewares/scopeToProject.js';

const router = express.Router({ mergeParams: true });

router.use(protect);

router.get('/summary', validate(getTaskSummarySchem, 'query'), getTaskSummary);

router
  .route('/')
  .get(getAllTasks)
  .post(setProjectId, validate(createTaskSchema), createTask);

router
  .route('/:id')
  .get(getTask)
  .patch(setProjectId, validate(updateTaskSchema), updateTask)
  .delete(deleteTask);

export default router;
