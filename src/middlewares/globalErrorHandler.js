// const { default: mongoose } = require('mongoose');
import mongoose from 'mongoose';
import { ValidationError } from '../shared/errors/customErrorClasses.js';
import errorDefinitions from '../shared/errors/errorDefinitions.js';

const handleCastErrorDB = (err) => {
  // const message = `Invalid value '${err.value}' provided for field '${err.path}'.`;
  const details = [{ field: err.path, value: err.value }];
  return new ValidationError({
    ...errorDefinitions.VALIDATION.CAST_ERROR,
    details,
  });
};

const handleDuplicateFieldsErrorDB = (err) => {
  console.error(err);
  const field = Object.keys(err.keyValue)[0];
  const value = err.keyValue[field];
  const details = [{ field, value }];

  return new ValidationError({
    ...errorDefinitions.VALIDATION.DUPLICATE_VALUE,
    details,
  });
};

const sendErrorDev = (err, res) => {
  console.error(err);
  res.status(err.statusCode).json({
    status: err.status,
    error: {
      message: err.message,
      type: err.type,
      code: err.code,
      details: err.details,
      route: err.route,
      timestamp: err.timestamp,
      stack: err.stack,
    },
  });
};

const sendErrorProd = (err, res) => {
  // Trusted error
  if (err.isOperational) {
    return res.status(err.statusCode).json({
      status: err.status,
      error: {
        message: err.message,
        code: err.code,
        type: err.type,
        details: err.details,
        timestamp: err.timestamp,
      },
    });
  }

  // Unexpected error
  console.log('Unexpected Error', err);
  res.status(err.statusCode).json({
    status: 'error',
    error: {
      type: 'server_error',
      message: 'Something went wrong',
      timestamp: err.timestamp,
    },
  });
};

const globalErrorHandler = (err, req, res, next) => {
  /* Possiblities 
    - operational Errors handled in controllers as operational errors
    - operational Errors Not handled in controllers 
    - unexpected programming errors
  */

  // Default to programming Error
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';
  err.type = err.type || 'server_error';
  err.code = err.code || 'INTERNAL_ERROR';

  // ------------------
  let error = Object.create(
    Object.getPrototypeOf(err),
    Object.getOwnPropertyDescriptors(err)
  );

  // Handle specific operational Errors
  // DATABASE ERRORS

  if (error instanceof mongoose.Error.CastError) {
    // You can replace this with Joi validation for the param (tasks/:id)
    error = handleCastErrorDB(error);
  }
  if (error.code === 11000) error = handleDuplicateFieldsErrorDB(error);

  // Set route and timestamp
  error.route = `${req.method} ${req.originalUrl}`;
  error.timestamp = new Date().toISOString();
  // Send errors
  if (process.env.NODE_ENV === 'development') {
    sendErrorDev(error, res);
  } else {
    sendErrorProd(error, res);
  }
};

export default globalErrorHandler;
