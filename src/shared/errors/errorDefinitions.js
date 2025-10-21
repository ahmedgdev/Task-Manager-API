export default {
  AUTH: {
    INVALID_CREDENTIALS: {
      statusCode: 401,
      code: 'INVALID CREDENTIALS',
      type: 'auth_error',
      message: 'Incorrect email or password',
    },
    TOKEN_MISSING: {
      statusCode: 401,
      code: 'TOKEN_MISSING',
      type: 'auth_error',
      message: 'Authentication required',
    },
    TOKEN_INVALID: {
      statusCode: 401,
      code: 'TOKEN_INVALID',
      type: 'auth_error',
      message: 'Authentication failed',
    },
    TOKEN_EXPIRED: {
      statusCode: 401,
      code: 'TOKEN_EXPIRED',
      type: 'auth_error',
      message: 'Authentication expired',
    },
    USER_NO_LONGER_EXIST: {
      statusCode: 401,
      code: 'USER_NO_LONGER_EXIST',
      type: 'auth_error',
      message: 'Account no longer exists',
    },
    FORBIDDEN: {
      statusCode: 403,
      code: 'FORBIDDEN',
      type: 'auth_error',
      message: 'Access denied',
    },
  },
  VALIDATION: {
    RESET_TOKEN_INVALID: {
      statusCode: 400,
      type: 'validation_error',
      code: 'RESET_TOKEN_INVALID',
      message: 'Password reset token is invalid or expired',
    },
    OAUTH_INVALID_PROFILE: {
      statusCode: 400,
      type: 'validation_error',
      code: 'OAUTH_INVALID_PROFILE',
      message: 'Invalid OAuth profile provided',
    },
    OAUTH_PROVIDER_MISSING: {
      statusCode: 400,
      type: 'validation_error',
      code: 'OAUTH_PROVIDER_MISSING',
      message: 'OAuth provider is required',
    },
    OAUTH_ID_REQUIRED: {
      statusCode: 400,
      type: 'validation_error',
      code: 'OAUTH_ID_REQUIRED',
      message: 'OAuth profile id is required',
    },
    OAUTH_EMAIL_REQUIRED: {
      statusCode: 400,
      type: 'validation_error',
      code: 'OAUTH_EMAIL_REQUIRED',
      message: 'Valid email is required for OAuth login',
    },
    OAUTH_ACCOUNT_LINKED_DIFFERENT_PROVIDER: {
      statusCode: 409,
      type: 'validation_error',
      code: 'OAUTH_ACCOUNT_LINKED_DIFFERENT_PROVIDER',
      message: 'Account already linked to a different provider',
    },
    CAST_ERROR: {
      statusCode: 400,
      type: 'validation_error',
      code: 'CAST_ERROR',
      message: 'Invalid data type provided',
    },
    DUPLICATE_VALUE: {
      statusCode: 409,
      type: 'validation_error',
      code: 'DUPLICATE_VALUE',
      message:
        'Duplicate value for a unique field. Please use a different value.',
    },
    INVALID_INPUT: {
      statusCode: 400,
      type: 'validation_error',
      code: 'INVALID_INPUT',
      message: 'Invalid input data',
    },
  },
  NOT_FOUND: {
    ROUTE_NOT_FOUND: {
      statusCode: 404,
      type: 'not_found_error',
      code: 'ROUTE_NOT_FOUND',
      message: 'The requested endpoint does not exist',
    },
    RESOURCE_NOT_FOUND: {
      statusCode: 404,
      code: 'RESOURCE_NOT_FOUND',
      type: 'not_found_error',
      message: 'The requested resource not found',
    },
  },
  EXTERNAL_SERVICE: {
    EMAIL_SEND_FAILED: {
      statusCode: 500,
      code: 'EMAIL_SEND_FAILED',
      type: 'external_service_error',
      message:
        'Something went wrong while sending email, please try again later',
    },
  },
};
