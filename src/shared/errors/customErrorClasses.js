import BaseError from './BaseError.js';

export class ValidationError extends BaseError {
  constructor({
    statusCode,
    details,
    code,
    message,
    type = 'validation_error',
  }) {
    super({ statusCode, code, details, message, type });
  }
}

export class AuthError extends BaseError {
  constructor({ statusCode, details, code, message, type = 'auth_error' }) {
    super({ message, statusCode, details, code, type });
  }
}

export class NotFoundError extends BaseError {
  constructor({
    details,
    code,
    message,
    statusCode = 404,
    type = 'not_found_error',
  }) {
    super({ details, code, message, statusCode, type });
  }
}

export class ExternalServiceError extends BaseError {
  constructor({ details, code, message, statusCode, type }) {
    super({ details, code, message, statusCode, type });
  }
}
