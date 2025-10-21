import passport from 'passport';
import { googleStrategy } from '../domains/auth/strategies/google.js';

// Register Google OAuth strategy
passport.use('google', googleStrategy);

export default passport;
