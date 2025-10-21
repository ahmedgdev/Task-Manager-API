import Joi from '../../shared/errors/customJoi.js';

export const signupSchema = Joi.object({
  name: Joi.string().trim().min(3).max(72),
  email: Joi.string().trim().lowercase().email().max(254).required(),
  password: Joi.string().min(8).max(32).required(),
  passwordConfirm: Joi.string().required().valid(Joi.ref('password')).messages({
    'any.only': 'Passwords do not match',
    'any.required': 'Please confirm your password',
  }),
});

export const loginSchema = Joi.object({
  email: Joi.string().trim().lowercase().email().max(254).required(),
  password: Joi.string().min(8).max(32).required(),
});

export const forgotPasswordScchema = Joi.object({
  email: Joi.string().trim().lowercase().email().max(254).required(),
});

export const resetPasswordSchema = Joi.object({
  password: Joi.string().min(8).max(32).required(),
  passwordConfirm: Joi.string().required().valid(Joi.ref('password')).messages({
    'any.only': 'Passwords do not match',
    'any.required': 'Please confirm your password',
  }),
});

export const updatePasswordSchema = Joi.object({
  passwordCurrent: Joi.string().required(),
  password: Joi.string().min(8).max(32).required(),
  passwordConfirm: Joi.string().required().valid(Joi.ref('password')).messages({
    'any.only': 'Passwords do not match',
    'any.required': 'Please confirm your password',
  }),
});
