import crypto from 'crypto';
import passport from 'passport';
import User from '../user/user.model.js';
import { createSendTokenAndRedirect } from './utils/authToken.js';
import { ValidationError } from '../../shared/errors/customErrorClasses.js';
import errorDefinitions from '../../shared/errors/errorDefinitions.js';

export const findOrCreateOauthUser = async (profile, provider) => {
  // Input validation
  if (!profile || typeof profile !== 'object') {
    throw new ValidationError(
      errorDefinitions.VALIDATION.OAUTH_INVALID_PROFILE
    );
  }

  if (!provider || typeof provider !== 'string') {
    throw new ValidationError(
      errorDefinitions.VALIDATION.OAUTH_PROVIDER_MISSING
    );
  }

  // Validate required profile fields
  if (!profile.id) {
    throw new ValidationError(errorDefinitions.VALIDATION.OAUTH_ID_REQUIRED);
  }

  if (
    !profile.emails ||
    !Array.isArray(profile.emails) ||
    profile.emails.length === 0
  ) {
    throw new ValidationError(errorDefinitions.VALIDATION.OAUTH_EMAIL_REQUIRED);
  }

  const email = profile.emails[0].value;
  if (!email) {
    throw new ValidationError(errorDefinitions.VALIDATION.OAUTH_EMAIL_REQUIRED);
  }

  const displayName =
    profile.displayName ||
    profile.name?.givenName ||
    profile.username ||
    'User';

  // Check if User exist (Based On oauth.id)
  let user = await User.findOne({
    'oauth.id': profile.id,
    'oauth.provider': provider,
  });

  if (user) return user;

  // Check if User exist (Based On email)
  user = await User.findOne({ email });
  if (user) {
    // Check if user already has OAuth linked to different provider
    if (user.oauth?.provider && user.oauth.provider !== provider) {
      throw new ValidationError(
        errorDefinitions.VALIDATION.OAUTH_ACCOUNT_LINKED_DIFFERENT_PROVIDER
      );
    }
    // Link user local account with oauth account
    user.oauth = {
      provider,
      id: profile.id,
    };
    user.save({ validateModifiedOnly: true });
  }

  if (!user) {
    // NEW USER, ADD USER
    user = await User.create({
      name: displayName,
      email,
      password: `oauth-${crypto.randomBytes(32).toString('hex')}`,
      oauth: {
        provider,
        id: profile.id,
      },
    });
  }
  return user;
};

export const googleCallback = (req, res, next) => {
  const error = req.query.error;
  if (error) {
    return res.redirect(`${process.env.authFailureRedirect}?error=${error}`);
  }

  passport.authenticate('google', { session: false }, (err, user) => {
    if (err) {
      return res.redirect(
        `${process.env.authFailureRedirect}?error=${err.message}`
      );
    }
    createSendTokenAndRedirect(user, res, process.env.authSuccessRedirect);
  })(req, res, next);
};
