import Joi from '../../shared/errors/customJoi.js';
import { checkObjectId } from '../../shared/validator.js';
// Reusable field definitions
const objectId = Joi.custom(checkObjectId);
const statusEnum = Joi.string().valid(
  'todo',
  'in-progress',
  'done',
  'archived'
);
const priorityEnum = Joi.string().valid('low', 'medium', 'high');

// Base fields shared between create/update
const baseTaskFields = {
  title: Joi.string().max(100).trim(),
  description: Joi.string().max(2000).trim(),
  status: statusEnum,
  priority: priorityEnum,
  project: objectId,
  tags: Joi.array().items(objectId),
  dueDate: Joi.date(),
  reminder: Joi.date(),
};

// Schema for creating a task (required fields included)
export const createTaskSchema = Joi.object({
  ...baseTaskFields,
  title: baseTaskFields.title.required(),
});

// Schema for updating a task (partial updates allowed)
export const updateTaskSchema = Joi.object(baseTaskFields).min(1);

export const getTaskSummarySchem = Joi.object({
  start: Joi.date(),
  end: Joi.date(),
  groupBy: Joi.string().max(32).valid('status', 'priority', 'project'),
});
