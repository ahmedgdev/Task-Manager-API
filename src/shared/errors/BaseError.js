/**
 * @params details: list of objects {field, message}
 */
class BaseError extends Error {
  constructor({ message, statusCode, type, code, details }) {
    super(message);
    this.name = this.constructor.name;
    this.type = type;
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.code = code;
    this.details = details;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

export default BaseError;
