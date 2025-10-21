import Joi from '../../shared/errors/customJoi.js';

// Validation for user name
const name = Joi.string().min(3).max(30).trim();
// Validation for user email
const email = Joi.string().email().max(254).trim().lowercase();

// Schema for user self-update (updateMe)
export const updateMeSchema = Joi.object({
  name,
  email,
}).min(1);
