import Joi from '../../shared/errors/customJoi.js';
const name = Joi.string().lowercase().min(1).max(50).trim();
const color = Joi.string().regex(/^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/);

export const createTagSchema = Joi.object({
  name: name.required(),
  color,
});

export const updateTagSchema = Joi.object({
  name,
  color,
}).min(1);
