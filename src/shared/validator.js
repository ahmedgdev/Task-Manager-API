import mongoose from 'mongoose';
import { ValidationError } from './errors/customErrorClasses.js';
import errorDefinitions from './errors/errorDefinitions.js';

const formatPath = (pathArr) => {
  const modifiedArr = pathArr.map((el, i) =>
    i === 0 ? el : typeof el === 'number' ? `[${el}]` : `.${el}`
  );
  return modifiedArr.join('');
};

const formatDetails = (joiError) => {
  return joiError.details.map((detail) => {
    const defaultLabel = detail.path.join('.');
    const formatedLabel = formatPath(detail.path);

    return {
      field: formatedLabel,
      value: detail.context?.value,
      message: detail.message.replace(defaultLabel, formatedLabel),
    };
  });
};

const validate = (schema, property = 'body') => {
  return (req, res, next) => {
    try {
      const { error, value } = schema.validate(req[property]);

      if (error) {
        const details = formatDetails(error);

        return next(
          new ValidationError({
            ...errorDefinitions.VALIDATION.INVALID_INPUT,
            details,
          })
        );
      }
      
      if (property === 'body') {
        req[property] = value;
      }
      return next();
    } catch (err) {
      next(err);
    }
  };
};

export const checkObjectId = (value, helpers) => {
  if (!mongoose.Types.ObjectId.isValid(value)) {
    return helpers.message(`${helpers.state.path.join('.')}: Invalid ObjectId`);
  }
  return value;
};

export default validate;
