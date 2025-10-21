import express from 'express';
import {
  createProject,
  getAllProjects,
  getProject,
  updateProject,
  deleteProject,
} from './project.controller.js';
import { validateProjectId } from '../../middlewares/scopeToProject.js';
import validate from '../../shared/validator.js';
import {
  createProjectSchema,
  updateProjectSchema,
  projectIdSchema,
  projectQuerySchema,
} from './project.schemas.js';
import taskRouter from '../task/task.routes.js';
import { protect } from '../auth/auth.middlewares.js';

const router = express.Router();

router.use(protect);
router
  .route('/')
  .get(validate(projectQuerySchema, 'query'), getAllProjects)
  .post(validate(createProjectSchema), createProject);

router
  .route('/:id')
  .get(validate(projectIdSchema, 'params'), getProject)
  .patch(
    validate(projectIdSchema, 'params'),
    validate(updateProjectSchema),
    updateProject
  )
  .delete(validate(projectIdSchema, 'params'), deleteProject);

// NESTED ROUTES
router.use('/:projectId/tasks', validateProjectId, taskRouter);

export default router;
