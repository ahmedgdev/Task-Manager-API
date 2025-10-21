import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { findOrCreateOauthUser } from '../oauth.controller.js';

export const googleStrategy = new GoogleStrategy(
  {
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_REDIRECT_URL,
  },
  async (accessToken, refreshToken, profile, done) => {
    // This callback will NOT be triggered if user deny access
    // This callback only runs if Google authentication succeeds and accessToken/profile are received.”

    try {
      const user = await findOrCreateOauthUser(profile, 'google');
      done(null, user);
    } catch (err) {
      // Errors thrown here are from application logic, not Passport itself
      // It is from findOrCreateOauthUser
      done(err, null);
    }
  }
);
