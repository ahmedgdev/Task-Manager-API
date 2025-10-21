import joiBase from 'joi';
import mongoose from 'mongoose';

// validation/globalJoiMessages.js - Global Joi message overrides
const customMessages = {
  // General messages
  'any.required': '{#label} is required',
  'any.only': '{#label} must be one of: {#valids}',
  'any.invalid': '{#label} is invalid',
  'any.empty': '{#label} cannot be empty',
  'any.unknown': '{#label} is not allowed',

  // String messages
  'string.base': '{#label} must be a string',
  'string.empty': '{#label} cannot be empty',
  'string.min': '{#label} must be at least {#limit} characters long',
  'string.max': '{#label} cannot exceed {#limit} characters',
  'string.length': '{#label} must be exactly {#limit} characters long',
  'string.email': 'Please provide a valid email address',
  'string.uri': '{#label} must be a valid URL',
  'string.pattern.base': '{#label} format is invalid',
  'string.alphanum': '{#label} must contain only letters and numbers',
  'string.alpha': '{#label} must contain only letters',
  'string.numeric': '{#label} must contain only numbers',

  // Number messages
  'number.base': '{#label} must be a number',
  'number.min': '{#label} must be at least {#limit}',
  'number.max': '{#label} cannot exceed {#limit}',
  'number.integer': '{#label} must be an integer',
  'number.positive': '{#label} must be a positive number',
  'number.negative': '{#label} must be a negative number',
  'number.greater': '{#label} must be greater than {#limit}',
  'number.less': '{#label} must be less than {#limit}',

  // Boolean messages
  'boolean.base': '{#label} must be true or false',

  // Date messages
  'date.base': '{#label} must be a valid date',
  'date.min': '{#label} must be after {#limit}',
  'date.max': '{#label} must be before {#limit}',
  'date.greater': '{#label} must be after {#limit}',
  'date.less': '{#label} must be before {#limit}',

  // Array messages
  'array.base': '{#label} must be an array',
  'array.empty': '{#label} cannot be empty',
  'array.min': '{#label} must contain at least {#limit} items',
  'array.max': '{#label} cannot contain more than {#limit} items',
  'array.length': '{#label} must contain exactly {#limit} items',
  'array.unique': '{#label} must contain unique values',

  // Object messages
  'object.base': '{#label} must be an object',
  'object.empty': '{#label} cannot be empty',
  'object.min': '{#label} must have at least {#limit} properties',
  'object.max': '{#label} cannot have more than {#limit} properties',
  'object.unknown': '{#label} contains unknown property: {#child}',

  // Custom ObjectId message
  'objectId.invalid': '{#label} must be a valid ObjectId',
};

const joiExtended = joiBase.extend({
  type: 'objectId',
  base: joiBase.string(),
  messages: {
    'objectId.invalid': '{#label} must be a valid ObjectId',
  },
  validate(value, helpers) {
    if (!mongoose.Types.ObjectId.isValid(value)) {
      return { value, errors: helpers.error('objectId.invalid') };
    }
    return value;
  },
});

const Joi = joiExtended.defaults((schema) =>
  schema.options({
    messages: customMessages,
    abortEarly: false,
    allowUnknown: false, // throw an error when there is extra field
    // stripUnknown: true,  // remove the extra field without throwing error 
  })
);

export default Joi;
