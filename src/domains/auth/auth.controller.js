import catchAsync from '../../shared/catchAsync.js';
import User from '../user/user.model.js';
import Email from '../../shared/email.js';
import { createSendToken } from './utils/authToken.js';
import crypto from 'crypto';
import cookieOptions from '../../config/cookieOptions.js';
import {
  AuthError,
  ExternalServiceError,
  NotFoundError,
} from '../../shared/errors/customErrorClasses.js';
import errorDefinitions from '../../shared/errors/errorDefinitions.js';

export const signup = catchAsync(async (req, res, next) => {
  const newUser = await User.create({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
    photo: req.body.photo,
  });

  await Email.sendWelcome({
    recipientName: newUser.name,
    recipientEmail: newUser.email,
  });

  createSendToken(newUser, 201, res);
});

export const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  // 1) check if email and password exist <in user Input> >>>> DONE VIA JOI
  // 2) check if user exist <in Database> && password is correct
  const user = await User.findOne({ email }).select('+password');

  if (!user || !(await user.isCorrectPassword(password, user.password))) {
    return next(new AuthError(errorDefinitions.AUTH.INVALID_CREDENTIALS));
  }
  // 3) if everything ok, send token to client
  createSendToken(user, 200, res);
});

// LOGOUT
export const logout = (req, res, next) => {
  try {
    res.clearCookie('jwt', cookieOptions);

    res.status(200).json({
      status: 'success',
      message: 'Logged out successfully',
    });
  } catch (err) {
    next(err);
  }
};

export const forgotPassword = catchAsync(async (req, res, next) => {
  // 1) Get user based on POSTed email
  const user = await User.findOne({ email: req.body.email });

  if (!user) {
    const details = {
      resource: 'user',
      field: 'email',
      value: req.body.email,
    };
    return next(
      new NotFoundError({
        ...errorDefinitions.NOT_FOUND.RESOURCE_NOT_FOUND,
        details,
      })
    );
  }
  // 2) Generate the random reset token
  const resetToken = user.createPasswordResetToken();
  await user.save({ validateBeforeSave: false });
  // 3) Send it back to user's email

  const resetUrl = `${req.protocol}://${req.get(
    'host'
  )}/api/v1/auth/reset-password/${resetToken}`;

  // Send reset url To registered email
  const response = await Email.sendPasswordReset({
    recipientEmail: user.email,
    recipientName: user.name,
    resetUrl,
  });

  if (!response.success) {
    //  - If fails reset passwordResetToken & passwordResetExpires
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save({ validateBeforeSave: false });

    // Inform user
    return next(new Error('failed to send email'));
  }
  res.status(200).json({
    status: 'success',
    message: 'Token sent to email!',
  });
});

export const resetPassword = catchAsync(async (req, res, next) => {
  // 1) Get user based on token
  const hashedToken = crypto
    .createHash('sha256')
    .update(req.params.token)
    .digest('hex');

  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() },
  });

  if (!user) {
    return next(new AuthError(errorDefinitions.VALIDATION.RESET_TOKEN_INVALID));
  }

  // 2) if token has not expired and if user exist, then set the new password

  user.password = req.body.password;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  await user.save({ validateModifiedOnly: true });
  // 4) log the user in, send JWT
  createSendToken(user, 200, res);
});

export const updatePassword = catchAsync(async (req, res, next) => {
  // 1) Get user from collection
  const user = await User.findById(req.user.id).select('+password');

  // 2) Check if POSTed current password is correct
  if (
    !(await user.isCorrectPassword(req.body.passwordCurrent, user.password))
  ) {
    return next(new AuthError(errorDefinitions.AUTH.INVALID_CREDENTIALS));
  }

  // 3) If so, update password
  user.password = req.body.password;

  // By default mongoose optimize the validation process to behave like if ...
  // ... {validateModifiedOnly : true}
  await user.save();

  // 4) Log user in, send jwt
  createSendToken(user, 200, res);
});
