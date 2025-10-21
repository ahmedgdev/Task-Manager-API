import '../../config/passport.setup.js';
import express from 'express';
import passport from 'passport';
import { googleCallback } from './oauth.controller.js';
import {
  forgotPassword,
  login,
  logout,
  resetPassword,
  signup,
  updatePassword,
} from './auth.controller.js';
import validate from '../../shared/validator.js';
import {
  signupSchema,
  loginSchema,
  forgotPasswordScchema,
  resetPasswordSchema,
  updatePasswordSchema,
} from './auth.schemas.js';
import { protect } from './auth.middlewares.js';
const router = express.Router();

// LOCAL AUTH ROUTES
router.post('/signup', validate(signupSchema), signup);
router.post('/login', validate(loginSchema), login);
router.get('/logout', protect, logout);
router.post(
  '/forgot-password',
  validate(forgotPasswordScchema),
  forgotPassword
);
router.post(
  '/reset-password/:token',
  validate(resetPasswordSchema),
  resetPassword
);

router.post(
  '/update-my-password',
  protect,
  validate(updatePasswordSchema),
  updatePassword
);

// OAUTH ROUTES
router.get(
  '/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

router.get('/google/callback', googleCallback);

export default router;
