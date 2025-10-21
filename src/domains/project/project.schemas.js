import Joi from '../../shared/errors/customJoi.js';
import { checkObjectId } from '../../shared/validator.js';

// Reusable field definitions
const objectId = Joi.custom(checkObjectId);
const statusEnum = Joi.string().valid('active', 'archived', 'completed');
const priorityEnum = Joi.string().valid('low', 'medium', 'high');

// Base fields shared between create/update
const baseProjectFields = {
  title: Joi.string().max(100).trim(),
  description: Joi.string().max(1000).trim(),
  status: statusEnum,
  priority: priorityEnum,
  dueDate: Joi.date(),
  tags: Joi.array().items(objectId),
};

// Schema for creating a project (required fields included)
export const createProjectSchema = Joi.object({
  ...baseProjectFields,
  title: baseProjectFields.title.required(),
});

// Schema for updating a project (partial updates allowed)
export const updateProjectSchema = Joi.object(baseProjectFields).min(1);

// Schema for project ID validation in routes
export const projectIdSchema = Joi.object({
  id: objectId.required(),
});

// Schema for project filtering/querying
export const projectQuerySchema = Joi.object({
  status: statusEnum,
  priority: priorityEnum,
  user: objectId,
  tags: Joi.array().items(objectId),
  dueDate: Joi.object({
    gte: Joi.date(),
    lte: Joi.date(),
  }),
  search: Joi.string().trim(),
  sort: Joi.string().valid(
    'title',
    'status',
    'priority',
    'dueDate',
    'createdAt'
  ),
  page: Joi.number().integer().min(1),
  limit: Joi.number().integer().min(1).max(100),
});
