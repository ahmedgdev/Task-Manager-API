import catchAsync from '../../shared/catchAsync.js';
import User from '../user/user.model.js';
import { extractToken, verifyToken } from './utils/authToken.js';
import { AuthError } from '../../shared/errors/customErrorClasses.js';
import ERROR_DEFINITIONS from '../../shared/errors/errorDefinitions.js';

export const protect = catchAsync(async (req, res, next) => {
  // 1) get token
  const token = extractToken(req);
  if (!token) {
    return next(new AuthError(ERROR_DEFINITIONS.AUTH.TOKEN_MISSING));
  }

  // 2) verificate token && get the payload object (decoded)
  let decoded;
  try {
    decoded = await verifyToken(token);
  } catch (err) {
    if (err.name === 'JsonWebTokenError') {
      return next(new AuthError(ERROR_DEFINITIONS.AUTH.TOKEN_INVALID));
    }
    if (err.name === 'TokenExpiredError') {
      return next(new AuthError(ERROR_DEFINITIONS.AUTH.TOKEN_EXPIRED));
    }
    return next(err);
  }

  // 3) check if user still exists
  const currentUser = await User.findById(decoded.id);
  if (!currentUser) {
    return next(new AuthError(ERROR_DEFINITIONS.AUTH.USER_NO_LONGER_EXIST));
  }

  // 4) check if user changed password after token was issued
  if (currentUser.changedPasswordAfter(decoded.iat)) {
    return next(new AuthError(ERROR_DEFINITIONS.AUTH.TOKEN_INVALID));
  }

  // GRANT ACCESS TO PROTECTED ROUTE
  req.user = currentUser;
  next();
});

export const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(new AuthError(ERROR_DEFINITIONS.AUTH.FORBIDDEN));
    }
    next();
  };
};
